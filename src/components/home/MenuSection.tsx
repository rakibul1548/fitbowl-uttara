'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Leaf } from 'lucide-react';
import { Product } from '@/types/database';
import { getProducts } from '@/lib/supabase/service';
import ProductCard from '@/components/ui/ProductCard';

export default function MenuSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (e) {
        console.error('Error loading menu:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section id="menu" className="py-14 lg:py-18 bg-[#FAF6EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Header Matching Mockup */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-2 text-[#226B3A] mb-1.5">
            <span className="hidden sm:inline-block w-14 h-[1px] bg-[#D6D2C4]" />
            <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
              FRESH &amp; HEALTHY
            </span>
            <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A] -scale-x-100" />
            <span className="hidden sm:inline-block w-14 h-[1px] bg-[#D6D2C4]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#173E26] tracking-tight">
            OUR DELICIOUS MENU
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-[#4E5A4F]">
            Wholesome ingredients. Delicious choices. Better everyday habits.
          </p>
        </div>

        {/* 4-Column Product Card Grid Matching Reference */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-4 border border-[#E6E2D6] animate-pulse space-y-3"
              >
                <div className="w-full aspect-4/3 bg-gray-100 rounded-xl" />
                <div className="h-4 bg-gray-100 rounded w-3/4 mx-auto" />
                <div className="h-3 bg-gray-100 rounded w-full" />
                <div className="h-7 bg-gray-100 rounded-full w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Centered "View Full Menu ->" Pill Button */}
        <div className="mt-9 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-1.5 px-7 py-2.5 rounded-full bg-white hover:bg-[#E5F0DC]/50 text-[#173E26] border border-[#C9D2C5] font-semibold text-xs transition-all shadow-2xs group"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
