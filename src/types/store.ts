export interface Store {
  id: string;
  name: string;
  description?: string;
  logo_url?: string;
  address: Address;
  phone?: string;
  is_open: boolean;
  opening_hours?: {
    monday: { open: string; close: string };
    tuesday: { open: string; close: string };
    wednesday: { open: string; close: string };
    thursday: { open: string; close: string };
    friday: { open: string; close: string };
    saturday: { open: string; close: string };
    sunday: { open: string; close: string };
  };
  delivery_fee: number;
  min_order: number;
  estimated_delivery_time: number;
  created_at: string;
  updated_at: string;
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