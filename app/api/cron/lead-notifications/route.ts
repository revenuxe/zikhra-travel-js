import { timingSafeEqual } from 'node:crypto';
import { processLeadNotifications } from '@/lib/lead-email.server';

export const runtime = 'nodejs';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const actual = request.headers.get('authorization') || '';
  const expected = `Bearer ${secret || ''}`;
  const actualBytes = Buffer.from(actual);
  const expectedBytes = Buffer.from(expected);
  if (!secret || secret.length < 16 || actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const result = await processLeadNotifications(undefined, 50);
    return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    console.error('Scheduled lead email processing failed; pending notifications retained.');
    return Response.json({ error: 'Notification processing unavailable' }, { status: 503 });
  }
}
