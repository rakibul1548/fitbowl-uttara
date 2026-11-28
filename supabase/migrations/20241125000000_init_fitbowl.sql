-- ============================================================================
-- FITBOWL – UTTARA | Supabase PostgreSQL Database Schema & Initial Migration
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES (Store Admins and Staff)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'staff')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. PRODUCTS
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    image_url TEXT NOT NULL,
    ingredients TEXT[] NOT NULL DEFAULT '{}',
    is_available BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. PRODUCT ADD-ONS
CREATE TABLE IF NOT EXISTS product_addons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
    is_available BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    email TEXT,
    delivery_address TEXT NOT NULL,
    total_orders INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. ORDERS
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    delivery_area TEXT NOT NULL DEFAULT 'Uttara',
    notes TEXT,
    subtotal NUMERIC(10, 2) NOT NULL,
    delivery_fee NUMERIC(10, 2) NOT NULL DEFAULT 60.00,
    total_amount NUMERIC(10, 2) NOT NULL,
    payment_method TEXT NOT NULL DEFAULT 'Cash on Delivery',
    payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Paid', 'Refunded')),
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    add_ons JSONB DEFAULT '[]'::jsonb,
    total_price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_name TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    location TEXT DEFAULT 'Uttara, Dhaka',
    is_approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. STORE SETTINGS
CREATE TABLE IF NOT EXISTS store_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. DELIVERY AREAS
CREATE TABLE IF NOT EXISTS delivery_areas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    delivery_fee NUMERIC(10, 2) NOT NULL DEFAULT 60.00,
    estimated_delivery_minutes INT NOT NULL DEFAULT 35,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_available ON products(is_available);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_reviews_approved ON reviews(is_approved);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_addons ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_areas ENABLE ROW LEVEL SECURITY;

-- Categories: Public read, admin write
CREATE POLICY "Public categories read" ON categories FOR SELECT USING (true);
CREATE POLICY "Admin categories insert" ON categories FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin categories update" ON categories FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admin categories delete" ON categories FOR DELETE USING (auth.role() = 'authenticated');

-- Products: Public can read available products, admin full access
CREATE POLICY "Public products read" ON products FOR SELECT USING (is_available = true OR auth.role() = 'authenticated');
CREATE POLICY "Admin products insert" ON products FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin products update" ON products FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admin products delete" ON products FOR DELETE USING (auth.role() = 'authenticated');

-- Product Addons: Public read, admin write
CREATE POLICY "Public addons read" ON product_addons FOR SELECT USING (is_available = true OR auth.role() = 'authenticated');
CREATE POLICY "Admin addons write" ON product_addons FOR ALL USING (auth.role() = 'authenticated');

-- Delivery Areas: Public read, admin write
CREATE POLICY "Public delivery areas read" ON delivery_areas FOR SELECT USING (is_active = true OR auth.role() = 'authenticated');
CREATE POLICY "Admin delivery areas write" ON delivery_areas FOR ALL USING (auth.role() = 'authenticated');

-- Store Settings: Public read, admin write
CREATE POLICY "Public settings read" ON store_settings FOR SELECT USING (true);
CREATE POLICY "Admin settings write" ON store_settings FOR ALL USING (auth.role() = 'authenticated');

-- Reviews: Public can read approved, submit new reviews for approval, admin full access
CREATE POLICY "Public approved reviews read" ON reviews FOR SELECT USING (is_approved = true OR auth.role() = 'authenticated');
CREATE POLICY "Public submit reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage reviews" ON reviews FOR ALL USING (auth.role() = 'authenticated');

-- Orders: Public can create order, admin can view and update
CREATE POLICY "Public create order" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage orders" ON orders FOR ALL USING (auth.role() = 'authenticated');

-- Order Items: Public can create items with order, admin full access
CREATE POLICY "Public create order items" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage order items" ON order_items FOR ALL USING (auth.role() = 'authenticated');

-- Profiles: Admin access
CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admin profiles full" ON profiles FOR ALL USING (auth.role() = 'authenticated');

-- Customers: Public create on checkout, admin manage
CREATE POLICY "Public create customer" ON customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage customers" ON customers FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================================
-- SEED DATA (Exact FITBOWL Products & Settings)
-- ============================================================================

-- Insert Categories
INSERT INTO categories (id, name, slug, description, sort_order) VALUES
('11111111-1111-1111-1111-111111111111', 'Wholesome Bowls', 'bowls', 'Fresh breakfast & power bowls packed with wholesome nutrition', 1),
('22222222-2222-2222-2222-222222222222', 'Healthy Snacks', 'snacks', 'Handmade natural protein bites and clean energy boosters', 2),
('33333333-3333-3333-3333-333333333333', 'Power Salads', 'salads', 'High-protein, fiber-rich garden salads made fresh daily', 3)
ON CONFLICT (slug) DO NOTHING;

-- Insert the EXACT 4 FITBOWL Products
INSERT INTO products (id, category_id, name, slug, short_description, full_description, price, image_url, ingredients, is_available, is_featured) VALUES
(
    'a1b2c3d4-0001-4000-8000-000000000001',
    '11111111-1111-1111-1111-111111111111',
    'Chia Seed Fruit Bowl',
    'chia-seed-fruit-bowl',
    'Soaked Chia Seeds, Milk, Dates, Nuts, Apple, Banana, Pomegranate.',
    'A delightfully refreshing, antioxidant-rich bowl crafted with creamy soaked chia seeds steeped in chilled milk, garnished generously with premium sweet dates, roasted nuts, fresh crisp apples, ripe bananas, and vibrant ruby pomegranate pearls.',
    380.00,
    '/images/food/chia-seed-bowl.jpg',
    ARRAY['Soaked Chia Seeds', 'Milk', 'Dates', 'Nuts', 'Apple', 'Banana', 'Pomegranate'],
    true,
    true
),
(
    'a1b2c3d4-0002-4000-8000-000000000002',
    '11111111-1111-1111-1111-111111111111',
    'Dates Power Muesli Bowl',
    'dates-power-muesli-bowl',
    'Rolled Oats, Milk, Dates, Nuts, Apple, Banana, Dried Fruits.',
    'Our powerhouse breakfast bowl combining slow-cooked rolled oats, creamy milk, naturally sweet dates, artisanal toasted nuts, crunchy diced apples, sliced bananas, and a medley of gourmet dried fruits for steady, sustained energy.',
    350.00,
    '/images/food/dates-muesli-bowl.jpg',
    ARRAY['Rolled Oats', 'Milk', 'Dates', 'Nuts', 'Apple', 'Banana', 'Dried Fruits'],
    true,
    true
),
(
    'a1b2c3d4-0003-4000-8000-000000000003',
    '22222222-2222-2222-2222-222222222222',
    'Fit Energy Ball',
    'fit-energy-ball',
    'Almonds, Peanuts, Walnuts, Dates, Honey, Flax Seeds, Chia Seeds, Oats.',
    'Bite-sized nutrient-dense truffles hand-rolled with crushed almonds, golden peanuts, hearty walnuts, sweet dates, raw wildflower honey, nutrient-rich flax seeds, chia seeds, and whole rolled oats. No refined sugar, 100% natural fuel.',
    280.00,
    '/images/food/protein-balls.jpg',
    ARRAY['Almonds', 'Peanuts', 'Walnuts', 'Dates', 'Honey', 'Flax Seeds', 'Chia Seeds', 'Oats'],
    true,
    true
),
(
    'a1b2c3d4-0004-4000-8000-000000000004',
    '33333333-3333-3333-3333-333333333333',
    'Chickpea Protein Bowl',
    'chickpea-protein-bowl',
    'Boiled Chickpeas, Cucumber, Tomato, Onion, Green Chilli, Eggs, Cilantro, Sour Yogurt, Chutney, Chaat Masala, Salt, Pepper, Chilli Flakes.',
    'A zesty, high-protein culinary creation available in Mini and Normal sizes, made with organic boiled chickpeas, crunchy cucumbers, vine-ripened tomatoes, red onions, diced boiled eggs, fragrant cilantro, and dressed in artisanal sour yogurt, signature house chutney, chaat masala, and a pinch of chili flakes.',
    90.00,
    '/images/food/chickpea-salad.jpg',
    ARRAY['Boiled Chickpeas', 'Cucumber', 'Tomato', 'Onion', 'Green Chilli', 'Eggs', 'Cilantro', 'Sour Yogurt', 'Chutney', 'Chaat Masala', 'Salt', 'Pepper', 'Chilli Flakes'],
    true,
    true
)
ON CONFLICT (slug) DO UPDATE SET
    price = EXCLUDED.price,
    ingredients = EXCLUDED.ingredients,
    short_description = EXCLUDED.short_description;

-- Insert Optional Add-ons
INSERT INTO product_addons (product_id, name, price, is_available) VALUES
('a1b2c3d4-0001-4000-8000-000000000001', 'Peanut Butter', 50.00, true),
('a1b2c3d4-0002-4000-8000-000000000002', 'Peanut Butter', 50.00, true),
('a1b2c3d4-0004-4000-8000-000000000004', 'Chicken', 30.00, true)
ON CONFLICT DO NOTHING;

-- Insert Uttara Delivery Areas
INSERT INTO delivery_areas (name, delivery_fee, estimated_delivery_minutes, is_active) VALUES
('Uttara Sector 1 - 7', 50.00, 30, true),
('Uttara Sector 8 - 14', 60.00, 35, true),
('Uttara Sector 15 - 18', 70.00, 45, true),
('Uttara DOHS', 70.00, 40, true),
('Airport / Jasimuddin', 60.00, 35, true)
ON CONFLICT DO NOTHING;

-- Insert Default Store Settings
INSERT INTO store_settings (key, value, description) VALUES
('brand_info', '{
    "name": "FITBOWL – UTTARA",
    "tagline": "EAT CLEAN. STAY FIT.",
    "phone": "+880 1700-000000",
    "whatsapp": "+8801700000000",
    "email": "orders@fitbowl-uttara.com",
    "address": "Sector 11, Uttara, Dhaka 1230, Bangladesh",
    "instagram": "https://instagram.com/fitbowl.uttara",
    "facebook": "https://facebook.com/fitbowl.uttara",
    "opening_hours": "8:00 AM - 10:00 PM Daily"
}'::jsonb, 'General brand contact and hours'),
('delivery_rules', '{
    "default_fee": 60,
    "free_delivery_above": 1000,
    "min_order_amount": 250,
    "service_area": "Uttara, Dhaka"
}'::jsonb, 'Delivery charges and minimum thresholds')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
