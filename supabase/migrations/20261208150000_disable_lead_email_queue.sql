begin;
-- Email now sends directly from the enquiry API. Keep existing queue records
-- private for audit purposes, but stop creating jobs and disable old workers.
drop trigger if exists leads_queue_email on public.leads;
revoke execute on function public.claim_lead_email(uuid) from service_role;
revoke execute on function public.complete_lead_email(uuid,uuid,text) from service_role;
revoke execute on function public.retry_lead_email(uuid,uuid,text) from service_role;
notify pgrst,'reload schema';
commit;
