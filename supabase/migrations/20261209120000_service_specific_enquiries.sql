begin;

alter table public.leads
  add column if not exists enquiry_scope text not null default 'unspecified',
  add column if not exists service_type text not null default 'general',
  add column if not exists destination text,
  add column if not exists page_path text;

alter table public.leads add constraint leads_enquiry_scope_valid
  check (enquiry_scope in ('agency', 'religious', 'unspecified'));
alter table public.leads add constraint leads_service_type_valid
  check (service_type in ('umrah','hajj','domestic','international','honeymoon','corporate','flights','visa','transfers','general'));
alter table public.leads add constraint leads_destination_length
  check (destination is null or char_length(destination) <= 150);
alter table public.leads add constraint leads_page_path_valid
  check (page_path is null or (char_length(page_path) <= 500 and page_path ~ '^/([^/?#][^?#]*)?$'));

-- Also classify submissions from older deployed clients that do not send the new fields.
create function public.classify_travel_enquiry() returns trigger
language plpgsql set search_path = '' as $$
declare journey text := lower(coalesce(new.project_type, '') || ' ' || coalesce(new.package_name, ''));
begin
  if new.service_type = 'general' then
    new.service_type := case
      when journey ~ 'hajj' then 'hajj'
      when journey ~ 'umrah' then 'umrah'
      when journey ~ 'honeymoon' then 'honeymoon'
      when journey ~ 'corporate|business' then 'corporate'
      when journey ~ 'domestic' then 'domestic'
      when journey ~ 'international|muslim-friendly' then 'international'
      when journey ~ 'visa' then 'visa'
      when journey ~ 'flight' then 'flights'
      when journey ~ 'hotel|transfer' then 'transfers'
      else 'general' end;
  end if;
  if new.enquiry_scope = 'unspecified' then
    new.enquiry_scope := case
      when new.source = 'agency-contact' then 'agency'
      when new.source = 'umrah-contact' or new.page_path like '/religious/%' then 'religious'
      when new.service_type in ('umrah','hajj') then 'religious'
      when new.service_type <> 'general' then 'agency'
      else 'unspecified' end;
  end if;
  return new;
end $$;
create trigger classify_travel_enquiry before insert or update on public.leads
for each row execute function public.classify_travel_enquiry();

-- Backfill classification and explicitly recorded destinations, retaining every original field.
update public.leads set
  destination = coalesce(destination, nullif(left(substring(message from 'Destination: ([^\r\n]+)'), 150), ''));

create index leads_scope_created_idx on public.leads(enquiry_scope, created_at desc);
create index leads_service_created_idx on public.leads(service_type, created_at desc);
comment on column public.leads.enquiry_scope is 'Form origin: agency, religious travel, or unspecified legacy enquiry';
comment on column public.leads.service_type is 'Normalised requested travel service, independent of form origin';
comment on column public.leads.destination is 'Customer-requested destination; original message retained';
comment on column public.leads.page_path is 'Form pathname only, without customer query parameters';

-- Existing admin-only select/update/delete RLS policies are unchanged.
notify pgrst, 'reload schema';
commit;
