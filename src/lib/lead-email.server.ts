import 'server-only';
import { Resend } from 'resend';
import { z } from 'zod';
import { leadEmailContent, type NotificationLead } from '@/lib/lead-email-template';

type Job = { lead_id: string; payload: NotificationLead; lease_token: string; attempts: number };
export class NotificationConfigurationError extends Error {}

function configuration() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const to = process.env.LEAD_NOTIFICATION_EMAIL?.trim() || 'zikhraofficial@gmail.com';
  if (!apiKey || !serviceKey || !from) throw new NotificationConfigurationError('Email notification environment variables are missing.');
  if (!z.string().email().safeParse(to).success || !z.string().email().safeParse(from.match(/<([^>]+)>$/)?.[1] || from).success) {
    throw new NotificationConfigurationError('Email notification addresses are invalid.');
  }
  return { apiKey, serviceKey, from, to };
}

async function rpc<T>(name: string, args: Record<string, unknown>, key: string): Promise<T> {
  const response = await fetch(`https://plfpezgkkrmwknaqffux.supabase.co/rest/v1/rpc/${name}`, {
    method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args), cache: 'no-store', signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw Error(`Notification database operation failed (${response.status}).`);
  return response.json();
}

const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function processLeadNotifications(targetId?: string, limit = 1) {
  const config = configuration();
  const resend = new Resend(config.apiKey);
  const result = { claimed: 0, sent: 0, failed: 0 };
  const deadline = Date.now() + 50_000;
  for (let index = 0; index < Math.min(limit, 50) && deadline - Date.now() > 25_000; index++) {
    const job = await rpc<Job | null>('claim_lead_email', { target_lead_id: targetId || null }, config.serviceKey);
    if (!job) break;
    result.claimed++;
    try {
      const content = leadEmailContent(job.payload);
      let messageId: string | undefined;
      for (let attempt = 0; attempt < 2; attempt++) {
        // The immutable outbox snapshot and stable key make provider retries safe.
        const response = await resend.emails.send({ from: config.from, to: [config.to], ...content }, {
          idempotencyKey: `lead-notification/${job.lead_id}`, signal: AbortSignal.timeout(8000),
        });
        if (!response.error && response.data?.id) { messageId = response.data.id; break; }
        const status = response.error?.statusCode;
        if (attempt === 1 || (status && status !== 429 && status < 500)) {
          throw Error(response.error?.message || 'Email provider did not accept the notification.');
        }
        await pause(650);
      }
      if (!messageId) throw Error('Email provider did not return a message ID.');
      const completed = await rpc<boolean>('complete_lead_email', { target_lead_id: job.lead_id, token: job.lease_token, message_id: messageId }, config.serviceKey);
      if (!completed) throw Error('Notification delivery lease expired before confirmation.');
      result.sent++;
    } catch (error) {
      result.failed++;
      await rpc('retry_lead_email', { target_lead_id: job.lead_id, token: job.lease_token, error_message: error instanceof Error ? error.message : 'Email notification failed.' }, config.serviceKey);
      // No customer details, credentials or full messages are written to logs.
      console.error('Lead notification queued for retry', { leadId: job.lead_id });
    }
    if (targetId) break;
    await pause(650); // Keep scheduled batches below the provider's default send rate.
  }
  return result;
}
