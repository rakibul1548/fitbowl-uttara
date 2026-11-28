'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types/database';
import { getProducts } from '@/lib/supabase/service';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProduct, getLocalizedIngredient } from '@/lib/i18n/translations';
import { Search, Sparkles } from 'lucide-react';

export default function MenuPage() {
  const { lang, t } = useLanguage();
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
    { id: 'all', name: t.menuPage.catAll },
    { id: 'bowls', name: t.menuPage.catBowls },
    { id: 'snacks', name: t.menuPage.catSnacks },
    { id: 'salads', name: t.menuPage.catSalads },
  ];

  const filtered = products.filter((p) => {
    const loc = getLocalizedProduct(p, lang);
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(term) ||
      loc.name.toLowerCase().includes(term) ||
      p.short_description.toLowerCase().includes(term) ||
      loc.short_description.toLowerCase().includes(term) ||
      p.ingredients.some(
        (ing) =>
          ing.toLowerCase().includes(term) ||
          getLocalizedIngredient(ing, lang).toLowerCase().includes(term)
      );

    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'bowls') return matchesSearch && (p.id === 'prod-001' || p.id === 'prod-002');
    if (selectedCategory === 'snacks') return matchesSearch && (p.id === 'prod-003' || p.slug.includes('ball'));
    if (selectedCategory === 'salads') return matchesSearch && (p.id === 'prod-004' || p.slug.includes('chickpea'));
    return matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />
      
      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#E5F0DC] px-3.5 py-1.5 rounded-full text-[#226B3A] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.menuPage.badge}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#173E26] font-serif tracking-tight">
              {t.menuPage.titleMain} <span className="italic font-normal text-[#226B3A]">{t.menuPage.titleAccent}</span>
            </h1>
            <p className="mt-3 text-base text-[#4E5A4F]">
              {t.menuPage.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E6E2D6]">
            
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#4E5A4F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.menuPage.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E6E2D6] bg-white text-sm focus:outline-none focus:border-[#226B3A] shadow-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#226B3A] text-white shadow-xs'
                      : 'bg-white text-[#4E5A4F] hover:text-[#173E26] border border-[#E6E2D6]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-6 border border-[#E6E2D6] animate-pulse space-y-4">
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
            <div className="text-center py-16 bg-white rounded-3xl border border-[#E6E2D6] p-8 max-w-md mx-auto">
              <p className="text-base font-bold text-[#173E26] mb-2">{t.menuPage.noMatchTitle}</p>
              <p className="text-xs text-[#4E5A4F] mb-4">{t.menuPage.noMatchDesc}</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2 rounded-full bg-[#226B3A] text-white text-xs font-bold"
              >
                {t.menuPage.resetFilters}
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
