'use client';

import React, { useState } from 'react';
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
import { INITIAL_DELIVERY_AREAS, saveOrderToLocalCache } from '@/lib/supabase/service';
import { 
  ShieldCheck, 
  Truck, 
  ShoppingBag, 
  CheckCircle2, 
  ArrowLeft, 
  MapPin, 
  Phone, 
  User, 
  FileText,
  AlertCircle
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
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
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

  const selectedAreaId = watch('deliveryAreaId');
  const selectedArea =
    INITIAL_DELIVERY_AREAS.find((a) => a.id === selectedAreaId) || INITIAL_DELIVERY_AREAS[1];
  const deliveryFee = items.length > 0 ? selectedArea.delivery_fee : 0;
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

      // Save order receipt in sessionStorage and local cache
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
      <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
        <Header />
        <main className="flex-1 py-20">
          <div className="max-w-md mx-auto text-center bg-white p-10 rounded-3xl border border-[#E4EAE1] shadow-xs">
            <ShoppingBag className="w-12 h-12 text-[#287A48] mx-auto mb-3" />
            <h2 className="text-xl font-bold text-[#303631]">Your cart is empty</h2>
            <p className="text-xs text-[#6B726C] mt-2 mb-6">
              Add our wholesome bowls or snacks to your cart before proceeding to checkout.
            </p>
            <Link
              href="/menu"
              className="px-6 py-2.5 rounded-full bg-[#287A48] text-white text-xs font-bold shadow-sm"
            >
              Browse Menu
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />

      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <Link
              href="/cart"
              className="inline-flex items-center text-xs font-bold text-[#6B726C] hover:text-[#287A48] mb-3 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Cart
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#303631] font-heading">
              Checkout &amp; Delivery
            </h1>
            <p className="text-sm text-[#6B726C] mt-1">
              Fresh doorstep delivery across Uttara, Dhaka with Cash on Delivery.
            </p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Delivery Form */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Customer Information Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-5">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E4EAE1]">
                    <div className="w-8 h-8 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                      <User className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#303631]">
                      1. Contact Information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Tanvir Ahmed"
                        {...register('customerName')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FFF9EF]/20 focus:outline-none ${
                          errors.customerName
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-[#E4EAE1] focus:border-[#287A48]'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.customerName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 01712345678"
                        {...register('customerPhone')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FFF9EF]/20 focus:outline-none ${
                          errors.customerPhone
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-[#E4EAE1] focus:border-[#287A48]'
                        }`}
                      />
                      {errors.customerPhone && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.customerPhone.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Delivery Address Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-5">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E4EAE1]">
                    <div className="w-8 h-8 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#303631]">
                      2. Delivery Address in Uttara
                    </h2>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                      Select Uttara Sector / Area *
                    </label>
                    <select
                      {...register('deliveryAreaId')}
                      className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] bg-white text-sm font-semibold text-[#303631] focus:outline-none focus:border-[#287A48]"
                    >
                      {INITIAL_DELIVERY_AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.name} — Delivery Fee: ৳{area.delivery_fee} (~{area.estimated_delivery_minutes} mins)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                      Detailed Street Address *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. House 14, Road 7, Sector 3, Uttara (Apt 4B)"
                      {...register('deliveryAddress')}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#FFF9EF]/20 focus:outline-none ${
                        errors.deliveryAddress
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-[#E4EAE1] focus:border-[#287A48]'
                      }`}
                    />
                    {errors.deliveryAddress && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.deliveryAddress.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                      Special Delivery Instructions (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Leave with building security, or call upon arrival"
                      {...register('notes')}
                      className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] text-sm bg-[#FFF9EF]/20 focus:outline-none focus:border-[#287A48]"
                    />
                  </div>
                </div>

                {/* Payment Method Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-4">
                  <div className="flex items-center space-x-2.5 pb-3 border-b border-[#E4EAE1]">
                    <div className="w-8 h-8 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h2 className="font-heading font-bold text-base text-[#303631]">
                      3. Payment Method
                    </h2>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F1F5EF] border-2 border-[#287A48] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full bg-[#287A48] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-[#303631]">Cash on Delivery (COD)</p>
                        <p className="text-xs text-[#6B726C]">Pay cash or bKash/Nagad when your bowl arrives</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#287A48] uppercase tracking-wide bg-white px-3 py-1 rounded-full border border-[#287A48]/30">
                      Standard
                    </span>
                  </div>
                </div>

              </div>

              {/* Right Column: Order Review & Submit Button */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E4EAE1]">
                  <h3 className="font-heading font-bold text-base text-[#303631]">
                    Order Summary
                  </h3>
                  <span className="text-xs font-bold text-[#287A48]">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Items preview */}
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center space-x-3">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F1F5EF] shrink-0 border border-[#E4EAE1]">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#303631]">
                            {item.quantity}x {item.name}
                          </p>
                          {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                            <p className="text-[10px] text-[#287A48]">
                              + {item.selectedAddOns.map((a) => a.name).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-[#303631] shrink-0">
                        ৳{item.totalItemPrice}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing Table */}
                <div className="space-y-2.5 pt-4 border-t border-[#E4EAE1] text-sm">
                  <div className="flex justify-between text-[#6B726C]">
                    <span>Items Subtotal</span>
                    <span className="font-bold text-[#303631]">৳{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-[#6B726C]">
                    <span>Delivery ({selectedArea.name})</span>
                    <span className="font-bold text-[#303631]">৳{deliveryFee}</span>
                  </div>

                  <div className="border-t border-[#E4EAE1] pt-3 flex justify-between items-baseline font-black text-lg text-[#303631]">
                    <span>Total Amount</span>
                    <span className="font-heading text-2xl text-[#287A48]">৳{grandTotal}</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Confirming Order...</span>
                    </div>
                  ) : (
                    <span>Confirm Order (৳{grandTotal})</span>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#6B726C]">
                  By clicking Confirm Order, you agree to receive order notifications via SMS / phone call.
                </p>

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
