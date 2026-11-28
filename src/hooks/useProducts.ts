'use client';

import { useCallback, useEffect, useState } from 'react';
import { Product } from '@/types/database';
import { getProducts } from '@/lib/supabase/service';

/**
 * Loads live menu products from /api/products and auto-refreshes on focus or product updates.
 */
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error('Error loading menu products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    const handleFocus = () => {
      refresh();
    };
    const handleUpdated = (event: Event) => {
      const custom = event as CustomEvent<Product[]>;
      if (Array.isArray(custom.detail)) {
        setProducts(custom.detail);
        setLoading(false);
      } else {
        refresh();
      }
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('fitbowl-products-updated', handleUpdated);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('fitbowl-products-updated', handleUpdated);
    };
  }, [refresh]);

  return { products, loading, refresh };
}
