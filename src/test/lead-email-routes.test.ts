import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../../app/api/lead-notifications/route';
import { GET } from '../../app/api/cron/lead-notifications/route';

const worker = vi.hoisted(() => ({ process: vi.fn() }));
vi.mock('@/lib/lead-email.server', () => ({ processLeadNotifications: worker.process, NotificationConfigurationError: class extends Error {} }));
const leadId = '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df';
const request = (body: unknown, origin = 'https://www.zikhra.com') => new Request('https://www.zikhra.com/api/lead-notifications', { method: 'POST', headers: { origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

beforeEach(() => { worker.process.mockReset(); vi.spyOn(console, 'error').mockImplementation(()=>{}); });
afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

describe('email notification endpoints', () => {
  it('accepts only a stored lead ID and does not reveal delivery or customer data', async () => {
    worker.process.mockResolvedValue({ sent: 1 });
    const response = await POST(request({ leadId }));
    expect(response.status).toBe(202);
    expect(await response.json()).toEqual({ accepted: true });
    expect(worker.process).toHaveBeenCalledWith(leadId);
  });
  it('rejects arbitrary email payloads, invalid IDs and cross-origin requests', async () => {
    expect((await POST(request({ leadId, to: 'another@example.com' }))).status).toBe(400);
    expect((await POST(request({ leadId: 'bad' }))).status).toBe(400);
    expect((await POST(request({ leadId }, 'https://untrusted.example'))).status).toBe(403);
    expect(worker.process).not.toHaveBeenCalled();
  });
  it('returns a retry response instead of claiming an email was sent during an outage', async () => {
    worker.process.mockRejectedValue(Error('unavailable'));
    expect((await POST(request({ leadId }))).status).toBe(503);
  });
  it('protects the scheduled batch with the cron secret', async () => {
    vi.stubEnv('CRON_SECRET', 'a-secret-with-at-least-32-characters');
    expect((await GET(new Request('https://www.zikhra.com/api/cron/lead-notifications'))).status).toBe(401);
    expect(worker.process).not.toHaveBeenCalled();
    worker.process.mockResolvedValue({ claimed: 2, sent: 2, failed: 0 });
    const response = await GET(new Request('https://www.zikhra.com/api/cron/lead-notifications', { headers: { authorization: `Bearer ${process.env.CRON_SECRET}` } }));
    expect(response.status).toBe(200);
    expect(worker.process).toHaveBeenCalledWith(undefined, 50);
  });
});
