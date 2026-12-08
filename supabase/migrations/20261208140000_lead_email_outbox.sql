begin;

-- Every future lead is queued in the same transaction as its successful insert.
-- Existing enquiries are deliberately not backfilled or emailed retrospectively.
create table public.lead_email_outbox (
 lead_id uuid primary key references public.leads(id) on delete cascade,
 payload jsonb not null,
 status text not null default 'pending' check(status in ('pending','sending','sent')),
 attempts integer not null default 0,
 next_attempt_at timestamptz not null default now(),
 lease_until timestamptz,
 lease_token uuid,
 provider_message_id text,
 last_error text,
 created_at timestamptz not null default now(),
 sent_at timestamptz
);
create index lead_email_outbox_pending_idx on public.lead_email_outbox(next_attempt_at) where status <> 'sent';
alter table public.lead_email_outbox enable row level security;
revoke all on public.lead_email_outbox from anon, authenticated;
grant select on public.lead_email_outbox to authenticated;
grant all on public.lead_email_outbox to service_role;
create policy "Admins inspect notification status" on public.lead_email_outbox for select to authenticated
 using(auth.jwt()->'app_metadata'->>'role'='admin');

create function public.enqueue_lead_email() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.lead_email_outbox(lead_id,payload) values(new.id,to_jsonb(new)) on conflict(lead_id) do nothing;
 return new;
end $$;
revoke all on function public.enqueue_lead_email() from public, anon, authenticated;
create trigger leads_queue_email after insert on public.leads for each row execute function public.enqueue_lead_email();

-- A lease plus SKIP LOCKED prevents simultaneous requests/cron invocations sending
-- the same notification. Expired leases recover automatically after a crash.
create function public.claim_lead_email(target_lead_id uuid default null) returns jsonb
 language plpgsql security definer set search_path=public as $$
declare job public.lead_email_outbox;
begin
 select * into job from public.lead_email_outbox
 where (target_lead_id is null or lead_id=target_lead_id)
 and ((status='pending' and next_attempt_at<=now()) or (status='sending' and lease_until<now()))
 order by next_attempt_at,created_at limit 1 for update skip locked;
 if not found then return null; end if;
 update public.lead_email_outbox set status='sending', attempts=attempts+1,
 lease_until=now()+interval '2 minutes',lease_token=gen_random_uuid()
 where lead_id=job.lead_id returning * into job;
 return to_jsonb(job);
end $$;

create function public.complete_lead_email(target_lead_id uuid,token uuid,message_id text) returns boolean
 language plpgsql security definer set search_path=public as $$
begin
 update public.lead_email_outbox set status='sent',sent_at=now(),provider_message_id=message_id,
 lease_until=null,lease_token=null,last_error=null
 where lead_id=target_lead_id and lease_token=token and status='sending';
 return found;
end $$;

create function public.retry_lead_email(target_lead_id uuid,token uuid,error_message text) returns boolean
 language plpgsql security definer set search_path=public as $$
begin
 update public.lead_email_outbox set status='pending',lease_until=null,lease_token=null,
 last_error=left(error_message,2000),
 next_attempt_at=now()+make_interval(secs=>least(86400,power(2,least(attempts,10))*60)::integer)
 where lead_id=target_lead_id and lease_token=token and status='sending';
 return found;
end $$;

revoke all on function public.claim_lead_email(uuid) from public,anon,authenticated;
revoke all on function public.complete_lead_email(uuid,uuid,text) from public,anon,authenticated;
revoke all on function public.retry_lead_email(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.claim_lead_email(uuid) to service_role;
grant execute on function public.complete_lead_email(uuid,uuid,text) to service_role;
grant execute on function public.retry_lead_email(uuid,uuid,text) to service_role;
notify pgrst,'reload schema';
commit;
