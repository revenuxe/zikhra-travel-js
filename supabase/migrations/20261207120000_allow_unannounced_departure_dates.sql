-- Allow empty departure lists while retaining flight and date validation.
begin;
create or replace function public.valid_travel_options(options jsonb) returns boolean language plpgsql immutable set search_path = public as $$
declare item jsonb; d text; parsed date;
begin
 if jsonb_typeof(options) <> 'array' or jsonb_array_length(options) = 0 then return false; end if;
 for item in select value from jsonb_array_elements(options) loop
  if jsonb_typeof(item) <> 'object' or coalesce(length(trim(item->>'id')),0)=0 or coalesce(length(trim(item->>'airline')),0)=0 or jsonb_typeof(item->'rate') <> 'number' or (item->>'rate')::numeric <= 0 then return false; end if;
  if jsonb_typeof(item->'dates') is distinct from 'array' then return false; end if;
  for d in select jsonb_array_elements_text(item->'dates') loop
   if d !~ '^\d{4}-\d{2}-\d{2}$' then return false; end if;
   parsed := d::date;
   if to_char(parsed,'YYYY-MM-DD') <> d then return false; end if;
  end loop;
 end loop;
 return (select count(*) = count(distinct value->>'id') from jsonb_array_elements(options));
exception when others then return false;
end $$;
commit;
