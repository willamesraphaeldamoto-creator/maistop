-- Create orders table with RLS
create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  store_id uuid references stores(id) on delete cascade not null,
  status text not null check (status in ('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'canceled')),
  total numeric not null,
  discount numeric default 0,
  delivery_fee numeric default 0,
  address_id uuid references addresses(id) on delete cascade not null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Enable RLS on orders table
alter table orders enable row level security;

-- Create policy for users to view their own orders
create policy "users can view own orders" on orders
  for select
  using (auth.uid() = user_id);

-- Create policy for users to insert their own orders
create policy "users can insert own orders" on orders
  for insert
  with check (auth.uid() = user_id);

-- Create policy for users to update their own orders
create policy "users can update own orders" on orders
  for update
  using (auth.uid() = user_id);

-- Create policy for service role to access all orders
create policy "service role can access all orders" on orders
  for select
  using (auth.role() = 'service_role');