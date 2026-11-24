'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { Product, ProductAddOn } from '@/types/database';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedAddOns, setSelectedAddOns] = useState<ProductAddOn[]>([]);
  const [added, setAdded] = useState(false);

  const toggleAddOn = (addon: ProductAddOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) {
        return prev.filter((a) => a.id !== addon.id);
      }
      return [...prev, addon];
    });
  };

  const handleAddToCart = () => {
    addToCart(
      product,
      1,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price }))
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="bg-[#F6F3EB]/95 hover:bg-white rounded-2xl p-3.5 border border-[#E8E3D9] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300 flex items-stretch gap-3.5 sm:gap-4 group">
      {/* Left: Crisp Rounded Rectangular Food Photo (Matching Reference Split Card) */}
      <Link
        href={`/menu/${product.slug}`}
        className="relative w-28 sm:w-36 md:w-40 min-h-[116px] rounded-xl overflow-hidden bg-[#ECE8DD] shrink-0 block"
      >
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 120px, 160px"
        />
      </Link>

      {/* Right: Title, Short Description, Optional Add-on, Price & Action Pill */}
      <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link href={`/menu/${product.slug}`} className="truncate">
              <h3 className="font-bold text-[15px] sm:text-base text-[#232B24] hover:text-[#1B5E34] transition-colors truncate">
                {product.name}
              </h3>
            </Link>
          </div>

          <p className="text-[11px] sm:text-xs text-[#656C64] line-clamp-2 mt-1 leading-snug">
            {product.short_description}
          </p>

          {/* Compact Optional Add-on Chip */}
          {product.add_ons && product.add_ons.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.add_ons.map((addon) => {
                const isChecked = selectedAddOns.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon)}
                    className={`text-[10px] px-2.5 py-0.5 rounded-full border transition-colors flex items-center gap-1 cursor-pointer ${
                      isChecked
                        ? 'bg-[#1B5E34] text-white border-[#1B5E34] font-semibold'
                        : 'bg-white/80 text-[#5C645B] border-[#D8D3C8] hover:border-[#1B5E34]'
                    }`}
                  >
                    <span>+ {addon.name} (৳{addon.price})</span>
                    {isChecked && <Check className="w-2.5 h-2.5" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Price & Action Row */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-1">
          <span className="font-bold text-sm sm:text-[15px] text-[#232B24]">
            ৳{product.price}
          </span>

          <div className="flex items-center gap-2">
            <Link
              href={`/menu/${product.slug}`}
              className="text-[10.5px] font-medium text-[#656C64] hover:text-[#1B5E34] underline-offset-2 hover:underline"
            >
              Details
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={!product.is_available}
              className={`px-3.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer active:scale-95 ${
                !product.is_available
                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  : added
                  ? 'bg-[#1B5E34] text-white border-[#1B5E34]'
                  : 'bg-white hover:bg-[#1B5E34] text-[#232B24] hover:text-white border-[#D4DAD1] hover:border-[#1B5E34] shadow-2xs'
              }`}
            >
              {added ? 'Added ✓' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
