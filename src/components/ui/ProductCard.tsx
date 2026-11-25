'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Check } from 'lucide-react';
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
      if (exists) return prev.filter((a) => a.id !== addon.id);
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
    <div className="bg-white rounded-2xl p-3.5 border border-[#E6E2D6] shadow-[0_3px_12px_rgba(23,62,38,0.04)] hover:shadow-[0_12px_28px_rgba(23,62,38,0.09)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between text-center group">
      <div>
        {/* Top Rounded Rectangular Food Image */}
        <Link
          href={`/menu/${product.slug}`}
          className="relative block w-full aspect-4/3 rounded-xl overflow-hidden bg-[#FAF6EC] mb-3.5"
        >
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {/* Centered Bold Title */}
        <Link href={`/menu/${product.slug}`}>
          <h3 className="font-heading font-bold text-[15px] text-[#173E26] hover:text-[#226B3A] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Centered Concise Description */}
        <p className="text-[11px] text-[#5C665D] line-clamp-2 mt-1 leading-relaxed px-1">
          {product.short_description}
        </p>

        {/* Price Badge */}
        <div className="mt-2 font-heading font-extrabold text-sm text-[#226B3A]">
          ৳{product.price}
        </div>

        {/* Optional Add-on Chip if available */}
        {product.add_ons && product.add_ons.length > 0 && (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {product.add_ons.map((addon) => {
              const isChecked = selectedAddOns.some((a) => a.id === addon.id);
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
                  <span>+ {addon.name} (৳{addon.price})</span>
                  {isChecked && <Check className="w-2.5 h-2.5" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom 2-Button Pill Row Matching Mockup */}
      <div className="grid grid-cols-2 gap-2 mt-4 pt-1">
        <Link
          href={`/menu/${product.slug}`}
          className="py-1.5 px-2 rounded-full border border-[#C9D2C5] hover:border-[#226B3A] text-[#173E26] hover:bg-[#FAF6EC] text-[11px] font-semibold transition-colors flex items-center justify-center"
        >
          View Details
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
          {added ? (
            <>
              <Check className="w-3 h-3" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3 h-3" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
