import { classifyEnquiry } from '@/lib/enquiry-classification';
import { enquirySchema } from '@/lib/enquiry-schema';
import { sendLeadNotification } from '@/lib/lead-email.server';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '@/lib/supabase-public-config';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && ![new URL(request.url).origin, 'https://zikhra.com', 'https://www.zikhra.com'].includes(origin)) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (Number(request.headers.get('content-length') || 0) > 20000) return Response.json({ error: 'Request too large' }, { status: 413 });
  let parsed;
  try { const raw = await request.text(); if (raw.length > 20000) return Response.json({ error: 'Request too large' }, { status: 413 }); parsed = enquirySchema.safeParse(JSON.parse(raw)); }
  catch { return Response.json({ error: 'Invalid enquiry' }, { status: 400 }); }
  if (!parsed.success) return Response.json({ error: 'Please check your enquiry details.' }, { status: 400 });

  const lead = { ...parsed.data, ...classifyEnquiry(parsed.data), destination: parsed.data.destination || null, page_path: parsed.data.page_path || null, email: null, status: 'new', created_at: new Date().toISOString() };
  try {
    // The existing public insert policy saves leads; no service-role key is needed.
    const saved = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: 'POST', headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(lead), cache: 'no-store', signal: AbortSignal.timeout(8000),
    });
    if (!saved.ok) {
      const error = await saved.json().catch(()=>({}));
      if (!(error.code === '23505' && typeof error.message === 'string' && error.message.includes('leads_pkey'))) {
        return Response.json({ error: 'Your enquiry could not be saved. Please try again.' }, { status: 503 });
      }
    }
  } catch {
    return Response.json({ error: 'Your enquiry could not be saved. Please try again.' }, { status: 503 });
  }

  try {
    await sendLeadNotification(lead);
    return Response.json({ saved: true, emailSent: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    // A mail outage must never lose an enquiry that is already in the dashboard.
    console.error('Lead saved, but Resend notification failed. Check RESEND_API_KEY and the sender permissions.');
    return Response.json({ saved: true, emailSent: false }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
