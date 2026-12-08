import 'server-only';
import { Resend } from 'resend';
import { leadEmailContent, type NotificationLead } from '@/lib/lead-email-template';

export async function sendLeadNotification(lead: NotificationLead) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) throw Error('RESEND_API_KEY is not configured.');
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: 'Zikhra Tours <onboarding@resend.dev>',
    to: ['zikhraofficial@gmail.com'],
    ...leadEmailContent(lead),
  }, { idempotencyKey: `lead-notification/${lead.id}`, signal: AbortSignal.timeout(8000) });
  if (error || !data?.id) throw Error(error?.message || 'Email was not accepted by Resend.');
  return data.id;
}
