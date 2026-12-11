/**
 * supabaseConfig.js
 * The two values that turn the community from a browser-local demo into a
 * chat that people on different devices share: a Supabase project URL and its
 * public "anon" key. Both are entered in the app (⚡ Live chat), saved in this
 * browser only, and sent straight to the Supabase client library — there is no
 * server of ours in between.
 *
 * The anon key is meant to be public: it only allows what the table's row
 * level security policies allow. See SUPABASE_SQL below for the policies this
 * build expects, and README §10 for the tradeoff.
 */

export const SUPABASE_CONFIG_KEY = 'artemisvi-supabase-v1';
export const MESSAGES_TABLE = 'artemis_messages';

/**
 * People paste the URL in a few shapes: with a trailing slash, with /rest/v1
 * left on the end, sometimes without https://. Normalise to the bare origin.
 */
export function normalizeSupabaseUrl(raw) {
  let url = String(raw || '').trim();
  if (!url) return '';
  url = url.replace(/\/+$/, '');
  url = url.replace(/\/rest\/v1$/i, '');
  url = url.replace(/\/realtime\/v1$/i, '');
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  return url;
}

export function isValidSupabaseUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/** The key is a JWT; a length check catches a pasted URL or half a key. */
export function looksLikeAnonKey(key) {
  const k = String(key || '').trim();
  // New-style Supabase publishable keys (sb_publishable_...) are not JWTs.
  if (/^sb_publishable_[A-Za-z0-9_-]{10,}$/.test(k)) return true;
  return k.length > 60 && k.split('.').length === 3;
}

export function loadSupabaseConfig() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SUPABASE_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.url || !parsed.key) return null;
    return { url: parsed.url, key: parsed.key };
  } catch {
    return null;
  }
}

export function saveSupabaseConfig({ url, key }) {
  const clean = { url: normalizeSupabaseUrl(url), key: String(key || '').trim() };
  try {
    window.localStorage.setItem(SUPABASE_CONFIG_KEY, JSON.stringify(clean));
  } catch {
    /* storage blocked — the session still works, it just will not be remembered */
  }
  return clean;
}

export function clearSupabaseConfig() {
  try {
    window.localStorage.removeItem(SUPABASE_CONFIG_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * A build-time default, for people who build the project themselves:
 * VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in a .env file.
 */
export function envSupabaseConfig() {
  const url = import.meta.env?.VITE_SUPABASE_URL;
  const key = import.meta.env?.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: normalizeSupabaseUrl(url), key: String(key).trim() };
}

/**
 * The published default: `supabase.config.json` sits next to index.html in the
 * deployed folder. Put the two values there once and every visitor gets the
 * shared room without pasting anything. Editing that one file and re-uploading
 * the folder is the whole deploy step — no rebuild.
 */
export async function fetchRuntimeConfig() {
  try {
    const res = await fetch('supabase.config.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const url = normalizeSupabaseUrl(data?.url);
    const key = String(data?.key || '').trim();
    if (!url || !key) return null;
    if (/YOUR-|your-project|example/i.test(url) || /YOUR-|PASTE/i.test(key)) return null;
    if (!isValidSupabaseUrl(url) || !looksLikeAnonKey(key)) return null;
    return { url, key };
  } catch {
    return null;
  }
}

export function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/**
 * The exact SQL she pastes into Supabase → SQL Editor → Run. Kept here (and in
 * README §10) so the app, the docs and this file cannot drift apart.
 */
export const SUPABASE_SQL = `-- ARTEMIS VI HQ · shared chat for the public demo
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
`;
