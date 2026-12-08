# Website enquiry emails

All public enquiry forms use `insertLead`. A database trigger queues every new
`leads` row in the same transaction as the enquiry. This also covers a future form
that writes directly to `leads`. Login, package edits and WhatsApp links are not
customer form submissions and do not send these notifications.

## Vercel setup

Add these variables under Project Settings → Environment Variables, selecting
Production, then redeploy:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key with email sending permission |
| `RESEND_FROM_EMAIL` | `Zikhra Tours <enquiries@zikhra.com>` after verifying that domain in Resend |
| `LEAD_NOTIFICATION_EMAIL` | `zikhraofficial@gmail.com` |
| `SUPABASE_SERVICE_ROLE_KEY` | The server-only `service_role` key for project `plfpezgkkrmwknaqffux` |
| `CRON_SECRET` | A random secret, at least 32 characters |

Generate a cron secret locally with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Do not put these secrets in Git, browser code or variables prefixed `NEXT_PUBLIC_`.
`.env.example` contains placeholders only. Vercel injects `CRON_SECRET` as a Bearer
token for cron requests. The retry endpoint refuses unauthenticated requests.

For a test, `Zikhra Tours <onboarding@resend.dev>` can be used as the sender only
when the recipient is the email associated with your Resend account. Production
email should use a verified domain. A Gmail address is fine as the recipient; it
cannot be used as the sender domain you verify.

Sources: [Resend email API](https://resend.com/docs/api-reference/emails/send-email),
[Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys),
[Vercel Hobby cron limits](https://vercel.com/docs/cron-jobs/usage-and-pricing).

## Delivery and retries

- New leads are saved first. Email outages never turn a saved enquiry into a form
  error, and email work does not delay the thank-you page.
- The browser requests immediate dispatch using a small keepalive request. That
  endpoint accepts only a lead ID; the recipient and email contents come from
  server configuration and the database snapshot, never arbitrary browser input.
- Resend receives the complete enquiry in HTML and plain text. User content is
  escaped. A stable provider idempotency key and a database lease protect against
  repeat clicks, concurrent workers and ordinary retries.
- Transient provider errors get an immediate retry. Unsent jobs remain in the
  outbox, with their last error and next attempt time. Worker crashes recover when
  the two-minute lease expires. Missing environment variables leave jobs pending.
- On Vercel Hobby, a daily cron runs around 01:00–01:59 UTC (06:30–07:29 India time).
  This is a fallback, not the normal delivery schedule. If a tab closes before
  dispatch, or immediate delivery fails, a notification may wait until that run.
- Each scheduled invocation processes a bounded batch within the function time
  limit. Large backlogs carry into the next run. For urgent recovery, invoke the
  cron endpoint with `Authorization: Bearer <CRON_SECRET>` from a trusted server.
- Resend idempotency keys last 24 hours. A rare crash after provider acceptance but
  before database acknowledgement can produce a duplicate on a much later retry;
  this is at-least-once notification processing, not an exactly-once guarantee.
- “Sent” means accepted by Resend, not guaranteed inbox delivery. Review Resend
  delivery/bounce events if an accepted message is not in the inbox.
- Existing leads are not backfilled or emailed retrospectively. Deleting a lead
  removes its outbox row. An already accepted email cannot be recalled.

Check pending/failed notifications in the Supabase SQL editor (admin access only):

```sql
select lead_id, status, attempts, next_attempt_at, sent_at, last_error
from public.lead_email_outbox
where status <> 'sent'
order by created_at;
```

After setting the variables, submit one enquiry on the live site. Confirm the
lead appears in the dashboard, its outbox row becomes `sent`, and the message
arrives at the configured inbox. Without real credentials, automated tests mock
the provider and do not send an email.
