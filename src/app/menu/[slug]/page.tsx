'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import ProductCard from '@/components/ui/ProductCard';
import { ProductAddOn } from '@/types/database';
import { useProducts } from '@/hooks/useProducts';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  getLocalizedProduct,
  getLocalizedIngredient,
  getLocalizedVariantName,
  getLocalizedAddOnName,
} from '@/lib/i18n/translations';
import {
  ArrowLeft,
  ShoppingBag,
  Check,
  Plus,
  Minus,
  Leaf,
  Sparkles,
  MapPin,
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

const SLUG_ALIAS_MAP: Record<string, string> = {
  'protein-energy-balls': 'fit-energy-ball',
  'chickpea-power-salad': 'chickpea-protein-bowl',
};

export default function ProductDetailPage({ params }: Props) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { addToCart } = useCart();
  const { lang, t } = useLanguage();
  const { products: allProducts, loading } = useProducts();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [addedNotice, setAddedNotice] = useState(false);

  const targetSlug = SLUG_ALIAS_MAP[resolvedParams.slug] || resolvedParams.slug;
  const product = allProducts.find((p) => p.slug === targetSlug) || null;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
        <Header />
        <div className="flex-1 flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#226B3A]" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
        <Header />
        <div className="flex-1 max-w-xl mx-auto text-center py-24 px-4">
          <div className="w-16 h-16 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] mx-auto mb-4">
            <Leaf className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-[#173E26] mb-2">{t.productDetail.notFoundTitle}</h2>
          <p className="text-sm text-[#4E5A4F] mb-6">{t.productDetail.notFoundDesc}</p>
          <Link
            href="/menu"
            className="inline-flex items-center px-6 py-3 rounded-full bg-[#226B3A] text-white text-sm font-bold shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> {t.productDetail.backFullMenu}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const localized = getLocalizedProduct(product, lang);

  const selectedVariant =
    product.variants?.find((v) => v.id === selectedVariantId) || product.variants?.[0] || null;
  const availableAddOns = (product.add_ons || []).filter((a) => a.is_available !== false);
  const selectedAddOns = availableAddOns.filter((a) => selectedAddOnIds.includes(a.id));

  const toggleAddOn = (addon: ProductAddOn) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(addon.id) ? prev.filter((id) => id !== addon.id) : [...prev, addon.id]
    );
  };

  const basePrice = selectedVariant ? Number(selectedVariant.price) : Number(product.price);
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + Number(a.price), 0);
  const unitPrice = basePrice + addOnsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(
      product,
      quantity,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
      selectedVariant
    );
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleOrderNow = () => {
    addToCart(
      product,
      quantity,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
      selectedVariant
    );
    router.push('/checkout');
  };

  const otherProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />

      <main className="flex-1 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <Link
              href="/menu"
              className="inline-flex items-center text-sm font-bold text-[#4E5A4F] hover:text-[#226B3A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>{t.productDetail.backToMenu}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start bg-white rounded-3xl lg:rounded-[40px] p-6 sm:p-10 lg:p-12 border border-[#E6E2D6] shadow-sm">
            
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-[#E5F0DC] border border-[#E6E2D6] shadow-xs">
                <Image
                  src={product.image_url}
                  alt={localized.name}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-4 left-4 bg-[#173E26] text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-full shadow-md">
                  {t.productDetail.freshDaily}
                </span>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-[#E5F0DC]/60 border border-[#226B3A]/15 flex items-center space-x-3 text-xs text-[#173E26]">
                <MapPin className="w-5 h-5 text-[#226B3A] shrink-0" />
                <span>
                  {t.productDetail.deliveryNoticePrefix}{' '}
                  <strong>{t.productDetail.deliveryNoticeLocation}</strong>
                  {t.productDetail.deliveryNoticeSuffix}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col space-y-6">
              
              <div>
                <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#226B3A] uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.productDetail.nutritionTag}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173E26] font-serif tracking-tight leading-tight">
                  {localized.name}
                </h1>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-heading font-black text-3xl text-[#226B3A]">
                    ৳{unitPrice}
                    {(product.id === 'prod-003' || product.slug === 'fit-energy-ball') && (
                      <span className="text-base font-bold text-[#4E5A4F] ml-1.5">
                        / {lang === 'bn' ? 'প্রতি পিস' : 'per pcs'}
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-[#4E5A4F]">{t.productDetail.currencyLabel}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#4E5A4F] leading-relaxed">
                {localized.full_description}
              </p>

              {product.variants && product.variants.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#E5F0DC]/50 border border-[#E6E2D6] space-y-3">
                  <h3 className="text-xs font-extrabold text-[#173E26] uppercase tracking-wider">
                    {t.productDetail.selectSize}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {product.variants.map((variant) => {
                      const isSelected = selectedVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#226B3A] text-white border-[#226B3A] shadow-sm'
                              : 'bg-white text-[#173E26] border-[#E6E2D6] hover:border-[#226B3A]'
                          }`}
                        >
                          <span className="text-sm font-bold">
                            {getLocalizedVariantName(variant.name, lang)}
                          </span>
                          <span className={`text-sm font-extrabold ${isSelected ? 'text-[#A3CF45]' : 'text-[#226B3A]'}`}>
                            ৳{variant.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-xs font-extrabold text-[#173E26] uppercase tracking-wider mb-3">
                  {t.productDetail.ingredientsLabel}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center text-xs font-medium bg-[#E5F0DC]/70 text-[#226B3A] px-3 py-1.5 rounded-full border border-[#E6E2D6]"
                    >
                      <Leaf className="w-3 h-3 mr-1 text-[#226B3A]" />
                      {getLocalizedIngredient(ing, lang)}
                    </span>
                  ))}
                </div>
              </div>

              {availableAddOns.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E6E2D6] space-y-3">
                  <h3 className="text-xs font-extrabold text-[#173E26] uppercase tracking-wider">
                    {t.productDetail.optionalAddon}
                  </h3>
                  <div className="space-y-2">
                    {availableAddOns.map((addon) => {
                      const isChecked = selectedAddOnIds.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-white border-[#226B3A] shadow-xs'
                              : 'bg-white/60 border-[#E6E2D6] hover:border-[#226B3A]/50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleAddOn(addon)}
                              className="w-4 h-4 text-[#226B3A] rounded focus:ring-[#226B3A]"
                            />
                            <span className="text-sm font-bold text-[#173E26]">
                              {getLocalizedAddOnName(addon.name, lang)}
                            </span>
                          </div>
                          <span className="text-sm font-extrabold text-[#226B3A]">
                            +৳{addon.price}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#4E5A4F] block mb-1.5 uppercase">
                    {t.productDetail.quantity}
                  </span>
                  <div className="flex items-center space-x-2 border border-[#E6E2D6] rounded-full p-1 bg-[#FAF6EC]">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors font-bold shadow-xs cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-[#173E26]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors font-bold shadow-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-[#4E5A4F] block mb-1 uppercase">
                    {t.productDetail.totalPrice}
                  </span>
                  <span className="font-heading font-black text-2xl sm:text-3xl text-[#226B3A]">
                    ৳{totalPrice}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-bold text-sm transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-[#A3CF45]" />
                      <span>{t.productDetail.addedToCart}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{t.productDetail.addToCart}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleOrderNow}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#A3CF45] hover:bg-[#92bc39] text-[#173E26] font-black text-sm uppercase tracking-wide transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>{t.productDetail.orderNow}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#E6E2D6] grid grid-cols-3 gap-2 text-center text-[11px] text-[#4E5A4F]">
                <div className="p-2 bg-[#E5F0DC]/60 rounded-xl">
                  <span className="block font-bold text-[#173E26]">{t.productDetail.trust1Title}</span>
                  <span>{t.productDetail.trust1Sub}</span>
                </div>
                <div className="p-2 bg-[#E5F0DC]/60 rounded-xl">
                  <span className="block font-bold text-[#173E26]">{t.productDetail.trust2Title}</span>
                  <span>{t.productDetail.trust2Sub}</span>
                </div>
                <div className="p-2 bg-[#E5F0DC]/60 rounded-xl">
                  <span className="block font-bold text-[#173E26]">{t.productDetail.trust3Title}</span>
                  <span>{t.productDetail.trust3Sub}</span>
                </div>
              </div>

            </div>

          </div>

          {otherProducts.length > 0 && (
            <div className="mt-20">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173E26] font-serif">
                  {t.productDetail.relatedTitle}
                </h2>
                <p className="text-sm text-[#4E5A4F] mt-1">{t.productDetail.relatedSub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {otherProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
