export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Pending' | 'Paid' | 'Refunded';

export interface ProductAddOn {
  id: string;
  name: string;
  price: number;
  is_available: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  category_id?: string;
  name: string;
  name_bn?: string;
  slug: string;
  short_description: string;
  short_description_bn?: string;
  full_description: string;
  full_description_bn?: string;
  price: number;
  image_url: string;
  ingredients: string[];
  is_available: boolean;
  is_featured: boolean;
  variants?: ProductVariant[];
  add_ons?: ProductAddOn[];
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sort_order: number;
}

export interface CartItemAddOn {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string; // unique item key including variant & selected add-ons
  productId: string;
  variantId?: string;
  variantName?: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string;
  quantity: number;
  selectedAddOns: CartItemAddOn[];
  totalItemPrice: number;
}

export interface OrderItem {
  id?: string;
  order_id?: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  add_ons: CartItemAddOn[];
  total_price: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  delivery_area: string;
  notes?: string;
  subtotal: number;
  delivery_fee: number;
  total_amount: number;
  payment_method: string;
  payment_status: PaymentStatus;
  status: OrderStatus;
  items?: OrderItem[];
  created_at: string;
  updated_at?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  delivery_address: string;
  total_orders: number;
  created_at: string;
  last_order_at?: string;
}

export interface Review {
  id: string;
  author_name: string;
  rating: number;
  comment: string;
  location?: string;
  is_approved: boolean;
  created_at: string;
}

export interface DeliveryArea {
  id: string;
  name: string;
  delivery_fee: number;
  estimated_delivery_minutes: number;
  is_active: boolean;
}

export interface StoreSettings {
  brand_info: {
    name: string;
    tagline: string;
    phone: string;
    whatsapp: string;
    email: string;
    notification_email?: string;
    email_notifications_enabled?: boolean;
    address: string;
    instagram: string;
    facebook: string;
    opening_hours: string;
  };
  delivery_rules: {
    default_fee: number;
    is_free_delivery?: boolean;
    free_delivery_above: number;
    min_order_amount: number;
    service_area: string;
  };
}
