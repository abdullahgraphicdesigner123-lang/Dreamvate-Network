create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text,
  company text,
  selected_service text,
  message text not null check (char_length(message) between 5 and 4000),
  status text not null default 'new' check (status in ('new', 'contacted', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_description text not null default '',
  full_description text,
  icon_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  client_name text,
  category text,
  description text,
  image_url text,
  project_url text,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  company text,
  testimonial text not null,
  client_image_url text,
  rating integer not null default 5 check (rating between 1 and 5),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  id text primary key default 'default',
  agency_email text not null default '',
  phone_number text not null default '',
  whatsapp_number text not null default '',
  social_links jsonb not null default '{}'::jsonb,
  address text not null default '',
  business_hours text not null default '',
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at before update on public.leads for each row execute procedure public.set_updated_at();
drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at before update on public.services for each row execute procedure public.set_updated_at();
drop trigger if exists portfolio_set_updated_at on public.portfolio_projects;
create trigger portfolio_set_updated_at before update on public.portfolio_projects for each row execute procedure public.set_updated_at();
drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at before update on public.testimonials for each row execute procedure public.set_updated_at();
drop trigger if exists website_settings_set_updated_at on public.website_settings;
create trigger website_settings_set_updated_at before update on public.website_settings for each row execute procedure public.set_updated_at();

insert into public.website_settings (id)
values ('default')
on conflict (id) do nothing;

alter table public.leads enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.website_settings enable row level security;

-- All application reads and writes go through the protected Vercel API.
-- The service-role key used there bypasses RLS and must never be exposed client-side.
