-- Run this once in your Supabase project's SQL Editor.
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  service text not null,
  appointment_date date not null,
  time_slot text not null,
  customer_name text not null,
  phone text not null,
  email text not null,
  notes text not null default '',
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

-- Prevent two appointment requests from taking the same date/time slot.
create unique index if not exists appointments_unique_active_slot
on public.appointments (appointment_date, time_slot)
where status in ('pending','confirmed');

-- The API uses the service-role key on the server only. Do not expose it in browser code.
alter table public.appointments enable row level security;
