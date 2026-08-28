export type CategoryId =
  | 'all'
  | 'sut'
  | 'gosht'
  | 'meva-sabzavot'
  | 'non-qandolat'
  | 'ichimliklar'
  | 'baqqollik'
  | 'maishiy';

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  unit: string; // 'kg' | 'litr' | 'dona' | 'pachka'
  image: string;
  description: string;
  features?: string[];
  inStock: boolean;
  stockCount: number;
  isHalal?: boolean;
  isFreshToday?: boolean;
  badge?: 'YANGI' | 'HIT' | 'CHEGIRMA' | 'TAVSIYA';
  rating: number;
  reviewsCount: number;
  minOrder?: number;
  step?: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  description: string;
  count: number;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CameraFeed {
  id: string;
  name: string;
  zone: string;
  status: 'ONLINE' | 'ACTIVE';
  fps: number;
  viewers: number;
  image: string;
  description: string;
  updatedAt: string;
  quality: '1080p HD' | '4K UHD';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'storekeeper';
  text: string;
  timestamp: string;
  suggestedProducts?: Product[];
  actionType?: 'call' | 'view_cameras' | 'view_parking' | 'view_meat' | 'view_dairy';
}

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  deliveryType: 'free_delivery' | 'pickup_car';
  carModel?: string;
  carNumber?: string;
  notes?: string;
  paymentMethod: 'cash' | 'click' | 'payme' | 'card';
}

export interface StoreInfo {
  name: string;
  director: string;
  phone: string;
  displayPhone: string;
  freeDelivery: boolean;
  workingHours: string;
  address: string;
  landmark: string;
  parkingSpots: number;
  parkingAvailable: boolean;
  features: string[];
}
