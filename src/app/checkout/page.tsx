'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import { INITIAL_DELIVERY_AREAS, saveOrderToLocalCache } from '@/lib/supabase/service';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { calculateDeliveryFee, formatDeliveryFeeLabel } from '@/lib/delivery';
import {
  ShieldCheck,
  ShoppingBag,
  ArrowLeft,
  MapPin,
  User,
  AlertCircle,
} from 'lucide-react';

const checkoutFormSchema = z.object({
  customerName: z.string().min(2, 'Please enter your full name'),
  customerPhone: z
    .string()
    .regex(
      /^(\+?88)?01[3-9]\d{8}$/,
      'Please enter a valid 11-digit Bangladeshi mobile number (e.g. 01712345678)'
    ),
  deliveryAddress: z
    .string()
    .min(5, 'Please provide detailed delivery address (House, Road, Flat, Sector)'),
  deliveryAreaId: z.string().min(1, 'Please select your delivery area'),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { lang, t } = useLanguage();
  const { settings } = useStoreSettings();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: '',
      customerPhone: '',
      deliveryAddress: '',
      deliveryAreaId: INITIAL_DELIVERY_AREAS[1].id,
      notes: '',
    },
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedArea = sessionStorage.getItem('fitbowl_selected_area');
      if (savedArea && INITIAL_DELIVERY_AREAS.some((a) => a.id === savedArea)) {
        setValue('deliveryAreaId', savedArea);
      }
    }
  }, [setValue]);

  const selectedAreaId = watch('deliveryAreaId');
  const selectedArea =
    INITIAL_DELIVERY_AREAS.find((a) => a.id === selectedAreaId) || INITIAL_DELIVERY_AREAS[1];
  const deliveryCalc = calculateDeliveryFee(
    items.length > 0 ? subtotal : 0,
    settings.delivery_rules
  );
  const deliveryFee = deliveryCalc.fee;
  const grandTotal = subtotal + deliveryFee;

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) {
      setServerError('Your cart is empty. Please add items to order.');
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const payload = {
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        deliveryAddress: data.deliveryAddress,
        deliveryAreaId: data.deliveryAreaId,
        notes: data.notes,
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          selectedAddOns: item.selectedAddOns,
        })),
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Failed to place order. Please try again.');
      }

      sessionStorage.setItem('fitbowl_last_order', JSON.stringify(result.order));
      saveOrderToLocalCache(result.order);

      clearCart();
      router.push(`/order-success?orderId=${result.order.order_number}`);
    } catch (err: any) {
      console.error(err);
      setServerError(err.message || 'Something went wrong. Please check your phone number and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
        <Header />
        <main className="flex-1 py-20">
          <div className="max-w-md mx-auto text-center bg-white p-10 rounded-3xl border border-[#E6E2D6] shadow-xs">
            <ShoppingBag className="w-12 h-12 text-[#226B3A] mx-auto mb-3" />
            <h2 className="text-xl font-bold text-[#173E26]">{t.checkout.emptyTitle}</h2>
            <p className="text-xs text-[#4E5A4F] mt-2 mb-6">{t.checkout.emptyDesc}</p>
            <Link
              href="/menu"
              className="px-6 py-2.5 rounded-full bg-[#226B3A] text-white text-xs font-bold shadow-sm"
            >
              {t.checkout.browseMenu}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />

      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <Link
              href="/cart"
              className="inline-flex items-center text-xs font-bold text-[#4E5A4F] hover:text-[#226B3A] mb-3 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" /> {t.checkout.backToCart}
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173E26] font-serif">
              {t.checkout.title}
            </h1>
            <p className="text-sm text-[#4E5A4F] mt-1">{t.checkout.subtitle}</p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-7 space-y-6">
                
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-5">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E6E2D6]">
                    <div className="w-8 h-8 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                      <User className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#173E26]">
                      {t.checkout.step1}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                        {t.checkout.fullName}
                      </label>
                      <input
                        type="text"
                        placeholder={t.checkout.fullNamePlaceholder}
                        {...register('customerName')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FAF6EC]/40 focus:outline-none ${
                          errors.customerName
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-[#E6E2D6] focus:border-[#226B3A]'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.customerName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                        {t.checkout.phone}
                      </label>
                      <input
                        type="tel"
                        placeholder={t.checkout.phonePlaceholder}
                        {...register('customerPhone')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FAF6EC]/40 focus:outline-none ${
                          errors.customerPhone
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-[#E6E2D6] focus:border-[#226B3A]'
                        }`}
                      />
                      {errors.customerPhone && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.customerPhone.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-5">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E6E2D6]">
                    <div className="w-8 h-8 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#173E26]">
                      {t.checkout.step2}
                    </h2>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                      {t.checkout.selectSector}
                    </label>
                    <select
                      {...register('deliveryAreaId')}
                      className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] bg-white text-sm font-semibold text-[#173E26] focus:outline-none focus:border-[#226B3A]"
                    >
                      {INITIAL_DELIVERY_AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {getLocalizedAreaName(area.name, lang)} — {t.checkout.deliveryFeeLabel} {formatDeliveryFeeLabel(deliveryFee, lang)} (~{area.estimated_delivery_minutes}m)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                      {t.checkout.streetAddress}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={t.checkout.streetPlaceholder}
                      {...register('deliveryAddress')}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FAF6EC]/40 focus:outline-none ${
                        errors.deliveryAddress
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-[#E6E2D6] focus:border-[#226B3A]'
                      }`}
                    />
                    {errors.deliveryAddress && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.deliveryAddress.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                      {t.checkout.notes}
                    </label>
                    <input
                      type="text"
                      placeholder={t.checkout.notesPlaceholder}
                      {...register('notes')}
                      className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] text-sm bg-[#FAF6EC]/40 focus:outline-none focus:border-[#226B3A]"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-4">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E6E2D6]">
                    <div className="w-8 h-8 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#173E26]">
                      {t.checkout.step3}
                    </h2>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#E5F0DC]/60 border-2 border-[#226B3A] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full bg-[#226B3A] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-[#173E26]">{t.checkout.codTitle}</p>
                        <p className="text-xs text-[#4E5A4F]">{t.checkout.codSub}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#226B3A] uppercase tracking-wide bg-white px-3 py-1 rounded-full border border-[#226B3A]/30">
                      {t.checkout.codBadge}
                    </span>
                  </div>
                </div>

              </div>

              <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E2D6]">
                  <h3 className="font-heading font-bold text-base text-[#173E26]">
                    {t.checkout.orderSummary}
                  </h3>
                  <span className="text-xs font-bold text-[#226B3A]">
                    {items.length} {items.length === 1 ? t.checkout.itemLabel : t.checkout.itemsLabel}
                  </span>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center space-x-3">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#E5F0DC] shrink-0 border border-[#E6E2D6]">
                          <Image
                            src={item.imageUrl}
                            alt={getLocalizedCartItemName(item.name, lang)}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#173E26]">
                            {item.quantity}x {getLocalizedCartItemName(item.name, lang)}
                          </p>
                          {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                            <p className="text-[10px] text-[#226B3A]">
                              + {item.selectedAddOns.map((a) => getLocalizedAddOnName(a.name, lang)).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-[#173E26] shrink-0">
                        ৳{item.totalItemPrice}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#E6E2D6] text-sm">
                  <div className="flex justify-between text-[#4E5A4F]">
                    <span>{t.checkout.itemsSubtotal}</span>
                    <span className="font-bold text-[#173E26]">৳{subtotal}</span>
                  </div>

                  <div className="flex justify-between items-center text-[#4E5A4F]">
                    <span>
                      {t.checkout.deliveryLabel} ({getLocalizedAreaName(selectedArea.name, lang)})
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
                    <span>{t.checkout.totalAmount}</span>
                    <span className="font-heading text-2xl text-[#226B3A]">৳{grandTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>{t.checkout.confirming}</span>
                    </div>
                  ) : (
                    <span>
                      {t.checkout.confirmOrder} (৳{grandTotal})
                    </span>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#4E5A4F]">{t.checkout.smsNote}</p>

              </div>

            </div>
          </form>

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
