'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Check } from 'lucide-react';
import { Product, ProductAddOn, ProductVariant } from '@/types/database';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  getLocalizedProduct,
  getLocalizedVariantName,
  getLocalizedAddOnName,
} from '@/lib/i18n/translations';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { lang, t } = useLanguage();
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    product.variants?.[0]?.id || null
  );
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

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
  const displayPrice = basePrice + addOnsTotal;

  const handleAddToCart = () => {
    addToCart(
      product,
      1,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
      selectedVariant
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="bg-white rounded-2xl p-3.5 border border-[#E6E2D6] shadow-[0_3px_12px_rgba(23,62,38,0.04)] hover:shadow-[0_12px_28px_rgba(23,62,38,0.09)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between text-center group">
      <div>
        <Link
          href={`/menu/${product.slug}`}
          className="relative block w-full aspect-4/3 rounded-xl overflow-hidden bg-[#FAF6EC] mb-3.5"
        >
          <Image
            src={product.image_url}
            alt={localized.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        <Link href={`/menu/${product.slug}`}>
          <h3 className="font-heading font-bold text-[15px] text-[#173E26] hover:text-[#226B3A] transition-colors leading-snug">
            {localized.name}
          </h3>
        </Link>

        <p className="text-[11px] text-[#5C665D] line-clamp-2 mt-1 leading-relaxed px-1">
          {localized.short_description}
        </p>

        <div className="mt-2 font-heading font-extrabold text-sm text-[#226B3A]">
          ৳{displayPrice}
          {(product.id === 'prod-003' || product.slug === 'fit-energy-ball') && (
            <span className="text-[11px] font-semibold text-[#5C665D] ml-1">
              / {lang === 'bn' ? 'পিস' : 'pcs'}
            </span>
          )}
        </div>

        {product.variants && product.variants.length > 0 && (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {product.variants.map((variant) => {
              const isSelected = selectedVariant?.id === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`text-[10px] px-2.5 py-0.5 rounded-full border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#173E26] text-white border-[#173E26] font-bold'
                      : 'bg-white text-[#173E26] border-[#C9D2C5] hover:border-[#226B3A]'
                  }`}
                >
                  {getLocalizedVariantName(variant.name, lang)} (৳{variant.price})
                </button>
              );
            })}
          </div>
        )}

        {availableAddOns.length > 0 && (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {availableAddOns.map((addon) => {
              const isChecked = selectedAddOnIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon)}
                  className={`text-[10px] px-2.5 py-0.5 rounded-full border transition-colors flex items-center gap-1 cursor-pointer ${
                    isChecked
                      ? 'bg-[#226B3A] text-white border-[#226B3A] font-semibold'
                      : 'bg-[#FAF6EC] text-[#4E5A4F] border-[#E0DCD0] hover:border-[#226B3A]'
                  }`}
                >
                  <span>+ {getLocalizedAddOnName(addon.name, lang)} (+৳{addon.price})</span>
                  {isChecked && <Check className="w-2.5 h-2.5" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 pt-1">
        <Link
          href={`/menu/${product.slug}`}
          className="py-1.5 px-2 rounded-full border border-[#C9D2C5] hover:border-[#226B3A] text-[#173E26] hover:bg-[#FAF6EC] text-[11px] font-semibold transition-colors flex items-center justify-center"
        >
          {t.menu.viewDetails}
        </Link>

        <button
          onClick={handleAddToCart}
          disabled={!product.is_available}
          className={`py-1.5 px-2 rounded-full text-[11px] font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95 ${
            !product.is_available
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : added
              ? 'bg-[#4B9B36] text-white'
              : 'bg-[#226B3A] hover:bg-[#19542D] text-white shadow-2xs'
          }`}
        >
          {!product.is_available ? (
            <span>{t.menu.soldOut}</span>
          ) : added ? (
            <>
              <Check className="w-3 h-3" />
              <span>{t.menu.added}</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3 h-3" />
              <span>{t.menu.addToCart}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
