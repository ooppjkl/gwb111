export interface Store {
  id: string;
  name: string;
  rating: number;
  monthlySales: number;
  deliveryFee: number;
  deliveryTime: number;
  distance: number;
  image: string;
  tags: string[];
  isOpen: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  sales: number;
  rating: number;
  description: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  tag: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'completed';
  rider: Rider;
  estimatedTime: string;
  address: Address;
  store: Store;
}

export interface Rider {
  id: string;
  name: string;
  rating: number;
  deliveries: number;
  phone: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Activity {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag?: string;
}