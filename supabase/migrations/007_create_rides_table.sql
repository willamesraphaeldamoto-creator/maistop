-- Create rides table with RLS
create table rides (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  driver_id uuid references users(id) on delete cascade not null,
  status text not null check (status in ('pending', 'accepted', 'in_progress', 'completed', 'canceled')),
  pickup_address text not null,
  dropoff_address text not null,
  fare numeric not null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Enable RLS on rides table
alter table rides enable row level security;

-- Create policy for users to view their own rides
create policy "users can view own rides" on rides
  for select
  using (auth.uid() = user_id);

-- Create policy for users to insert their own rides
create policy "users can insert own rides" on rides
  for insert
  with check (auth.uid() = user_id);

-- Create policy for users to update their own rides
create policy "users can update own rides" on rides
  for update
  using (auth.uid() = user_id);

-- Create policy for service role to access all rides
create policy "service role can access all rides" on rides
  for select
  using (auth.role() = 'service_role');