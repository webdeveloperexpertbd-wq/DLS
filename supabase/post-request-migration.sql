-- DLA Post a Request: single-page customer request workflow
-- Safe to run after the existing DLA migrations. Does not alter or delete dla_jobs.
begin;

create table if not exists public.dla_post_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 3 and 120),
  description text not null check (char_length(trim(description)) between 10 and 3000),
  category text not null,
  urgency text not null default 'flexible'
    check (urgency in ('flexible','within_week','within_48_hours','urgent')),
  service_mode text not null default 'onsite'
    check (service_mode in ('onsite','online','both')),
  country text not null,
  city text not null,
  area text not null default '',
  address_line text not null default '',
  budget numeric(12,2) check (budget is null or budget >= 0),
  currency text not null default 'BDT'
    check (currency ~ '^[A-Z]{3}$'),
  contact_phone text not null default '',
  status text not null default 'pending_review'
    check (status in ('pending_review','approved','rejected','closed')),
  reviewer_note text,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists dla_post_requests_customer_created_idx
  on public.dla_post_requests(customer_id, created_at desc);
create index if not exists dla_post_requests_status_created_idx
  on public.dla_post_requests(status, created_at desc);
create index if not exists dla_post_requests_category_idx
  on public.dla_post_requests(category);

alter table public.dla_post_requests enable row level security;

drop policy if exists "Customers can submit own DLA requests" on public.dla_post_requests;
create policy "Customers can submit own DLA requests"
on public.dla_post_requests for insert to authenticated
with check (auth.uid() = customer_id and status = 'pending_review');

drop policy if exists "Customers can view own DLA requests" on public.dla_post_requests;
create policy "Customers can view own DLA requests"
on public.dla_post_requests for select to authenticated
using (auth.uid() = customer_id or public.dla_is_admin());

drop policy if exists "Admins can manage DLA requests" on public.dla_post_requests;
create policy "Admins can manage DLA requests"
on public.dla_post_requests for update to authenticated
using (public.dla_is_admin())
with check (public.dla_is_admin());

grant select, insert, update on public.dla_post_requests to authenticated;

commit;
