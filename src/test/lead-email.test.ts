import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { leadEmailContent, type NotificationLead } from '@/lib/lead-email-template';
import { sendLeadNotification } from '@/lib/lead-email.server';

const provider = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('resend', () => ({ Resend: class { emails = provider; } }));
const lead = { id: '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df', name: 'Traveller', phone: '9886285028', area: 'Bangalore', project_type: 'Umrah', package_name: 'Zikhra Harmony Umrah', message: 'Two adults', created_at: '2026-12-08T12:00:00Z', price_per_adult: 85313, travellers: 2 } as NotificationLead;
beforeEach(() => { provider.send.mockReset(); vi.stubEnv('RESEND_API_KEY', 're_test'); vi.stubGlobal('AbortSignal', { timeout: () => new AbortController().signal }); });
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('simple lead emails', () => {
 it('requires only the Resend key and sends to the fixed business address', async () => {
  provider.send.mockResolvedValue({ data: { id: 'email-id' }, error: null });
  expect(await sendLeadNotification(lead)).toBe('email-id');
  expect(provider.send).toHaveBeenCalledWith(expect.objectContaining({ from: 'Zikhra Tours <onboarding@resend.dev>', to: ['zikhraofficial@gmail.com'], text: expect.stringContaining('9886285028') }), expect.objectContaining({ idempotencyKey: 'lead-notification/' + lead.id }));
 });
 it('reports missing keys and rejected sends', async () => {
  vi.stubEnv('RESEND_API_KEY', '');
  await expect(sendLeadNotification(lead)).rejects.toThrow('RESEND_API_KEY');
  expect(provider.send).not.toHaveBeenCalled();
  vi.stubEnv('RESEND_API_KEY', 're_test');
  provider.send.mockResolvedValue({ data: null, error: { message: 'Sender not allowed' } });
  await expect(sendLeadNotification(lead)).rejects.toThrow('Sender not allowed');
 });
 it('escapes customer HTML and keeps repeated email payloads stable', () => {
  const first = leadEmailContent({ ...lead, name: 'Name\n<script>bad()</script>', message: '<img src=x>' });
  expect(first.html).toContain('&lt;script&gt;');
  expect(first.html).not.toContain('<script>');
  expect(first.subject).not.toMatch(/[\r\n]/);
  expect(leadEmailContent({ ...lead, created_at: '2027-01-01T00:00:00Z' })).toEqual(leadEmailContent(lead));
 });
});
