export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'cliente' | 'lojista' | 'entregador' | 'motorista' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export interface Address {
  id: string;
  user_id: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  latitude: number;
  longitude: number;
  is_default: boolean;
  created_at: string;
}

export interface PaymentMethod {
  id: string;
  user_id: string;
  type: 'pix' | 'card' | 'krypt';
  label: string;
  details: Record<string, any>;
  is_default: boolean;
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  max_uses?: number;
  uses_count?: number;
  active: boolean;
  created_at: string;
}

export interface OrderStatus:
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'on-the-way'
  | 'delivered'
  | 'cancelled';

export interface RideStatus:
  | 'pending'
  | 'accepting'
  | 'on-the-way'
  | 'finished'
  | 'cancelled';

export interface Product {
  id: string;
  lojista_id: string;
  name: string;
  description?: string;
  price: number;
  unit: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface OrderItem {
  product_id: string;
  quantity: number;
  price_at_purchase: number;
}

export interface DeliveryOrder {
  id: string;
  client_id: string;
  lojista_id: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  delivery_address: Address;
  estimated_delivery?: string;
  rider_id?: string;
  created_at: string;
  updated_at: string;
}

export interface RideRequest {
  id: string;
  client_id: string;
  pickup_latitude: number;
  pickup_longitude: number;
  dropoff_latitude: number;
  dropoff_longitude: number;
  status: RideStatus;
  fare: number;
  distance_km: number;
  driver_id?: string;
  created_at: string;
  updated_at: string;
}