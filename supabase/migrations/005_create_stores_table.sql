-- Create stores table with RLS
create table stores (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  logo_url text,
  address text not null,
  phone text,
  is_open boolean not null default true,
  delivery_fee numeric not null default 0,
  min_order numeric not null default 0,
  estimated_delivery_time integer not null default 30,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Enable RLS on stores table
alter table stores enable row level security;

-- Create policy for users to view stores
create policy "users can view stores" on stores
  for select
  using (true);

-- Create policy for service role to access all stores
create policy "service role can access all stores" on stores
  for select
  using (auth.role() = 'service_role');

-- Create policy for service role to insert stores
create policy "service role can insert stores" on stores
  for insert
  with check (auth.role() = 'service_role');

-- Create policy for service role to update stores
create policy "service role can update stores" on stores
  for update
  using (auth.role() = 'service_role');

-- Create policy for service role to delete stores
create policy "service role can delete stores" on stores
  for delete
  using (auth.role() = 'service_role');