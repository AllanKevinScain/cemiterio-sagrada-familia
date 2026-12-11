alter table public.graves
  add column space_type text check (space_type in ('grave', 'niche')),
  add column tithe_notes text,
  add column cemetery_notes text,
  add column general_notes text;

create function public.require_grave_space_type()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if new.space_type is null then
    raise not_null_violation using message = 'A cemetery space type is required';
  end if;
  return new;
end;
$$;

create trigger require_grave_space_type
before insert or update of space_type on public.graves
for each row execute function public.require_grave_space_type();

create or replace function public.save_grave(grave_id uuid, grave_data jsonb, people jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  saved_id uuid;
begin
  if people is null or jsonb_typeof(people) <> 'array' or jsonb_array_length(people) = 0 then
    raise exception 'At least one deceased person is required';
  end if;
  if grave_id is null then
    insert into public.graves (grave_number, responsible_name, phone, address, tithe_status, cemetery_status, space_type, tithe_notes, cemetery_notes, general_notes)
    values (btrim(grave_data->>'grave_number'), btrim(grave_data->>'responsible_name'),
      btrim(grave_data->>'phone'), btrim(grave_data->>'address'), grave_data->>'tithe_status', grave_data->>'cemetery_status', grave_data->>'space_type',
      nullif(btrim(grave_data->>'tithe_notes'), ''), nullif(btrim(grave_data->>'cemetery_notes'), ''),
      nullif(btrim(grave_data->>'general_notes'), ''))
    returning id into saved_id;
  else
    update public.graves set grave_number = btrim(grave_data->>'grave_number'),
      responsible_name = btrim(grave_data->>'responsible_name'), phone = btrim(grave_data->>'phone'),
      address = btrim(grave_data->>'address'), tithe_status = grave_data->>'tithe_status',
      cemetery_status = grave_data->>'cemetery_status', space_type = grave_data->>'space_type',
      tithe_notes = nullif(btrim(grave_data->>'tithe_notes'), ''),
      cemetery_notes = nullif(btrim(grave_data->>'cemetery_notes'), ''),
      general_notes = nullif(btrim(grave_data->>'general_notes'), ''), updated_at = now()
    where id = grave_id and archived_at is null
    returning id into saved_id;
    if saved_id is null then raise exception 'Grave unavailable'; end if;
    delete from public.deceased_people as person where person.grave_id = saved_id;
  end if;
  insert into public.deceased_people (grave_id, full_name, date_of_death)
  select saved_id, btrim(person.full_name), person.date_of_death
  from jsonb_to_recordset(people) as person(full_name text, date_of_death date);
  return saved_id;
end;
$$;
