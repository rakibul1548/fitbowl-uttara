import { supabase, isSupabaseConfigured } from './client';
import { Product, Order, Customer, Review, DeliveryArea, StoreSettings, OrderStatus } from '@/types/database';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Chia Seed Fruit Bowl',
    slug: 'chia-seed-fruit-bowl',
    short_description: 'Soaked Chia Seeds, Milk, Dates, Nuts, Apple, Banana, Pomegranate.',
    full_description: 'A deliciously creamy and nutrient-dense signature bowl crafted with slowly soaked organic chia seeds folded in chilled fresh milk, layered with soft sweet dates, roasted golden nuts, sliced crisp apples, ripe bananas, and bursting ruby pomegranate jewels.',
    price: 380,
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      'Soaked Chia Seeds',
      'Milk',
      'Dates',
      'Nuts',
      'Apple',
      'Banana',
      'Pomegranate',
    ],
    is_available: true,
    is_featured: true,
    add_ons: [
      {
        id: 'addon-pb-01',
        name: 'Peanut Butter',
        price: 50,
        is_available: true,
      },
    ],
  },
  {
    id: 'prod-002',
    name: 'Dates Power Muesli Bowl',
    slug: 'dates-power-muesli-bowl',
    short_description: 'Rolled Oats, Milk, Dates, Nuts, Apple, Banana, Dried Fruits.',
    full_description: 'Sustained energy in every spoonful. Wholesome rolled oats soaked in refreshing cold milk, blended with caramel-like dates, toasted almond and walnut pieces, juicy apple matchsticks, fresh banana coins, and premium sun-dried fruits.',
    price: 350,
    image_url: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      'Rolled Oats',
      'Milk',
      'Dates',
      'Nuts',
      'Apple',
      'Banana',
      'Dried Fruits',
    ],
    is_available: true,
    is_featured: true,
    add_ons: [
      {
        id: 'addon-pb-02',
        name: 'Peanut Butter',
        price: 50,
        is_available: true,
      },
    ],
  },
  {
    id: 'prod-003',
    name: 'Protein Energy Balls',
    slug: 'protein-energy-balls',
    short_description: 'Almonds, Peanuts, Walnuts, Dates, Honey, Flax Seeds, Chia Seeds, Oats.',
    full_description: 'Handmade guilt-free protein power truffles. Made strictly with pure ground almonds, roasted peanuts, walnut hearts, Medjool dates, pure wildflower honey, golden flax seeds, whole chia seeds, and fine rolled oats. Box of 4 delicious bites.',
    price: 280,
    image_url: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      'Almonds',
      'Peanuts',
      'Walnuts',
      'Dates',
      'Honey',
      'Flax Seeds',
      'Chia Seeds',
      'Oats',
    ],
    is_available: true,
    is_featured: true,
  },
  {
    id: 'prod-004',
    name: 'Chickpea Power Salad',
    slug: 'chickpea-power-salad',
    short_description: 'Boiled Chickpeas, Cucumber, Tomato, Onion, Green Chilli, Eggs, Cilantro, Sour Yogurt, Chutney, Chaat Masala, Salt, Pepper, Chilli Flakes.',
    full_description: 'A vibrant, savory, high-protein powerhouse salad bowl. Perfectly tender organic chickpeas tossed with diced Persian cucumbers, ripe red tomatoes, pungent purple onions, chopped green chillies, farm-fresh boiled eggs, fresh cilantro, seasoned with chaat masala, pepper, and chili flakes, completed with probiotic sour yogurt and house tamarind-mint chutney.',
    price: 320,
    image_url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1000&auto=format&fit=crop',
    ingredients: [
      'Boiled Chickpeas',
      'Cucumber',
      'Tomato',
      'Onion',
      'Green Chilli',
      'Eggs',
      'Cilantro',
      'Sour Yogurt',
      'Chutney',
      'Chaat Masala',
      'Salt',
      'Pepper',
      'Chilli Flakes',
    ],
    is_available: true,
    is_featured: true,
  },
];

export const INITIAL_SETTINGS: StoreSettings = {
  brand_info: {
    name: 'FITBOWL – UTTARA',
    tagline: 'EAT CLEAN. STAY FIT.',
    phone: '+880 1711-234567',
    whatsapp: '+8801711234567',
    email: 'orders@fitbowl-uttara.com',
    address: 'Sector 11, Uttara, Dhaka 1230, Bangladesh',
    instagram: 'https://instagram.com/fitbowl.uttara',
    facebook: 'https://facebook.com/fitbowl.uttara',
    opening_hours: '8:00 AM – 10:00 PM Daily',
  },
  delivery_rules: {
    default_fee: 60,
    free_delivery_above: 1000,
    min_order_amount: 250,
    service_area: 'Uttara, Dhaka',
  },
};

export const INITIAL_DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'area-1', name: 'Uttara Sector 1 – 7', delivery_fee: 50, estimated_delivery_minutes: 30, is_active: true },
  { id: 'area-2', name: 'Uttara Sector 8 – 14', delivery_fee: 60, estimated_delivery_minutes: 35, is_active: true },
  { id: 'area-3', name: 'Uttara Sector 15 – 18', delivery_fee: 70, estimated_delivery_minutes: 45, is_active: true },
  { id: 'area-4', name: 'Uttara DOHS', delivery_fee: 70, estimated_delivery_minutes: 40, is_active: true },
  { id: 'area-5', name: 'Airport / Jasimuddin Road', delivery_fee: 60, estimated_delivery_minutes: 35, is_active: true },
];

// In-memory / localStorage storage helpers for instant dynamic behavior
const STORAGE_KEYS = {
  PRODUCTS: 'fitbowl_products_v1',
  ORDERS: 'fitbowl_orders_v1',
  SETTINGS: 'fitbowl_settings_v1',
  REVIEWS: 'fitbowl_reviews_v1',
  CUSTOMERS: 'fitbowl_customers_v1',
};

// Safe storage access
function getStored<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStored<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

// ----------------------------------------------------------------------------
// API SERVICE METHODS
// ----------------------------------------------------------------------------

export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*, product_addons(*)')
        .order('created_at', { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((p) => ({
          ...p,
          add_ons: p.product_addons || [],
        }));
      }
    } catch (e) {
      console.warn('Supabase fetch products failed, falling back to local store', e);
    }
  }
  return getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function updateProduct(product: Product): Promise<Product> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase
        .from('products')
        .update({
          name: product.name,
          price: product.price,
          short_description: product.short_description,
          full_description: product.full_description,
          ingredients: product.ingredients,
          image_url: product.image_url,
          is_available: product.is_available,
          updated_at: new Date().toISOString(),
        })
        .eq('id', product.id);
      if (error) console.error('Supabase update product error:', error);
    } catch (e) {
      console.warn('Supabase product update error:', e);
    }
  }

  const products = await getProducts();
  const index = products.findIndex((p) => p.id === product.id);
  if (index !== -1) {
    products[index] = product;
  } else {
    products.push(product);
  }
  setStored(STORAGE_KEYS.PRODUCTS, products);
  return product;
}

export async function getOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data.map((o) => ({
          ...o,
          items: o.order_items || [],
        }));
      }
    } catch (e) {
      console.warn('Supabase fetch orders failed:', e);
    }
  }
  return getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
}

export async function createOrder(orderData: Omit<Order, 'id' | 'order_number' | 'created_at'>): Promise<Order> {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `FB-${randomNum}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    ...orderData,
    id: `ord-${Date.now()}-${randomNum}`,
    order_number: orderNumber,
    created_at: now,
    updated_at: now,
  };

  // 1. Supabase persistence
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: orderRow, error: orderErr } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          customer_name: newOrder.customer_name,
          customer_phone: newOrder.customer_phone,
          delivery_address: newOrder.delivery_address,
          delivery_area: newOrder.delivery_area,
          notes: newOrder.notes || '',
          subtotal: newOrder.subtotal,
          delivery_fee: newOrder.delivery_fee,
          total_amount: newOrder.total_amount,
          payment_method: newOrder.payment_method,
          payment_status: newOrder.payment_status,
          status: newOrder.status,
        })
        .select()
        .single();

      if (!orderErr && orderRow && newOrder.items) {
        newOrder.id = orderRow.id;
        const itemsToInsert = newOrder.items.map((item) => ({
          order_id: orderRow.id,
          product_id: item.product_id,
          product_name: item.product_name,
          unit_price: item.unit_price,
          quantity: item.quantity,
          add_ons: item.add_ons,
          total_price: item.total_price,
        }));
        await supabase.from('order_items').insert(itemsToInsert);
      }
    } catch (e) {
      console.warn('Supabase create order failed:', e);
    }
  }

  // 2. Local storage persistence (guaranteed instant reflection in Admin dashboard)
  const existingOrders = getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
  setStored(STORAGE_KEYS.ORDERS, [newOrder, ...existingOrders]);

  // 3. Update or add Customer profile
  const customers = getStored<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
  const custIndex = customers.findIndex((c) => c.phone === newOrder.customer_phone);
  if (custIndex !== -1) {
    customers[custIndex].total_orders += 1;
    customers[custIndex].last_order_at = now;
    customers[custIndex].delivery_address = newOrder.delivery_address;
    customers[custIndex].name = newOrder.customer_name;
  } else {
    customers.push({
      id: `cust-${Date.now()}`,
      name: newOrder.customer_name,
      phone: newOrder.customer_phone,
      delivery_address: newOrder.delivery_address,
      total_orders: 1,
      created_at: now,
      last_order_at: now,
    });
  }
  setStored(STORAGE_KEYS.CUSTOMERS, customers);

  return newOrder;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', orderId);
    } catch (e) {
      console.warn('Supabase update order status error:', e);
    }
  }

  const orders = getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
  const updated = orders.map((o) => (o.id === orderId ? { ...o, status, updated_at: new Date().toISOString() } : o));
  setStored(STORAGE_KEYS.ORDERS, updated);
  return true;
}

export async function getCustomers(): Promise<Customer[]> {
  return getStored<Customer[]>(STORAGE_KEYS.CUSTOMERS, [
    {
      id: 'cust-demo-1',
      name: 'Tanvir Ahmed',
      phone: '01712345678',
      delivery_address: 'House 24, Road 12, Sector 4, Uttara',
      total_orders: 4,
      created_at: '2026-11-10T10:00:00Z',
      last_order_at: '2026-11-24T12:30:00Z',
    },
    {
      id: 'cust-demo-2',
      name: 'Nusrat Jahan',
      phone: '01898765432',
      delivery_address: 'Apartment 5B, Lakeview Tower, Sector 11, Uttara',
      total_orders: 2,
      created_at: '2026-11-15T14:15:00Z',
      last_order_at: '2026-11-23T09:45:00Z',
    },
  ]);
}

export async function getReviews(): Promise<Review[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase
        .from('reviews')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (data && data.length > 0) return data;
    } catch (e) {
      console.warn('Supabase reviews error:', e);
    }
  }
  return getStored<Review[]>(STORAGE_KEYS.REVIEWS, []);
}

export async function getAllReviewsForAdmin(): Promise<Review[]> {
  return getStored<Review[]>(STORAGE_KEYS.REVIEWS, [
    {
      id: 'rev-1',
      author_name: 'Dr. Sarah Karim',
      rating: 5,
      comment: 'The Chia Seed Fruit Bowl is phenomenal! Incredibly fresh, not overly sweetened, and packed with high-quality pomegranate and nuts. My everyday morning ritual in Uttara.',
      location: 'Sector 7, Uttara',
      is_approved: true,
      created_at: '2026-11-20T08:30:00Z',
    },
    {
      id: 'rev-2',
      author_name: 'Mahir Faysal',
      rating: 5,
      comment: 'Best Chickpea Power Salad in Dhaka! The tangy sour yogurt and house chutney dressing gives it the perfect gourmet kick. Plus lightning-fast delivery to Sector 13.',
      location: 'Sector 13, Uttara',
      is_approved: true,
      created_at: '2026-11-22T13:45:00Z',
    },
    {
      id: 'rev-3',
      author_name: 'Zara Rahman',
      rating: 5,
      comment: 'The Protein Energy Balls with almond and dates are a lifesaver post-workout. Clean ingredients with zero refined sugars. So glad FITBOWL is here!',
      location: 'Uttara DOHS',
      is_approved: true,
      created_at: '2026-11-24T18:10:00Z',
    },
  ]);
}

export async function toggleReviewApproval(reviewId: string, approved: boolean): Promise<boolean> {
  const reviews = await getAllReviewsForAdmin();
  const updated = reviews.map((r) => (r.id === reviewId ? { ...r, is_approved: approved } : r));
  setStored(STORAGE_KEYS.REVIEWS, updated);
  return true;
}

export async function getStoreSettings(): Promise<StoreSettings> {
  return getStored<StoreSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
}

export async function updateStoreSettings(settings: StoreSettings): Promise<StoreSettings> {
  setStored(STORAGE_KEYS.SETTINGS, settings);
  return settings;
}

export async function getDeliveryAreas(): Promise<DeliveryArea[]> {
  return INITIAL_DELIVERY_AREAS;
}
