-- Create users table with RLS
create table users (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text unique not null,
  phone text,
  role text not null check (role in ('cliente', 'lojista', 'entregador', 'motorista', 'admin')),
  password text not null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Enable RLS on users table
alter table users enable row level security;

-- Create policy for users to access their own data
create policy "users can view own profile" on users
  for select
  using (auth.uid() = id);

-- Create policy for users to update their own profile
create policy "users can update own profile" on users
  for update
  using (auth.uid() = id);

-- Create policy for service role to access all users
create policy "service role can access all users" on users
  for select
  using (auth.role() = 'service_role');