import { Product, StoreSettings, DeliveryArea, Review, Customer } from '@/types/database';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Chia Seed Fruit Bowl',
    slug: 'chia-seed-fruit-bowl',
    short_description: 'Soaked Chia Seeds, Milk, Dates, Nuts, Apple, Banana, Pomegranate.',
    full_description:
      'A deliciously creamy and nutrient-dense signature bowl crafted with slowly soaked organic chia seeds folded in chilled fresh milk, layered with soft sweet dates, roasted nuts, sliced crisp apples, ripe bananas, and bursting ruby pomegranate jewels.',
    price: 199,
    image_url: '/images/food/chia-seed-bowl.jpg',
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
    variants: [
      {
        id: 'var-chia-mini',
        name: 'Mini',
        price: 199,
      },
      {
        id: 'var-chia-normal',
        name: 'Normal',
        price: 249,
      },
    ],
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
    full_description:
      'Sustained energy in every spoonful. Wholesome rolled oats soaked in refreshing cold milk, blended with caramel-like dates, toasted almond and walnut pieces, juicy apple matchsticks, fresh banana coins, and premium sun-dried fruits.',
    price: 199,
    image_url: '/images/food/dates-muesli-bowl.jpg',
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
    variants: [
      {
        id: 'var-muesli-mini',
        name: 'Mini',
        price: 199,
      },
      {
        id: 'var-muesli-normal',
        name: 'Normal',
        price: 249,
      },
    ],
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
    name: 'Fit Energy Ball',
    slug: 'fit-energy-ball',
    short_description: 'Almonds, Peanuts, Walnuts, Dates, Honey, Flax Seeds, Chia Seeds, Oats.',
    full_description:
      'Handmade guilt-free protein power truffles. Made strictly with pure ground almonds, roasted peanuts, walnut hearts, Medjool dates, pure wildflower honey, golden flax seeds, whole chia seeds, and fine rolled oats. Box of 4 delicious bites.',
    price: 280,
    image_url: '/images/food/protein-balls.jpg',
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
    name: 'Chickpea Protein Bowl',
    slug: 'chickpea-protein-bowl',
    short_description:
      'Boiled Chickpeas, Cucumber, Tomato, Onion, Green Chilli, Eggs, Cilantro, Sour Yogurt, Chutney, Chaat Masala, Salt, Pepper, Chilli Flakes.',
    full_description:
      'A vibrant, savory, high-protein powerhouse bowl available in Mini and Normal portions. Perfectly tender organic chickpeas tossed with diced Persian cucumbers, ripe red tomatoes, red onions, chopped green chillies, farm-fresh boiled eggs, fresh cilantro, seasoned with chaat masala, pepper, and chili flakes, completed with probiotic sour yogurt and house tamarind-mint chutney.',
    price: 90,
    image_url: '/images/food/chickpea-salad.jpg',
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
    variants: [
      {
        id: 'var-chickpea-mini',
        name: 'Mini',
        price: 90,
      },
      {
        id: 'var-chickpea-normal',
        name: 'Normal',
        price: 120,
      },
    ],
    add_ons: [
      {
        id: 'addon-chicken-01',
        name: 'Chicken',
        price: 30,
        is_available: true,
      },
    ],
  },
];

export function normalizeProductNames(products: Product[]): Product[] {
  const chickpeaDefaults = INITIAL_PRODUCTS.find((item) => item.id === 'prod-004');
  return products.map((p) => {
    if (p.slug === 'protein-energy-balls' || p.name === 'Protein Energy Balls') {
      return { ...p, name: 'Fit Energy Ball', slug: 'fit-energy-ball' };
    }
    if (p.slug === 'chickpea-power-salad' || p.name === 'Chickpea Power Salad') {
      return {
        ...p,
        name: 'Chickpea Protein Bowl',
        slug: 'chickpea-protein-bowl',
        price: p.price === 320 ? 90 : p.price,
        variants: p.variants !== undefined ? p.variants : chickpeaDefaults?.variants,
        add_ons: p.add_ons !== undefined ? p.add_ons : chickpeaDefaults?.add_ons,
      };
    }
    if (p.id === 'prod-004' && p.variants === undefined) {
      return {
        ...p,
        variants: chickpeaDefaults?.variants,
        add_ons: p.add_ons !== undefined ? p.add_ons : chickpeaDefaults?.add_ons,
      };
    }
    return p;
  });
}

export const INITIAL_SETTINGS: StoreSettings = {
  brand_info: {
    name: 'FITBOWL – UTTARA',
    tagline: 'EAT CLEAN. STAY FIT.',
    phone: '+880 1711-234567',
    whatsapp: '+8801711234567',
    email: 'orders@fitbowl-uttara.com',
    notification_email: 'rakibul122601@gmail.com',
    email_notifications_enabled: true,
    address: 'Sector 11, Uttara, Dhaka 1230, Bangladesh',
    instagram: 'https://instagram.com/fitbowl.uttara',
    facebook: 'https://www.facebook.com/profile.php?id=61597017623965',
    opening_hours: '8:00 AM – 10:00 PM Daily',
  },
  delivery_rules: {
    default_fee: 60,
    is_free_delivery: false,
    free_delivery_above: 1000,
    min_order_amount: 250,
    service_area: 'Uttara, Dhaka',
  },
};

export function normalizeSettings(settings?: Partial<StoreSettings> | null): StoreSettings {
  const rawDefaultFee = Number(
    settings?.delivery_rules?.default_fee ?? INITIAL_SETTINGS.delivery_rules.default_fee
  );
  const rawFreeAbove = Number(
    settings?.delivery_rules?.free_delivery_above ??
      INITIAL_SETTINGS.delivery_rules.free_delivery_above
  );
  const defaultFee = Number.isFinite(rawDefaultFee) && rawDefaultFee >= 0 ? rawDefaultFee : 60;
  const freeDeliveryAbove =
    Number.isFinite(rawFreeAbove) && rawFreeAbove >= 0 ? rawFreeAbove : 0;
  const savedFacebook = settings?.brand_info?.facebook;
  const resolvedFacebook =
    !savedFacebook || savedFacebook === 'https://facebook.com/fitbowl.uttara'
      ? INITIAL_SETTINGS.brand_info.facebook
      : savedFacebook;

  return {
    brand_info: {
      ...INITIAL_SETTINGS.brand_info,
      ...(settings?.brand_info || {}),
      facebook: resolvedFacebook,
      notification_email:
        settings?.brand_info?.notification_email || INITIAL_SETTINGS.brand_info.notification_email,
      email_notifications_enabled:
        settings?.brand_info?.email_notifications_enabled ?? true,
    },
    delivery_rules: {
      ...INITIAL_SETTINGS.delivery_rules,
      ...(settings?.delivery_rules || {}),
      default_fee: defaultFee,
      free_delivery_above: freeDeliveryAbove,
      is_free_delivery: Boolean(settings?.delivery_rules?.is_free_delivery ?? false),
    },
  };
}

export const INITIAL_DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'area-1', name: 'Uttara Sector 1 – 7', delivery_fee: 50, estimated_delivery_minutes: 30, is_active: true },
  { id: 'area-2', name: 'Uttara Sector 8 – 14', delivery_fee: 60, estimated_delivery_minutes: 35, is_active: true },
  { id: 'area-3', name: 'Uttara Sector 15 – 18', delivery_fee: 70, estimated_delivery_minutes: 45, is_active: true },
  { id: 'area-4', name: 'Uttara DOHS', delivery_fee: 70, estimated_delivery_minutes: 40, is_active: true },
  { id: 'area-5', name: 'Airport / Jasimuddin Road', delivery_fee: 60, estimated_delivery_minutes: 35, is_active: true },
];

export const INITIAL_CUSTOMERS: Customer[] = [];

export const INITIAL_REVIEWS: Review[] = [];
