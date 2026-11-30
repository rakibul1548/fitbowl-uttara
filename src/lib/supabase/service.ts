import { Product, Order, Customer, Review, DeliveryArea, StoreSettings, OrderStatus } from '@/types/database';
import {
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  INITIAL_DELIVERY_AREAS,
  normalizeProductNames,
  normalizeSettings,
} from '@/lib/constants/seed';

export { INITIAL_PRODUCTS, INITIAL_SETTINGS, INITIAL_DELIVERY_AREAS };

const STORAGE_KEYS = {
  PRODUCTS: 'fitbowl_products_v1',
  ORDERS: 'fitbowl_orders_v1',
  SETTINGS: 'fitbowl_settings_v1',
  REVIEWS: 'fitbowl_reviews_v1',
  CUSTOMERS: 'fitbowl_customers_v1',
};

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

export function saveOrderToLocalCache(order: Order): void {
  const existing = getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
  const filtered = existing.filter((o) => o.id !== order.id && o.order_number !== order.order_number);
  setStored(STORAGE_KEYS.ORDERS, [order, ...filtered]);
}

// ----------------------------------------------------------------------------
// API SERVICE METHODS (Server-backed via /api/* + localStorage fallback)
// ----------------------------------------------------------------------------

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('/api/products', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        const normalized = normalizeProductNames(data.products);
        setStored(STORAGE_KEYS.PRODUCTS, normalized);
        return normalized;
      }
    }
  } catch (e) {
    console.warn('API fetch products failed, falling back to local cache:', e);
  }
  return normalizeProductNames(getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  const aliasMap: Record<string, string> = {
    'protein-energy-balls': 'fit-energy-ball',
    'chickpea-power-salad': 'chickpea-protein-bowl',
  };
  const targetSlug = aliasMap[slug] || slug;
  return products.find((p) => p.slug === targetSlug) || null;
}

export async function updateProduct(product: Product): Promise<Product> {
  try {
    const res = await fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.product) {
        const products = getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
        const index = products.findIndex((p) => p.id === product.id);
        if (index !== -1) products[index] = data.product;
        else products.push(data.product);
        setStored(STORAGE_KEYS.PRODUCTS, products);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('fitbowl-products-updated', { detail: products }));
        }
        return data.product;
      }
    }
  } catch (e) {
    console.warn('API update product failed:', e);
  }

  const products = getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  const index = products.findIndex((p) => p.id === product.id);
  if (index !== -1) products[index] = product;
  else products.push(product);
  setStored(STORAGE_KEYS.PRODUCTS, products);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('fitbowl-products-updated', { detail: products }));
  }
  return product;
}

export async function createProduct(
  product: Omit<Product, 'id' | 'created_at'>
): Promise<Product | null> {
  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.product) {
        const products = getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
        const next = [...products, data.product];
        setStored(STORAGE_KEYS.PRODUCTS, next);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('fitbowl-products-updated', { detail: next }));
        }
        return data.product;
      }
    }
  } catch (e) {
    console.warn('API create product failed:', e);
  }
  return null;
}

export async function deleteProduct(productId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/products?id=${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      const products = getStored<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      const next = products.filter((p) => p.id !== productId);
      setStored(STORAGE_KEYS.PRODUCTS, next);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('fitbowl-products-updated', { detail: next }));
      }
      return true;
    }
  } catch (e) {
    console.warn('API delete product failed:', e);
  }
  return false;
}

export async function getOrders(): Promise<Order[]> {
  try {
    const res = await fetch('/api/orders', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.orders)) {
        const sorted = [...data.orders].sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setStored(STORAGE_KEYS.ORDERS, sorted);
        return sorted;
      }
    }
  } catch (e) {
    console.warn('API fetch orders failed:', e);
  }

  return getStored<Order[]>(STORAGE_KEYS.ORDERS, []).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
  const orders = getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
  const optimistic = orders.map((o) =>
    o.id === orderId ? { ...o, status, updated_at: new Date().toISOString() } : o
  );
  setStored(STORAGE_KEYS.ORDERS, optimistic);

  try {
    const res = await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, status }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.order) {
        const synced = getStored<Order[]>(STORAGE_KEYS.ORDERS, []).map((o) =>
          o.id === orderId ? data.order : o
        );
        setStored(STORAGE_KEYS.ORDERS, synced);
        return true;
      }
    }
    return res.ok;
  } catch (e) {
    console.warn('API update order status error:', e);
    return false;
  }
}

export async function deleteOrder(orderId: string): Promise<boolean> {
  let ok = false;
  try {
    const res = await fetch(`/api/orders?id=${encodeURIComponent(orderId)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      ok = true;
    }
  } catch (e) {
    console.warn('API delete order error:', e);
  }

  const orders = getStored<Order[]>(STORAGE_KEYS.ORDERS, []);
  const filtered = orders.filter((o) => o.id !== orderId && o.order_number !== orderId);
  setStored(STORAGE_KEYS.ORDERS, filtered);
  return ok;
}

export async function getCustomers(): Promise<Customer[]> {
  try {
    const res = await fetch('/api/customers', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.customers)) {
        setStored(STORAGE_KEYS.CUSTOMERS, data.customers);
        return data.customers;
      }
    }
  } catch (e) {
    console.warn('API fetch customers failed:', e);
  }
  return getStored<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
}

export async function getReviews(): Promise<Review[]> {
  try {
    const res = await fetch('/api/reviews', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.reviews)) {
        return data.reviews;
      }
    }
  } catch (e) {
    console.warn('API fetch reviews failed:', e);
  }
  return getStored<Review[]>(STORAGE_KEYS.REVIEWS, []).filter((r) => r.is_approved);
}

export async function getAllReviewsForAdmin(): Promise<Review[]> {
  try {
    const res = await fetch('/api/reviews?all=true', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.reviews)) {
        setStored(STORAGE_KEYS.REVIEWS, data.reviews);
        return data.reviews;
      }
    }
  } catch (e) {
    console.warn('API fetch admin reviews failed:', e);
  }
  return getStored<Review[]>(STORAGE_KEYS.REVIEWS, []);
}

export async function createReview(input: {
  author_name: string;
  location: string;
  rating: number;
  comment: string;
}): Promise<Review | null> {
  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.review) {
        const existing = getStored<Review[]>(STORAGE_KEYS.REVIEWS, []);
        setStored(STORAGE_KEYS.REVIEWS, [data.review, ...existing]);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('fitbowl-reviews-updated', { detail: data.review }));
        }
        return data.review;
      }
    }
  } catch (e) {
    console.warn('API create review failed:', e);
  }
  return null;
}

export async function toggleReviewApproval(reviewId: string, approved: boolean): Promise<boolean> {
  try {
    await fetch('/api/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId, isApproved: approved }),
    });
  } catch (e) {
    console.warn('API toggle review failed:', e);
  }

  const reviews = getStored<Review[]>(STORAGE_KEYS.REVIEWS, []);
  const updated = reviews.map((r) => (r.id === reviewId ? { ...r, is_approved: approved } : r));
  setStored(STORAGE_KEYS.REVIEWS, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('fitbowl-reviews-updated'));
  }
  return true;
}

export async function deleteReview(reviewId: string): Promise<boolean> {
  let ok = false;
  try {
    const res = await fetch(`/api/reviews?id=${encodeURIComponent(reviewId)}`, {
      method: 'DELETE',
    });
    if (res.ok) ok = true;
  } catch (e) {
    console.warn('API delete review failed:', e);
  }

  const reviews = getStored<Review[]>(STORAGE_KEYS.REVIEWS, []);
  setStored(
    STORAGE_KEYS.REVIEWS,
    reviews.filter((r) => r.id !== reviewId)
  );
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('fitbowl-reviews-updated'));
  }
  return ok;
}

export async function getStoreSettings(): Promise<StoreSettings> {
  try {
    const res = await fetch('/api/settings', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.settings) {
        const normalized = normalizeSettings(data.settings);
        setStored(STORAGE_KEYS.SETTINGS, normalized);
        return normalized;
      }
    }
  } catch (e) {
    console.warn('API fetch settings failed:', e);
  }
  return normalizeSettings(getStored<StoreSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS));
}

export async function updateStoreSettings(settings: StoreSettings): Promise<StoreSettings> {
  const payload = normalizeSettings(settings);
  try {
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.settings) {
        const normalized = normalizeSettings(data.settings);
        setStored(STORAGE_KEYS.SETTINGS, normalized);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('fitbowl-settings-updated', { detail: normalized }));
        }
        return normalized;
      }
    }
  } catch (e) {
    console.warn('API update settings failed:', e);
  }
  setStored(STORAGE_KEYS.SETTINGS, payload);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('fitbowl-settings-updated', { detail: payload }));
  }
  return payload;
}

export async function getDeliveryAreas(): Promise<DeliveryArea[]> {
  return INITIAL_DELIVERY_AREAS;
}
