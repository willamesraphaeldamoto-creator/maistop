-- Create payment_methods table with RLS
create table payment_methods (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  type text not null check (type in ('pix', 'card', 'krypt')),
  label text not null,
  details jsonb not null default '{}'::jsonb,
  is_default boolean not null default false,
  created_at timestamp with time zone not null default now()
);

-- Enable RLS on payment_methods table
alter table payment_methods enable row level security;

-- Create policy for users to access their own payment methods
create policy "users can view own payment methods" on payment_methods
  for select
  using (auth.uid() = user_id);

-- Create policy for users to insert their own payment methods
create policy "users can insert own payment methods" on payment_methods
  for insert
  with check (auth.uid() = user_id);

-- Create policy for users to update their own payment methods
create policy "users can update own payment methods" on payment_methods
  for update
  using (auth.uid() = user_id);

-- Create policy for users to delete their own payment methods
create policy "users can delete own payment methods" on payment_methods
  for delete
  using (auth.uid() = user_id);