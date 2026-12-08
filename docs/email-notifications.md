# Simple lead email notifications

Add only RESEND_API_KEY in Vercel Production environment variables, then redeploy.

Every public enquiry form posts to /api/enquiries. The server validates and saves the lead in the existing Supabase database, then sends its details through Resend to zikhraofficial@gmail.com. The recipient and sender are fixed in src/lib/lead-email.server.ts. No service-role key, cron secret or scheduled queue is used.

The sender is onboarding@resend.dev, matching the supplied example. Resend permits this test sender only when the recipient is the email associated with your Resend account. Otherwise verify your domain in Resend and change the fixed sender to an address on that domain. See https://resend.com/docs/dashboard/domains/introduction.

The email contains the name, phone, departure city, journey, selected package, flight, departure, sharing, traveller count and message. User content is escaped. A stable provider idempotency key protects ordinary repeat submissions.

If email sending fails, the lead remains saved in the dashboard and the failure is logged in Vercel. There are no automatic retries in this simple integration. Existing queue records are preserved privately for audit purposes, but the old queue trigger and scheduled worker are disabled.

After configuring the key, submit one test enquiry and check both the dashboard and inbox. Automated tests mock Resend; live email delivery requires a real key.
