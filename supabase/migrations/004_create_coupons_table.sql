-- Create coupons table with RLS
create table coupons (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric not null,
  min_order_value numeric not null default 0,
  max_discount numeric not null default 0,
  max_uses integer not null default 1,
  used_count integer not null default 0,
  expires_at timestamp with time zone,
  is_active boolean not null default true,
  created_at timestamp with time zone not null default now()
);

-- Enable RLS on coupons table
alter table coupons enable row level security;

-- Create policy for users to view active coupons
create policy "users can view active coupons" on coupons
  for select
  using (is_active = true);

-- Create policy for service role to access all coupons
create policy "service role can access all coupons" on coupons
  for select
  using (auth.role() = 'service_role');

-- Create policy for service role to update coupons
create policy "service role can update coupons" on coupons
  for update
  using (auth.role() = 'service_role');