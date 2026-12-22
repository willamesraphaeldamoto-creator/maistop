-- Create addresses table with RLS
create table addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  street text not null,
  number text not null,
  complement text,
  neighborhood text not null,
  city text not null,
  state text not null,
  cep text not null,
  latitude numeric not null,
  longitude numeric not null,
  is_default boolean not null default false,
  created_at timestamp with time zone not null default now()
);

-- Enable RLS on addresses table
alter table addresses enable row level security;

-- Create policy for users to access their own addresses
create policy "users can view own addresses" on addresses
  for select
  using (auth.uid() = user_id);

-- Create policy for users to insert their own addresses
create policy "users can insert own addresses" on addresses
  for insert
  with check (auth.uid() = user_id);

-- Create policy for users to update their own addresses
create policy "users can update own addresses" on addresses
  for update
  using (auth.uid() = user_id);

-- Create policy for users to delete their own addresses
create policy "users can delete own addresses" on addresses
  for delete
  using (auth.uid() = user_id);