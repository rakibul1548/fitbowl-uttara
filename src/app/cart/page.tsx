'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  getLocalizedCartItemName,
  getLocalizedAddOnName,
  getLocalizedAreaName,
} from '@/lib/i18n/translations';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { INITIAL_DELIVERY_AREAS } from '@/lib/supabase/service';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { calculateDeliveryFee, formatDeliveryFeeLabel } from '@/lib/delivery';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, subtotal, totalItemsCount } = useCart();
  const { lang, t } = useLanguage();
  const { settings } = useStoreSettings();
  const [selectedAreaId, setSelectedAreaId] = useState(INITIAL_DELIVERY_AREAS[1].id);

  const selectedArea =
    INITIAL_DELIVERY_AREAS.find((a) => a.id === selectedAreaId) || INITIAL_DELIVERY_AREAS[0];
  const deliveryCalc = calculateDeliveryFee(
    items.length > 0 ? subtotal : 0,
    settings.delivery_rules
  );
  const deliveryFee = deliveryCalc.fee;
  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />

      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173E26] font-serif">
              {t.cart.pageTitle}
            </h1>
            <p className="text-sm text-[#4E5A4F] mt-1">{t.cart.pageSubtitle}</p>
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 border border-[#E6E2D6] text-center max-w-lg mx-auto shadow-sm">
              <div className="w-20 h-20 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] mx-auto mb-4">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold text-[#173E26] mb-2 font-heading">
                {t.cart.emptyTitle}
              </h2>
              <p className="text-sm text-[#4E5A4F] mb-6">{t.cart.emptyPageDesc}</p>
              <Link
                href="/menu"
                className="inline-flex items-center px-7 py-3 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-bold text-sm shadow-md transition-all"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> {t.cart.emptyCta}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E6E2D6]">
                  <span className="font-bold text-sm text-[#173E26]">
                    {t.cart.itemsInOrder} ({totalItemsCount})
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                  >
                    {t.cart.clearAll}
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-[#FAF6EC]/60 border border-[#E6E2D6] gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#E5F0DC] shrink-0 border border-[#E6E2D6]">
                          <Image
                            src={item.imageUrl}
                            alt={getLocalizedCartItemName(item.name, lang)}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-base text-[#173E26]">
                            {getLocalizedCartItemName(item.name, lang)}
                          </h3>
                          <p className="text-xs text-[#226B3A] font-bold mt-0.5">
                            ৳{item.price} {t.cart.each}
                          </p>
                          {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {item.selectedAddOns.map((addon) => (
                                <span
                                  key={addon.id}
                                  className="text-[10px] bg-[#E5F0DC] text-[#226B3A] px-2 py-0.5 rounded-full font-semibold"
                                >
                                  + {getLocalizedAddOnName(addon.name, lang)} (৳{addon.price})
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                        <div className="flex items-center space-x-2 border border-[#E6E2D6] rounded-full p-1 bg-white">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-[#173E26]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#173E26] hover:bg-[#226B3A] hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-heading font-black text-base text-[#226B3A] min-w-16 text-right">
                          ৳{item.totalItemPrice}
                        </span>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-[#4E5A4F] hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/menu"
                    className="inline-flex items-center text-xs font-bold text-[#226B3A] hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" /> {t.cart.addMore}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-6">
                <h2 className="font-heading font-bold text-lg text-[#173E26]">
                  {t.cart.orderSummary}
                </h2>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide">
                    {t.cart.deliverySector}
                  </label>
                  <select
                    value={selectedAreaId}
                    onChange={(e) => {
                      setSelectedAreaId(e.target.value);
                      if (typeof window !== 'undefined') {
                        sessionStorage.setItem('fitbowl_selected_area', e.target.value);
                      }
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E2D6] bg-[#FAF6EC]/60 text-sm font-semibold text-[#173E26] focus:outline-none focus:border-[#226B3A]"
                  >
                    {INITIAL_DELIVERY_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {getLocalizedAreaName(area.name, lang)} ({formatDeliveryFeeLabel(deliveryFee, lang)} • ~{area.estimated_delivery_minutes}m)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#E6E2D6] text-sm">
                  <div className="flex justify-between text-[#4E5A4F]">
                    <span>{t.cart.itemsSubtotal}</span>
                    <span className="font-bold text-[#173E26]">৳{subtotal}</span>
                  </div>

                  <div className="flex justify-between items-center text-[#4E5A4F]">
                    <span>
                      {t.cart.deliveryCharge} ({getLocalizedAreaName(selectedArea.name, lang)})
                    </span>
                    <span
                      className={
                        deliveryCalc.isFree
                          ? 'font-bold text-[#226B3A] bg-[#E5F0DC] px-2.5 py-0.5 rounded-full text-xs'
                          : 'font-bold text-[#173E26]'
                      }
                    >
                      {formatDeliveryFeeLabel(deliveryFee, lang)}
                    </span>
                  </div>

                  <div className="border-t border-[#E6E2D6] pt-3 flex justify-between items-baseline font-black text-lg text-[#173E26]">
                    <span>{t.cart.grandTotal}</span>
                    <span className="font-heading text-2xl text-[#226B3A]">৳{grandTotal}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-98"
                >
                  <span>{t.cart.proceedCheckout}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="p-3 bg-[#E5F0DC]/70 rounded-2xl flex items-center space-x-2.5 text-xs text-[#226B3A] font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t.cart.codNote}</span>
                </div>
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
