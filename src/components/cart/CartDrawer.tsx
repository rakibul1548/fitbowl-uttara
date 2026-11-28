'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedCartItemName, getLocalizedAddOnName } from '@/lib/i18n/translations';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { calculateDeliveryFee, formatDeliveryFeeLabel } from '@/lib/delivery';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItemsCount,
  } = useCart();
  const { lang, t } = useLanguage();
  const { settings, refresh } = useStoreSettings();

  useEffect(() => {
    if (isCartOpen) {
      refresh();
    }
  }, [isCartOpen, refresh]);

  if (!isCartOpen) return null;

  const deliveryCalc = calculateDeliveryFee(subtotal, settings.delivery_rules);
  const estTotal = subtotal + deliveryCalc.fee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF6EC] shadow-2xl flex flex-col border-l border-[#E6E2D6]">
          <div className="px-6 py-5 bg-white border-b border-[#E6E2D6] flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-[#E5F0DC] rounded-full text-[#226B3A]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#173E26] font-heading">{t.cart.title}</h2>
                <p className="text-xs text-[#4E5A4F]">
                  {totalItemsCount}{' '}
                  {totalItemsCount === 1 ? t.cart.itemSingle : t.cart.itemPlural}
                </p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-[#4E5A4F] hover:text-[#173E26] hover:bg-[#E5F0DC] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] mb-4">
                  <ShoppingBag className="w-10 h-10 opacity-60" />
                </div>
                <h3 className="text-lg font-bold text-[#173E26] mb-1">{t.cart.emptyTitle}</h3>
                <p className="text-sm text-[#4E5A4F] max-w-xs mb-6">{t.cart.emptyDesc}</p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 rounded-full bg-[#226B3A] text-white font-semibold text-sm hover:bg-[#19542D] transition-colors shadow-sm"
                >
                  {t.cart.emptyCta}
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-[#E6E2D6] shadow-xs flex gap-3 transition-all hover:border-[#226B3A]/40"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#E5F0DC] shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={getLocalizedCartItemName(item.name, lang)}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-[#173E26] leading-tight">
                          {getLocalizedCartItemName(item.name, lang)}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#4E5A4F] hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.selectedAddOns.map((addon) => (
                            <span
                              key={addon.id}
                              className="text-[10px] bg-[#E5F0DC] text-[#226B3A] font-semibold px-2 py-0.5 rounded-full"
                            >
                              + {getLocalizedAddOnName(addon.name, lang)} (৳{addon.price})
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-1.5 border border-[#E6E2D6] rounded-full p-1 bg-[#FAF6EC]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors text-xs font-bold shadow-xs cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#173E26]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors text-xs font-bold shadow-xs cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-extrabold text-[#226B3A] text-sm">
                        ৳{item.totalItemPrice}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#E6E2D6] space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#4E5A4F]">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-bold text-[#173E26]">৳{subtotal}</span>
                </div>
                <div className="flex justify-between items-center text-[#4E5A4F] text-xs">
                  <span>{t.cart.deliveryUttara}</span>
                  <span
                    className={
                      deliveryCalc.isFree
                        ? 'text-[#226B3A] font-bold px-2.5 py-0.5 rounded-full bg-[#E5F0DC]'
                        : 'text-[#173E26] font-bold'
                    }
                  >
                    {formatDeliveryFeeLabel(deliveryCalc.fee, lang)}
                  </span>
                </div>
                {!deliveryCalc.isFree && deliveryCalc.freeAbove > 0 && subtotal < deliveryCalc.freeAbove && (
                  <p className="text-[11px] text-[#226B3A] bg-[#E5F0DC]/60 px-2.5 py-1 rounded-lg">
                    {lang === 'bn'
                      ? `৳${deliveryCalc.freeAbove}+ অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি!`
                      : `Free delivery on orders ৳${deliveryCalc.freeAbove}+`}
                  </p>
                )}
                <div className="border-t border-[#E6E2D6] pt-2 flex justify-between font-extrabold text-base text-[#173E26]">
                  <span>{t.cart.estTotal}</span>
                  <span className="text-[#226B3A] text-lg">৳{estTotal}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-bold text-center transition-all shadow-md active:scale-98"
                >
                  <span>{t.cart.proceedCheckout}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex justify-between items-center pt-1 text-xs">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="text-[#4E5A4F] hover:text-[#226B3A] underline font-medium"
                  >
                    {t.cart.viewFullCart}
                  </Link>
                  <button
                    onClick={closeCart}
                    className="text-[#4E5A4F] hover:text-[#173E26] font-medium"
                  >
                    {t.cart.continueShopping}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
