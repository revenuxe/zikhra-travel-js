import { z } from 'zod';
import { NotificationConfigurationError, processLeadNotifications } from '@/lib/lead-email.server';

export const runtime = 'nodejs';
export const maxDuration = 60;
const bodySchema = z.object({ leadId: z.string().uuid() }).strict();

// Only an existing database-queued lead can be sent. No recipient, subject or
// email content is accepted from the browser, so this is not an email relay.
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowed = new Set([new URL(request.url).origin, 'https://zikhra.com', 'https://www.zikhra.com']);
  if (origin && !allowed.has(origin)) return Response.json({ error: 'Forbidden' }, { status: 403 });
  if (Number(request.headers.get('content-length') || 0) > 1024) return Response.json({ error: 'Request too large' }, { status: 413 });
  let body;
  try { const raw = await request.text(); if (raw.length > 1024) return Response.json({ error: 'Request too large' }, { status: 413 }); body = bodySchema.safeParse(JSON.parse(raw)); }
  catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }
  if (!body.success) return Response.json({ error: 'Invalid request' }, { status: 400 });
  try {
    await processLeadNotifications(body.data.leadId);
    // Never disclose whether a submitted ID belongs to a customer.
    return Response.json({ accepted: true }, { status: 202, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error(error instanceof NotificationConfigurationError ? 'Lead notification configuration is incomplete.' : 'Lead notification processing failed; outbox retained.');
    return Response.json({ error: 'Notification retained for retry' }, { status: 503 });
  }
}
