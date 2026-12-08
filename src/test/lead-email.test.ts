import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { leadEmailContent, type NotificationLead } from '@/lib/lead-email-template';
import { NotificationConfigurationError, processLeadNotifications } from '@/lib/lead-email.server';

const provider = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('resend', () => ({ Resend: class { emails = provider; } }));

const lead: NotificationLead = { id: '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df', name: 'A Traveller', phone: '9886285028', email: null, area: 'Bangalore', project_type: 'Umrah', message: 'Two adults\nHotel near Haram', source: 'contact', status: 'new', created_at: '2026-12-08T12:00:00Z', package_id: null, package_name: 'Zikhra Harmony Umrah', flight_option_id: 'saudia', airline: 'Saudia', sharing: '4/5 Sharing', preferred_departure: '2026-12-19', price_per_adult: 85313, travellers: 2 };
const job = { lead_id: lead.id, lease_token: 'lease', attempts: 1, payload: lead };
const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 're_test'); vi.stubEnv('RESEND_FROM_EMAIL', 'Zikhra <enquiries@example.com>');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'service-test'); vi.stubEnv('LEAD_NOTIFICATION_EMAIL', 'zikhraofficial@gmail.com');
  provider.send.mockReset(); fetchMock.mockReset(); vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('AbortSignal', { timeout: () => new AbortController().signal });
  vi.spyOn(console, 'error').mockImplementation(()=>{});
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe('reliable lead email notifications', () => {
  it('renders every enquiry detail, escapes customer HTML, and sanitizes the subject', () => {
    const email = leadEmailContent({ ...lead, name: 'Name\n<img src=x onerror=alert(1)>', message: '<script>alert("test")</script>' });
    expect(email.html).toContain('&lt;script&gt;');
    expect(email.html).not.toContain('<script>');
    expect(email.html).toContain('&lt;img');
    expect(email.subject).not.toMatch(/[\r\n]/);
    for (const value of ['9886285028', 'Bangalore', 'Zikhra Harmony Umrah', 'Saudia', '4/5 Sharing', '2026-12-19', '₹85,313']) expect(email.text).toContain(value);
  });
  it('sends only stored content to the configured recipient and marks the leased job sent', async () => {
    fetchMock.mockResolvedValueOnce(Response.json(job)).mockResolvedValueOnce(Response.json(true));
    provider.send.mockResolvedValue({ data: { id: 'resend-message' }, error: null });
    expect(await processLeadNotifications(lead.id)).toEqual({ claimed: 1, sent: 1, failed: 0 });
    expect(provider.send).toHaveBeenCalledWith(expect.objectContaining({ to: ['zikhraofficial@gmail.com'], subject: expect.stringContaining('Zikhra Harmony Umrah') }), expect.objectContaining({ idempotencyKey: `lead-notification/${lead.id}` }));
    expect(fetchMock.mock.calls[1][0]).toContain('/complete_lead_email');
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({ target_lead_id: lead.id, token: 'lease', message_id: 'resend-message' });
  });
  it('does not resend jobs already claimed or completed by another worker', async () => {
    fetchMock.mockResolvedValueOnce(Response.json(null));
    expect(await processLeadNotifications(lead.id)).toEqual({ claimed: 0, sent: 0, failed: 0 });
    expect(provider.send).not.toHaveBeenCalled();
  });
  it('retains failed provider deliveries in the retry queue', async () => {
    fetchMock.mockResolvedValueOnce(Response.json(job)).mockResolvedValueOnce(Response.json(true));
    provider.send.mockResolvedValue({ data: null, error: { statusCode: 403, message: 'Sender domain is not verified' } });
    expect(await processLeadNotifications(lead.id)).toEqual({ claimed: 1, sent: 0, failed: 1 });
    expect(fetchMock.mock.calls[1][0]).toContain('/retry_lead_email');
    expect(provider.send).toHaveBeenCalledTimes(1);
  });
  it('does not claim jobs when credentials are missing', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    await expect(processLeadNotifications(lead.id)).rejects.toBeInstanceOf(NotificationConfigurationError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('retries temporary provider errors with the same idempotency key', async () => {
    fetchMock.mockResolvedValueOnce(Response.json(job)).mockResolvedValueOnce(Response.json(true));
    provider.send.mockResolvedValueOnce({ data: null, error: { statusCode: 500, message: 'Temporary failure' } }).mockResolvedValueOnce({ data: { id: 'accepted' }, error: null });
    expect((await processLeadNotifications(lead.id)).sent).toBe(1);
    expect(provider.send.mock.calls[0][1].idempotencyKey).toBe(provider.send.mock.calls[1][1].idempotencyKey);
  });
});
