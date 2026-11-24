'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
    <section id="menu" className="py-16 lg:py-22 bg-[#FBF8F1] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Matching Reference Hierarchy */}
        <div className="text-center max-w-xl mx-auto mb-10 lg:mb-12">
          <div className="flex items-center justify-center space-x-2 text-[#5C7C4E] mb-1">
            <svg className="w-5 h-3.5" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 14 Q 18 10 34 6" />
              <path d="M12 11 C 10 4, 18 3, 18 10 Z" />
            </svg>
            <span className="font-serif italic text-sm sm:text-base">
              Fresh &amp; Healthy
            </span>
            <svg className="w-5 h-3.5 scale-x-[-1]" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 14 Q 18 10 34 6" />
              <path d="M12 11 C 10 4, 18 3, 18 10 Z" />
            </svg>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#232B24] tracking-tight">
            OUR <span className="text-[#1B5E34]">DELICIOUS</span> MENU
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-[#656C64]">
            Wholesome ingredients. Delicious choices. Better everyday habits.
          </p>
        </div>

        {/* 2-Column Horizontal Split Product Grid (Exact 4 Products) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-[#F6F3EB] rounded-2xl p-3.5 border border-[#E8E3D9] animate-pulse flex gap-4 h-36"
              >
                <div className="w-36 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-2 py-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-6 bg-gray-200 rounded w-1/3 mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Centered "View Full Menu ->" Pill Button Matching Reference */}
        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-white hover:bg-[#F1F5EF] text-[#232B24] border border-[#D4DAD1] font-semibold text-xs transition-all shadow-xs group"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
