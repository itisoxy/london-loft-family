-- Run this in your Supabase SQL editor (Dashboard → SQL Editor → New query)

create table if not exists contact_submissions (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text not null,
  postcode   text not null,
  service    text not null,
  message    text not null default '',
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table contact_submissions enable row level security;

-- Allow the API (anon key) to insert new rows only
create policy "Allow public inserts"
  on contact_submissions
  for insert
  to anon
  with check (true);

-- Only authenticated users (you, via the dashboard) can read submissions
create policy "Allow authenticated reads"
  on contact_submissions
  for select
  to authenticated
  using (true);
