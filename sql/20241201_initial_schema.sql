-- MAISTOP Platform Schema v1.0
-- Multi-tenant platform with delivery (maisdelivery) and taxi (maistaxi) modules

-- ============================================================
-- ENUM TYPES
-- ============================================================

-- Delivery order status
CREATE TYPE order_status AS ENUM (
  'pending',
  'confirmed',
  'preparing',
  'ready_for_pickup',
  'in_transit',
  'delivered',
  'cancelled',
  'refunded'
);

-- Ride status
CREATE TYPE ride_status AS ENUM (
  'requested',
  'accepted',
  'driver_en_route',
  'arrived',
  'in_trip',
  'completed',
  'cancelled',
  'no_driver_available'
);

-- Payment status
CREATE TYPE payment_status AS ENUM (
  'pending',
  'processing',
  'completed',
  'failed',
  'refunded',
  'pending_pix_confirmation'
);

-- Coupon type
CREATE TYPE coupon_type AS ENUM (
  'percentage',
  'fixed_amount',
  'free_delivery',
  'free_ride'
);

-- Coupon status
CREATE TYPE coupon_status AS ENUM (
  'active',
  'used',
  'expired',
  'cancelled'
);

-- User roles
CREATE TYPE user_role AS ENUM (
  'cliente',
  'lojista',
  'entregador',
  'motorista',
  'admin'
);

-- Payment method type
CREATE TYPE payment_method_type AS ENUM (
  'pix',
  'credit_card',
  'debit_card',
  'wallet'
);

-- Address type
CREATE TYPE address_type AS ENUM (
  'home',
  'work',
  'pickup',
  'dropoff'
);

-- ============================================================
-- PROFILES & AUTH
-- ============================================================

CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  role user_role NOT NULL DEFAULT 'cliente',
  name TEXT,
  phone TEXT,
  cpf_cnpj TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Addresses table for all user types
CREATE TABLE addresses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type address_type NOT NULL DEFAULT 'home',
  street TEXT NOT NULL,
  number TEXT,
  complement TEXT,
  neighborhood TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip_code TEXT,
  is_default BOOLEAN DEFAULT false,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- DELIVERY MODULE (maisdelivery)
-- ============================================================

-- Stores/Loja table
CREATE TABLE stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  logo_url TEXT,
  cover_url TEXT,
  rating DECIMAL(3, 2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  delivery_fee DECIMAL(10, 2) DEFAULT 0,
  minimum_order DECIMAL(10, 2) DEFAULT 15.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products/Products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  compare_at_price DECIMAL(10, 2),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  stock INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  store_id UUID REFERENCES stores(id) ON DELETE RESTRICT,
  status order_status NOT NULL DEFAULT 'pending',
  payment_status payment_status NOT NULL DEFAULT 'pending',
  subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0,
  delivery_fee DECIMAL(10, 2) NOT NULL DEFAULT 0,
  discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL DEFAULT 0,
  delivery_address_id UUID REFERENCES addresses(id),
  payment_id UUID,
  coupon_id UUID REFERENCES coupons(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  delivered_at TIMESTAMP WITH TIME ZONE
);

-- Order items
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  price DECIMAL(10, 2) NOT NULL,
  customizations JSONB DEFAULT '{}'
);

-- Coupons table
CREATE TABLE coupons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  type coupon_type NOT NULL,
  value DECIMAL(10, 2) NOT NULL,
  min_order DECIMAL(10, 2) DEFAULT 0,
  max_uses INTEGER,
  uses_count INTEGER DEFAULT 0,
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Store ratings/reviews
CREATE TABLE store_ratings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(store_id, client_id)
);

-- ============================================================
-- TAXI MODULE (maistaxi)
-- ============================================================

-- Drivers table
CREATE TABLE drivers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  license_number TEXT NOT NULL,
  vehicle_model TEXT,
  vehicle_plate TEXT,
  vehicle_color TEXT,
  status BOOLEAN DEFAULT false, -- online/offline
  rating DECIMAL(3, 2) DEFAULT 0,
  total_rides INTEGER DEFAULT 0,
  earnings DECIMAL(12, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trips/Rides table
CREATE TABLE trips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rider_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id),
  status ride_status NOT NULL DEFAULT 'requested',
  pickup_location TEXT NOT NULL,
  dropoff_location TEXT NOT NULL,
  pickup_latitude DECIMAL(10, 8) NOT NULL,
  pickup_longitude DECIMAL(11, 8) NOT NULL,
  dropoff_latitude DECIMAL(10, 8),
  dropoff_longitude DECIMAL(11, 8),
  base_fare DECIMAL(10, 2) NOT NULL DEFAULT 5.00,
  distance_km DECIMAL(10, 2) DEFAULT 0,
  duration_minutes INTEGER DEFAULT 0,
  surge_multiplier DECIMAL(5, 2) DEFAULT 1.00,
  final_price DECIMAL(10, 2),
  payment_id UUID,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trip requests history (for analytics)
CREATE TABLE trip_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  rider_latitude DECIMAL(10, 8) NOT NULL,
  rider_longitude DECIMAL(11, 8) NOT NULL,
  driver_id UUID REFERENCES drivers(id),
  accepted_at TIMESTAMP WITH TIME ZONE,
  rejected_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trip ratings
CREATE TABLE trip_ratings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  rider_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(trip_id, rider_id, driver_id)
);

-- ============================================================
-- PAYMENTS & PIX
-- ============================================================

-- Payments table
CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'delivery' or 'ride'
  reference_id UUID NOT NULL, -- order_id or trip_id
  amount DECIMAL(10, 2) NOT NULL,
  payment_method payment_method_type NOT NULL,
  status payment_status NOT NULL DEFAULT 'pending',
  pix_key TEXT,
  pix_qr_code_url TEXT,
  pix_transaction_id TEXT,
  payment_date TIMESTAMP WITH TIME ZONE,
  failure_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- PIX transactions table
CREATE TABLE pix_transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  payment_id UUID REFERENCES payments(id) ON DELETE CASCADE,
  txid TEXT UNIQUE, -- Banco central transaction ID
  amount DECIMAL(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, confirmed, failed, refunded
  confirmed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- WALLET/BALANCE
-- ============================================================

CREATE TABLE wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  balance DECIMAL(12, 2) DEFAULT 0,
  total_earned DECIMAL(12, 2) DEFAULT 0,
  total_withdrawn DECIMAL(12, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Withdrawals/requests
CREATE TABLE withdrawals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  bank_account_last4 TEXT,
  bank_name TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, processing, completed, failed
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processed_at TIMESTAMP WITH TIME ZONE,
  failure_reason TEXT
);

-- ============================================================
-- ADMINISTRATION
-- ============================================================

-- System settings
CREATE TABLE system_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit log
CREATE TABLE audit_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  details JSONB DEFAULT '{}',
  ip_address INET,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE pix_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================

-- Orders indexes
CREATE INDEX idx_orders_client_id ON orders(client_id);
CREATE INDEX idx_orders_store_id ON orders(store_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);

-- Products indexes
CREATE INDEX idx_products_store_id ON products(store_id);
CREATE INDEX idx_products_active ON products(is_active);

-- Stores indexes
CREATE INDEX idx_stores_owner_id ON stores(owner_id);
CREATE INDEX idx_stores_active ON stores(is_active);

-- Coupons indexes
CREATE INDEX idx_coupons_code ON coupons(code);
CREATE INDEX idx_coupons_active ON coupons(is_active);

-- Payments indexes
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_type ON payments(type);

-- Trips indexes
CREATE INDEX idx_trips_rider_id ON trips(rider_id);
CREATE INDEX idx_trips_driver_id ON trips(driver_id);
CREATE INDEX idx_trips_status ON trips(status);

-- Drivers indexes
CREATE INDEX idx_drivers_status ON drivers(status);

-- Wallet indexes
CREATE INDEX idx_wallets_user_id ON wallets(user_id);

-- Addresses indexes
CREATE INDEX idx_addresses_user_id ON addresses(user_id);

-- System settings
CREATE INDEX idx_system_settings_key ON system_settings(key);

-- Audit log
CREATE INDEX idx_audit_log_created ON audit_log(created_at);
CREATE INDEX idx_audit_log_user ON audit_log(user_id);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Update profiles updated_at
CREATE OR REPLACE FUNCTION update_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_profiles_updated_at();

-- Update addresses updated_at
CREATE OR REPLACE FUNCTION update_addresses_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_addresses_updated_at
  BEFORE UPDATE ON addresses
  FOR EACH ROW
  EXECUTE FUNCTION update_addresses_updated_at();

-- Update stores updated_at
CREATE OR REPLACE FUNCTION update_stores_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_stores_updated_at
  BEFORE UPDATE ON stores
  FOR EACH ROW
  EXECUTE FUNCTION update_stores_updated_at();

-- Update products updated_at
CREATE OR REPLACE FUNCTION update_products_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_products_updated_at();

-- Update orders updated_at
CREATE OR REPLACE FUNCTION update_orders_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_orders_updated_at();

-- Update wallets updated_at
CREATE OR REPLACE FUNCTION update_wallets_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_wallets_updated_at
  BEFORE UPDATE ON wallets
  FOR EACH ROW
  EXECUTE FUNCTION update_wallets_updated_at();

-- Update trips updated_at
CREATE OR REPLACE FUNCTION update_trips_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_trips_updated_at
  BEFORE UPDATE ON trips
  FOR EACH ROW
  EXECUTE FUNCTION update_trips_updated_at();

-- ==========================================================--
-- DEFAULT SETTINGS
-- ============================================================

INSERT INTO system_settings (key, value) VALUES
  ('app_name', 'MAISTOP'),
  ('app_description', 'Plataforma integrada de delivery e taxi'),
  ('default_delivery_fee', '5.00'),
  ('minimum_order_amount', '15.00'),
  ('base_ride_fare', '5.00'),
  ('pix_timeout_minutes', '30'),
  ('payout_commission', '10.00');

-- ============================================================
-- VIEWS FOR COMMON QUERIES
-- ============================================================

-- View: Active stores with products count
CREATE OR REPLACE VIEW view_active_stores AS
SELECT 
  s.id,
  s.name,
  s.description,
  s.rating,
  s.is_active,
  s.delivery_fee,
  s.minimum_order,
  COUNT(p.id) AS products_count,
  COALESCE(AVG(sr.rating)::numeric, 0) AS average_rating
FROM stores s
LEFT JOIN products p ON p.store_id = s.id AND p.is_active = true
LEFT JOIN store_ratings sr ON sr.store_id = s.id
WHERE s.is_active = true
GROUP BY s.id;

-- View: Active deliveries with client info
CREATE OR REPLACE VIEW view_active_deliveries AS
SELECT 
  o.id,
  o.status,
 o.total,
  c.name AS client_name,
  c.phone AS client_phone,
  s.name AS store_name,
  p.name AS product_name
FROM orders o
JOIN profiles c ON o.client_id = c.id
JOIN stores s ON o.store_id = s.id
LEFT JOIN order_items p ON o.id = p.order_id;

-- View: Active trips with rider/driver info
CREATE OR REPLACE VIEW view_active_trips AS
SELECT 
  t.id,
  t.status,
  t.final_price,
  r.name AS rider_name,
  d.license_number AS driver_license,
  v.vehicle_plate AS vehicle_plate
FROM trips t
JOIN profiles r ON t.rider_id = r.id
LEFT JOIN drivers d ON t.driver_id = d.id
LEFT JOIN profiles v ON d.user_id = v.id;

-- View: Driver earnings summary
CREATE OR REPLACE VIEW view_driver_earnings AS
SELECT 
  d.id,
  u.name AS driver_name,
  u.phone AS driver_phone,
  d.total_rides,
  d.earnings,
  COALESCE(w.balance, 0) AS wallet_balance
FROM drivers d
JOIN profiles u ON d.user_id = u.id
LEFT JOIN wallets w ON w.user_id = d.id;

-- View: Client order history
CREATE OR REPLACE VIEW view_client_order_history AS
SELECT 
  o.id,
  o.status,
  o.total,
  o.created_at,
  s.name AS store_name,
  o.payment_status
FROM orders o
JOIN profiles c ON o.client_id = c.id
JOIN stores s ON o.store_id = s.id
ORDER BY o.created_at DESC;