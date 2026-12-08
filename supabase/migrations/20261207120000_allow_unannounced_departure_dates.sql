-- Allow empty departure lists while retaining flight and date validation.
begin;
create or replace function public.valid_travel_options(options jsonb) returns boolean language plpgsql immutable set search_path = public as $$
declare item jsonb; d jsonb; parsed date; seat record; seat_count numeric;
begin
 if options is null or jsonb_typeof(options) is distinct from 'array' then return false; end if;
 if jsonb_array_length(options) = 0 then return false; end if;
 for item in select value from jsonb_array_elements(options) loop
  if jsonb_typeof(item) is distinct from 'object' or coalesce(length(trim(item->>'id')),0)=0 or coalesce(length(trim(item->>'airline')),0)=0 then return false; end if;
  if jsonb_typeof(item->'rate') is distinct from 'number' or (item->>'rate')::numeric <= 0 then return false; end if;
  if jsonb_typeof(item->'dates') is distinct from 'array' then return false; end if;
  for d in select value from jsonb_array_elements(item->'dates') loop
   if jsonb_typeof(d) is distinct from 'string' or (d #>> '{}') !~ '^\d{4}-\d{2}-\d{2}$' then return false; end if;
   parsed := (d #>> '{}')::date;
   if to_char(parsed,'YYYY-MM-DD') <> (d #>> '{}') then return false; end if;
  end loop;
  if (select count(*) <> count(distinct value) from jsonb_array_elements(item->'dates')) then return false; end if;
  if item ? 'seatsByDate' then
   if jsonb_typeof(item->'seatsByDate') is distinct from 'object' then return false; end if;
   for seat in select key, value from jsonb_each(item->'seatsByDate') loop
    if not (item->'dates' ? seat.key) or jsonb_typeof(seat.value) is distinct from 'number' then return false; end if;
    seat_count := (seat.value #>> '{}')::numeric;
    if seat_count < 0 or seat_count > 999999 or seat_count <> trunc(seat_count) then return false; end if;
   end loop;
  end if;
 end loop;
 return (select count(*) = count(distinct value->>'id') from jsonb_array_elements(options));
exception when others then return false;
end $$;
commit;
