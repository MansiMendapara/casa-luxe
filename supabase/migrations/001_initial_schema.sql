-- CASA LUXE — Optional Supabase PostgreSQL Schema & Row-Level Security
-- Run in Supabase SQL Editor when enabling live backend persistence.

create extension if not exists "pgcrypto";

-- 1. Profiles & Roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Catalog Tables
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text
);

create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text
);

create table if not exists public.products (
  id text primary key,
  sku text not null unique,
  name text not null,
  slug text not null unique,
  category text not null,
  subcategory text not null,
  collection_name text not null,
  room_type text not null,
  interior_style text not null,
  description text not null,
  price integer not null check (price >= 0),
  discounted_price integer check (discounted_price is null or discounted_price >= 0),
  material text not null,
  dimensions text not null,
  weight text not null,
  stock integer not null default 0,
  care_instructions text,
  assembly_info text,
  is_featured boolean not null default false,
  is_best_seller boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id text primary key,
  product_id text not null references public.products(id) on delete cascade,
  sku text not null unique,
  color_name text not null,
  color_hex text not null,
  fabric text,
  wood_finish text,
  size text,
  price integer not null check (price >= 0),
  discounted_price integer,
  stock integer not null default 0
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  url text not null,
  alt_text text,
  sort_order integer not null default 0
);

-- 3. Shopping & Wishlist
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, product_id)
);

create table if not exists public.coupons (
  code text primary key,
  description text not null,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  value integer not null check (value > 0),
  min_subtotal integer not null default 0,
  active boolean not null default true
);

-- 4. Orders & Shipments
create table if not exists public.orders (
  id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address jsonb not null,
  delivery_method text not null,
  assembly_requested boolean not null default false,
  payment_method text not null,
  subtotal integer not null,
  discount integer not null default 0,
  coupon_code text,
  shipping_fee integer not null default 0,
  assembly_fee integer not null default 0,
  gst_amount integer not null default 0,
  total integer not null,
  status text not null default 'Placed',
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  product_id text not null,
  variant_id text not null,
  sku text not null,
  product_name text not null,
  unit_price integer not null,
  quantity integer not null check (quantity > 0),
  variant_label text
);

-- 5. Consultations & Editorial
create table if not exists public.consultation_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  room_type text not null,
  preferred_style text not null,
  budget_range text not null,
  preferred_date date not null,
  requirements text not null,
  status text not null default 'Scheduled',
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_products_room on public.products(room_type);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_consultations_created on public.consultation_requests(created_at desc);

-- Row-Level Security
alter table public.profiles enable row level security;
alter table public.customer_addresses enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.wishlists enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.consultation_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Helper function for admin check
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Public read access for catalog
create policy "Catalog products readable by everyone"
  on public.products for select using (true);
create policy "Catalog variants readable by everyone"
  on public.product_variants for select using (true);
create policy "Catalog images readable by everyone"
  on public.product_images for select using (true);

-- Admin write access for catalog
create policy "Admins manage products"
  on public.products for all using (public.is_admin());

-- User-owned profile & addresses
create policy "Users view own profile"
  on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users manage own addresses"
  on public.customer_addresses for all using (auth.uid() = user_id);
create policy "Users manage own wishlists"
  on public.wishlists for all using (auth.uid() = user_id);

-- Orders policies
create policy "Users view own orders or admin"
  on public.orders for select using (auth.uid() = user_id or public.is_admin());
create policy "Users insert own orders"
  on public.orders for insert with check (auth.uid() = user_id or user_id is null);
create policy "Admins update orders"
  on public.orders for update using (public.is_admin());

-- Consultation policies
create policy "Anyone can request consultation"
  on public.consultation_requests for insert with check (true);
create policy "Users view own consultations or admin"
  on public.consultation_requests for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins update consultations"
  on public.consultation_requests for update using (public.is_admin());

-- Newsletter
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert with check (true);
