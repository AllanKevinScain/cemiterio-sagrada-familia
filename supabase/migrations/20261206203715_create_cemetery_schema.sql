create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (btrim(full_name) <> ''),
  role text not null check (role in ('admin', 'secretary')),
  is_active boolean not null default true
);
create table public.graves (
  id uuid primary key default gen_random_uuid(),
  grave_number text not null unique check (grave_number = btrim(grave_number) and grave_number <> ''),
  responsible_name text not null check (btrim(responsible_name) <> ''),
  phone text not null check (btrim(phone) <> ''),
  address text not null check (btrim(address) <> ''),
  tithe_status text not null check (tithe_status in ('up_to_date', 'overdue')),
  cemetery_status text not null check (cemetery_status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);
create table public.deceased_people (
  id uuid primary key default gen_random_uuid(),
  grave_id uuid not null references public.graves(id),
  full_name text not null check (btrim(full_name) <> ''),
  date_of_death date not null
);
create index deceased_people_grave_id_idx on public.deceased_people(grave_id);

alter table public.profiles enable row level security;
alter table public.graves enable row level security;
alter table public.deceased_people enable row level security;
revoke all on public.profiles, public.graves, public.deceased_people from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update on public.graves to authenticated;
grant select, insert, delete on public.deceased_people to authenticated;

create policy profiles_read_own on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy graves_staff on public.graves for all to authenticated
  using (exists (select 1 from public.profiles where id = (select auth.uid()) and is_active))
  with check (exists (select 1 from public.profiles where id = (select auth.uid()) and is_active));
create policy deceased_people_staff on public.deceased_people for all to authenticated
  using (exists (select 1 from public.profiles where id = (select auth.uid()) and is_active))
  with check (exists (select 1 from public.profiles where id = (select auth.uid()) and is_active));

create function public.save_grave(grave_id uuid, grave_data jsonb, people jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  saved_id uuid;
begin
  if people is null or jsonb_typeof(people) <> 'array' or jsonb_array_length(people) = 0 then
    raise exception 'At least one deceased person is required';
  end if;
  if grave_id is null then
    insert into public.graves (grave_number, responsible_name, phone, address, tithe_status, cemetery_status)
    values (btrim(grave_data->>'grave_number'), btrim(grave_data->>'responsible_name'),
      btrim(grave_data->>'phone'), btrim(grave_data->>'address'), grave_data->>'tithe_status', grave_data->>'cemetery_status')
    returning id into saved_id;
  else
    update public.graves set grave_number = btrim(grave_data->>'grave_number'),
      responsible_name = btrim(grave_data->>'responsible_name'), phone = btrim(grave_data->>'phone'),
      address = btrim(grave_data->>'address'), tithe_status = grave_data->>'tithe_status',
      cemetery_status = grave_data->>'cemetery_status', updated_at = now()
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
revoke all on function public.save_grave(uuid, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.save_grave(uuid, jsonb, jsonb) to authenticated;
