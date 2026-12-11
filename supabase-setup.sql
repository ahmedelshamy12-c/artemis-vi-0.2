-- ARTEMIS VI HQ · shared chat for the public demo
create table if not exists public.artemis_messages (
  id uuid primary key default gen_random_uuid(),
  channel_id text not null,
  author_id text not null,
  author_name text not null,
  author_color text,
  body text not null check (char_length(body) <= 2000),
  reply_to uuid references public.artemis_messages (id) on delete set null,
  reactions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists artemis_messages_channel_created_idx
  on public.artemis_messages (channel_id, created_at);

alter table public.artemis_messages enable row level security;

drop policy if exists "artemis read" on public.artemis_messages;
create policy "artemis read" on public.artemis_messages
  for select to anon, authenticated using (true);

drop policy if exists "artemis insert" on public.artemis_messages;
create policy "artemis insert" on public.artemis_messages
  for insert to anon, authenticated with check (true);

drop policy if exists "artemis update" on public.artemis_messages;
create policy "artemis update" on public.artemis_messages
  for update to anon, authenticated using (true) with check (true);

drop policy if exists "artemis delete" on public.artemis_messages;
create policy "artemis delete" on public.artemis_messages
  for delete to anon, authenticated using (true);

grant select, insert, update, delete on public.artemis_messages to anon, authenticated;

-- realtime needs the full old row so deletes can be matched by id
alter table public.artemis_messages replica identity full;

-- and the table has to be published to the realtime stream
do $$
begin
  alter publication supabase_realtime add table public.artemis_messages;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;
