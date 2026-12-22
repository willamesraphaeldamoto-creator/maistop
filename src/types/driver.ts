export interface Driver {
  id: string;
  user_id: string;
  license_plate: string;
  vehicle_type: 'car' | 'motorcycle' | 'van';
  vehicle_color: string;
  is_online: boolean;
  rating: number;
  total_rides: number;
  created_at: string;
  updated_at: string;
}

export interface Courier {
  id: string;
  user_id: string;
  is_online: boolean;
  rating: number;
  total_deliveries: number;
  created_at: string;
  updated_at: string;
}

export interface Admin {
  id: string;
  user_id: string;
  permissions: string[];
  created_at: string;
  updated_at: string;
}