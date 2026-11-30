import fs from 'fs';
import path from 'path';
import { get, put } from '@vercel/blob';
import { createClient } from '@supabase/supabase-js';
import {
  Product,
  Order,
  Customer,
  Review,
  StoreSettings,
  OrderStatus,
} from '@/types/database';
import {
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  INITIAL_CUSTOMERS,
  INITIAL_REVIEWS,
  normalizeProductNames,
  normalizeSettings,
} from '@/lib/constants/seed';

interface FitbowlDatabase {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  reviews: Review[];
  settings: StoreSettings;
}

const DEFAULT_DB: FitbowlDatabase = {
  products: INITIAL_PRODUCTS,
  orders: [],
  customers: INITIAL_CUSTOMERS,
  reviews: INITIAL_REVIEWS,
  settings: INITIAL_SETTINGS,
};

const BLOB_PATH = 'fitbowl-store/db-v1.json';
const LOCAL_DB_FILE = path.join('/tmp', 'fitbowl-db-v1.json');

const globalForStore = globalThis as unknown as {
  __fitbowlDb?: FitbowlDatabase;
};

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (url && key && !url.includes('your-project')) {
    return createClient(url, key);
  }
  return null;
}

function cloneDefault(): FitbowlDatabase {
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}

async function readDb(): Promise<FitbowlDatabase> {
  // 1. Try Vercel Blob if provisioned
  if (isBlobConfigured()) {
    try {
      const res = await get(BLOB_PATH, { access: 'public', useCache: false });
      if (res && res.statusCode === 200 && res.stream) {
        const text = await new Response(res.stream).text();
        const parsed = JSON.parse(text) as Partial<FitbowlDatabase>;
        return {
          products: parsed.products?.length ? normalizeProductNames(parsed.products) : cloneDefault().products,
          orders: Array.isArray(parsed.orders) ? parsed.orders : [],
          customers: Array.isArray(parsed.customers) ? parsed.customers : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          settings: normalizeSettings(parsed.settings),
        };
      }
    } catch (err: any) {
      // If blob does not exist yet (404 / BlobNotFoundError), fall through cleanly
      if (err?.name !== 'BlobNotFoundError') {
        console.warn('Vercel Blob read fallback:', err?.message || err);
      }
    }
  }

  // 2. Fallback to /tmp file on local server or warm lambda
  try {
    if (fs.existsSync(LOCAL_DB_FILE)) {
      const text = fs.readFileSync(LOCAL_DB_FILE, 'utf-8');
      const parsed = JSON.parse(text) as Partial<FitbowlDatabase>;
      const merged: FitbowlDatabase = {
        products: parsed.products?.length ? normalizeProductNames(parsed.products) : cloneDefault().products,
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        customers: Array.isArray(parsed.customers) ? parsed.customers : [],
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
        settings: normalizeSettings(parsed.settings),
      };
      globalForStore.__fitbowlDb = merged;
      return merged;
    }
  } catch (e) {
    console.warn('Local /tmp read error:', e);
  }

  if (!globalForStore.__fitbowlDb) {
    globalForStore.__fitbowlDb = cloneDefault();
  }
  return globalForStore.__fitbowlDb;
}

async function writeDb(db: FitbowlDatabase): Promise<void> {
  globalForStore.__fitbowlDb = db;

  // Write local /tmp cache
  try {
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(db), 'utf-8');
  } catch (e) {
    console.warn('Local /tmp write warning:', e);
  }

  // Write to Vercel Blob if configured
  if (isBlobConfigured()) {
    try {
      await put(BLOB_PATH, JSON.stringify(db), {
        access: 'public',
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: 'application/json',
        cacheControlMaxAge: 0,
      });
    } catch (err) {
      console.error('Vercel Blob write error:', err);
    }
  }
}

// ============================================================================
// STORE OPERATIONS
// ============================================================================

export async function serverGetProducts(): Promise<Product[]> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      const { data, error } = await sb
        .from('products')
        .select('*, product_addons(*)')
        .order('created_at', { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((p: any) => ({ ...p, add_ons: p.product_addons || [] }));
      }
    } catch (e) {
      console.warn('Supabase products fallback:', e);
    }
  }
  const db = await readDb();
  return db.products;
}

export async function serverUpdateProduct(product: Product): Promise<Product> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      await sb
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
    } catch (e) {
      console.warn('Supabase update product fallback:', e);
    }
  }

  const db = await readDb();
  const idx = db.products.findIndex((p) => p.id === product.id);
  if (idx !== -1) {
    db.products[idx] = product;
  } else {
    db.products.push(product);
  }
  await writeDb(db);
  return product;
}

export async function serverCreateProduct(
  input: Omit<Product, 'id' | 'created_at'> & { id?: string }
): Promise<Product> {
  const db = await readDb();
  const baseSlug = (input.slug || input.name || 'item')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  let uniqueSlug = baseSlug || `item-${Date.now()}`;
  if (db.products.some((p) => p.slug === uniqueSlug)) {
    uniqueSlug = `${uniqueSlug}-${Date.now().toString().slice(-4)}`;
  }

  const created: Product = {
    ...input,
    id: input.id || `prod-${Date.now()}`,
    slug: uniqueSlug,
    created_at: new Date().toISOString(),
  };

  db.products = [...db.products, created];
  await writeDb(db);
  return created;
}

export async function serverDeleteProduct(productId: string): Promise<boolean> {
  const db = await readDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== productId);
  if (db.products.length === before) return false;
  await writeDb(db);
  return true;
}

export async function serverGetOrders(): Promise<Order[]> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      const { data, error } = await sb
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data.map((o: any) => ({ ...o, items: o.order_items || [] }));
      }
    } catch (e) {
      console.warn('Supabase orders fallback:', e);
    }
  }
  const db = await readDb();
  return db.orders;
}

export async function serverCreateOrder(
  orderData: Omit<Order, 'id' | 'order_number' | 'created_at'>
): Promise<Order> {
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

  // 1. Supabase write if configured
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      const { data: orderRow, error: orderErr } = await sb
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
        await sb.from('order_items').insert(itemsToInsert);
      }
    } catch (e) {
      console.warn('Supabase create order fallback:', e);
    }
  }

  // 2. Blob / Local Server Store write
  const db = await readDb();
  db.orders = [newOrder, ...db.orders];

  const custIndex = db.customers.findIndex((c) => c.phone === newOrder.customer_phone);
  if (custIndex !== -1) {
    db.customers[custIndex].total_orders += 1;
    db.customers[custIndex].last_order_at = now;
    db.customers[custIndex].delivery_address = newOrder.delivery_address;
    db.customers[custIndex].name = newOrder.customer_name;
  } else {
    db.customers = [
      {
        id: `cust-${Date.now()}`,
        name: newOrder.customer_name,
        phone: newOrder.customer_phone,
        delivery_address: newOrder.delivery_address,
        total_orders: 1,
        created_at: now,
        last_order_at: now,
      },
      ...db.customers,
    ];
  }

  await writeDb(db);
  return newOrder;
}

export async function serverUpdateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<Order | null> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      await sb
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', orderId);
    } catch (e) {
      console.warn('Supabase update status fallback:', e);
    }
  }

  const db = await readDb();
  let updatedOrder: Order | null = null;
  db.orders = db.orders.map((o) => {
    if (o.id === orderId) {
      updatedOrder = { ...o, status, updated_at: new Date().toISOString() };
      return updatedOrder;
    }
    return o;
  });
  await writeDb(db);
  return updatedOrder;
}

export async function serverDeleteOrder(orderId: string): Promise<boolean> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      await sb.from('order_items').delete().eq('order_id', orderId);
      await sb.from('orders').delete().eq('id', orderId);
    } catch (e) {
      console.warn('Supabase delete order fallback:', e);
    }
  }

  const db = await readDb();
  const before = db.orders.length;
  db.orders = db.orders.filter((o) => o.id !== orderId && o.order_number !== orderId);
  if (db.orders.length === before) {
    return false;
  }
  await writeDb(db);
  return true;
}

export async function serverGetCustomers(): Promise<Customer[]> {
  const db = await readDb();
  return db.customers;
}

export async function serverGetReviews(onlyApproved = true): Promise<Review[]> {
  const db = await readDb();
  return onlyApproved ? db.reviews.filter((r) => r.is_approved) : db.reviews;
}

export async function serverCreateReview(
  review: Omit<Review, 'id' | 'created_at' | 'is_approved'> & { is_approved?: boolean }
): Promise<Review> {
  const db = await readDb();
  const newReview: Review = {
    author_name: review.author_name,
    location: review.location,
    rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
    comment: review.comment,
    id: `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    is_approved: review.is_approved ?? true,
    created_at: new Date().toISOString(),
  };
  db.reviews = [newReview, ...db.reviews];
  await writeDb(db);
  return newReview;
}

export async function serverCreateReviewsBatch(
  items: Array<Omit<Review, 'id' | 'created_at' | 'is_approved'> & { id?: string; created_at?: string; is_approved?: boolean }>
): Promise<Review[]> {
  const db = await readDb();
  const existingKeys = new Set(db.reviews.map((r) => `${r.author_name.toLowerCase()}::${r.comment.toLowerCase()}`));
  const additions: Review[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const key = `${item.author_name.trim().toLowerCase()}::${item.comment.trim().toLowerCase()}`;
    if (!existingKeys.has(key)) {
      existingKeys.add(key);
      additions.push({
        id: item.id || `rev-${Date.now()}-${i}-${Math.floor(100 + Math.random() * 900)}`,
        author_name: item.author_name.trim(),
        location: (item.location || 'Uttara, Dhaka').trim(),
        rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
        comment: item.comment.trim(),
        is_approved: item.is_approved ?? true,
        created_at: item.created_at || new Date(Date.now() - i * 86400000).toISOString(),
      });
    }
  }
  if (additions.length > 0) {
    db.reviews = [...additions, ...db.reviews];
    await writeDb(db);
  }
  return db.reviews;
}

export async function serverToggleReview(reviewId: string, isApproved: boolean): Promise<boolean> {
  const db = await readDb();
  db.reviews = db.reviews.map((r) =>
    r.id === reviewId ? { ...r, is_approved: isApproved } : r
  );
  await writeDb(db);
  return true;
}

export async function serverDeleteReview(reviewId: string): Promise<boolean> {
  const db = await readDb();
  const before = db.reviews.length;
  db.reviews = db.reviews.filter((r) => r.id !== reviewId);
  if (db.reviews.length === before) return false;
  await writeDb(db);
  return true;
}

export async function serverGetSettings(): Promise<StoreSettings> {
  const db = await readDb();
  return db.settings;
}

export async function serverUpdateSettings(settings: StoreSettings): Promise<StoreSettings> {
  const db = await readDb();
  const normalized = normalizeSettings(settings);
  db.settings = normalized;
  await writeDb(db);
  return normalized;
}
