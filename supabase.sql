-- Einmal im Supabase SQL Editor ausführen (SQL Editor → New query → Run)

create table if not exists dishes (
  id text primary key,
  name text not null,
  cat text not null,
  ings jsonb not null default '[]',
  prep text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists items (
  id text primary key,
  name text not null,
  amount double precision,
  unit text not null default '',
  section text not null,
  checked boolean not null default false,
  src jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists settings (
  id text primary key,
  value jsonb
);

-- Nur eingeloggte Nutzer (Jonas & Lea) dürfen lesen und schreiben
alter table dishes enable row level security;
alter table items enable row level security;
alter table settings enable row level security;

create policy "nur eingeloggt" on dishes for all to authenticated using (true) with check (true);
create policy "nur eingeloggt" on items for all to authenticated using (true) with check (true);
create policy "nur eingeloggt" on settings for all to authenticated using (true) with check (true);

-- Live-Updates zwischen den Handys
alter publication supabase_realtime add table dishes, items, settings;
