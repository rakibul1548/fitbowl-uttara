'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types/database';
import { getProducts } from '@/lib/supabase/service';
import { Search, Sparkles, Filter } from 'lucide-react';

export default function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    async function load() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const categories = [
    { id: 'all', name: 'All Wholesome Items' },
    { id: 'bowls', name: 'Superfood Bowls' },
    { id: 'snacks', name: 'Protein Snacks' },
    { id: 'salads', name: 'Protein Bowls' },
  ];

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.short_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.ingredients.some((ing) => ing.toLowerCase().includes(searchTerm.toLowerCase()));

    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'bowls') return matchesSearch && (p.id === 'prod-001' || p.id === 'prod-002');
    if (selectedCategory === 'snacks') return matchesSearch && (p.id === 'prod-003' || p.slug.includes('ball'));
    if (selectedCategory === 'salads') return matchesSearch && (p.id === 'prod-004' || p.slug.includes('chickpea'));
    return matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />
      
      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#F1F5EF] px-3.5 py-1.5 rounded-full text-[#287A48] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Eat Clean • Stay Fit</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#303631] font-heading tracking-tight">
              OUR COMPLETE <span className="font-serif italic font-normal text-[#287A48]">MENU</span>
            </h1>
            <p className="mt-3 text-base text-[#6B726C]">
              Freshly prepared to order in Uttara. Packed with organic fiber, clean proteins, and zero refined sugars.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E4EAE1]">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search ingredients or bowls..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E4EAE1] bg-white text-sm focus:outline-none focus:border-[#287A48] shadow-xs"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#287A48] text-white shadow-xs'
                      : 'bg-white text-[#6B726C] hover:text-[#303631] border border-[#E4EAE1]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-6 border border-[#E4EAE1] animate-pulse space-y-4">
                  <div className="w-full aspect-4/3 bg-gray-100 rounded-2xl" />
                  <div className="h-5 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-[#E4EAE1] p-8 max-w-md mx-auto">
              <p className="text-base font-bold text-[#303631] mb-2">No matching items found</p>
              <p className="text-xs text-[#6B726C] mb-4">Try searching for &quot;chia&quot;, &quot;dates&quot;, &quot;protein&quot;, or &quot;chickpea&quot;.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2 rounded-full bg-[#287A48] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
