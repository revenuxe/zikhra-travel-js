import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../../app/api/enquiries/route';
const mail = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock('@/lib/lead-email.server', () => ({ sendLeadNotification: mail.send }));
const lead = { id: '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df', name: ' Traveller ', phone: '9886285028', area: 'Bangalore', project_type: 'Umrah', message: 'Details', source: 'contact', package_id: null, package_name: null, flight_option_id: null, airline: null, sharing: null, preferred_departure: null, travellers: 2, price_per_adult: null };
const fetchMock = vi.fn();
const request = (body: unknown, origin='https://www.zikhra.com') => new Request('https://www.zikhra.com/api/enquiries', { method: 'POST', headers: { origin }, body: JSON.stringify(body) });
beforeEach(() => { fetchMock.mockReset(); mail.send.mockReset(); vi.stubGlobal('fetch', fetchMock); vi.stubGlobal('AbortSignal', { timeout: () => new AbortController().signal }); vi.spyOn(console, 'error').mockImplementation(()=>{}); });
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
describe('enquiry submission API', () => {
 it('stores agency service and destination separately while keeping religious package enquiries compatible', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 201 })); mail.send.mockResolvedValue('email-id');
  const response = await POST(request({ ...lead, source: 'agency-contact', project_type: 'Domestic holidays', destination: ' Kerala ', page_path: '/contact' }));
  expect(response.status).toBe(200);
  expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ enquiry_scope: 'agency', service_type: 'domestic', destination: 'Kerala', page_path: '/contact' });
  expect(mail.send).toHaveBeenCalledWith(expect.objectContaining({ enquiry_scope: 'agency', service_type: 'domestic', destination: 'Kerala' }));
  await POST(request(lead));
  expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toMatchObject({ enquiry_scope: 'religious', service_type: 'umrah', destination: null });
 });
 it('saves validated enquiries before sending email, without a service key', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 201 })); mail.send.mockResolvedValue('email-id');
  const response = await POST(request(lead));
  expect(await response.json()).toEqual({ saved: true, emailSent: true });
  expect(fetchMock.mock.calls[0][0]).toContain('/rest/v1/leads');
  expect(JSON.parse(fetchMock.mock.calls[0][1].body).name).toBe('Traveller');
  expect(mail.send).toHaveBeenCalledWith(expect.objectContaining({ id: lead.id, phone: lead.phone }));
 });
 it('never sends email if the lead was not saved', async () => {
  fetchMock.mockResolvedValue(Response.json({ code: 'failure' }, { status: 500 }));
  expect((await POST(request(lead))).status).toBe(503);
  expect(mail.send).not.toHaveBeenCalled();
 });
 it('preserves saved enquiries during an email failure', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 201 })); mail.send.mockRejectedValue(Error('offline'));
  const response = await POST(request(lead));
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ saved: true, emailSent: false });
 });
 it('rejects invalid fields, recipient overrides and untrusted origins', async () => {
  expect((await POST(request({ ...lead, to: 'other@example.com' }))).status).toBe(400);
  expect((await POST(request({ ...lead, phone: 'bad' }))).status).toBe(400);
  expect((await POST(request(lead, 'https://bad.example'))).status).toBe(403);
  expect(fetchMock).not.toHaveBeenCalled();
 });
 it('allows a retry of the same saved enquiry with the same provider idempotency key', async () => {
  fetchMock.mockResolvedValue(Response.json({ code: '23505', message: 'duplicate key value violates unique constraint leads_pkey' }, { status: 409 }));
  mail.send.mockResolvedValue('same-email-id');
  expect((await POST(request(lead))).status).toBe(200);
  expect(mail.send).toHaveBeenCalledWith(expect.objectContaining({ id: lead.id }));
 });
});
