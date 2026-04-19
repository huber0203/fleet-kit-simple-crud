-- <!-- CUSTOMIZE --> rename 'entity' to customer's real entity + add their fields
create table if not exists public.entity (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

alter table public.entity enable row level security;
create policy "entity_authenticated_read"
  on public.entity for select to authenticated using (true);
create policy "entity_authenticated_write"
  on public.entity for all to authenticated using (true) with check (true);
