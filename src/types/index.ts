export * from './user';
export * from './store';
export * from './driver';

export type UserRole = 'cliente' | 'lojista' | 'entregador' | 'motorista' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}