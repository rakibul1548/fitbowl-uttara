'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  MapPin, 
  ShieldCheck 
} from 'lucide-react';
import { INITIAL_DELIVERY_AREAS } from '@/lib/supabase/service';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, subtotal, totalItemsCount } = useCart();
  const [selectedAreaId, setSelectedAreaId] = useState(INITIAL_DELIVERY_AREAS[1].id); // default sector 8-14

  const selectedArea = INITIAL_DELIVERY_AREAS.find((a) => a.id === selectedAreaId) || INITIAL_DELIVERY_AREAS[0];
  const deliveryFee = items.length > 0 ? selectedArea.delivery_fee : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />

      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#303631] font-heading">
              Your Shopping Cart
            </h1>
            <p className="text-sm text-[#6B726C] mt-1">
              Review your fresh selections before continuing to checkout.
            </p>
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 border border-[#E4EAE1] text-center max-w-lg mx-auto shadow-sm">
              <div className="w-20 h-20 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48] mx-auto mb-4">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold text-[#303631] mb-2 font-heading">
                Your cart is currently empty
              </h2>
              <p className="text-sm text-[#6B726C] mb-6">
                Discover our signature Chia Seed Fruit Bowl, Dates Power Muesli Bowl, Fit Energy Ball, and Chickpea Protein Bowl.
              </p>
              <Link
                href="/menu"
                className="inline-flex items-center px-7 py-3 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-sm shadow-md transition-all"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Explore Wholesome Menu
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Cart Items List */}
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E4EAE1]">
                  <span className="font-bold text-sm text-[#303631]">
                    Items in your order ({totalItemsCount})
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-[#FFF9EF]/40 border border-[#E4EAE1] gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#F1F5EF] shrink-0 border border-[#E4EAE1]">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-base text-[#303631]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#287A48] font-bold mt-0.5">
                            ৳{item.price} each
                          </p>
                          {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {item.selectedAddOns.map((addon) => (
                                <span
                                  key={addon.id}
                                  className="text-[10px] bg-[#F1F5EF] text-[#287A48] px-2 py-0.5 rounded-full font-semibold"
                                >
                                  + {addon.name} (৳{addon.price})
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls & Delete */}
                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                        <div className="flex items-center space-x-2 border border-[#E4EAE1] rounded-full p-1 bg-white">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-[#303631]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-heading font-black text-base text-[#287A48] min-w-16 text-right">
                          ৳{item.totalItemPrice}
                        </span>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-[#6B726C] hover:text-red-500 transition-colors"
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
                    className="inline-flex items-center text-xs font-bold text-[#287A48] hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Add more items from menu
                  </Link>
                </div>
              </div>

              {/* Right Column: Order Summary & Delivery Area */}
              <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-6">
                <h2 className="font-heading font-bold text-lg text-[#303631]">
                  Order Summary
                </h2>

                {/* Delivery Sector Picker */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide">
                    Delivery Sector (Uttara, Dhaka)
                  </label>
                  <select
                    value={selectedAreaId}
                    onChange={(e) => setSelectedAreaId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] bg-[#FFF9EF]/40 text-sm font-semibold text-[#303631] focus:outline-none focus:border-[#287A48]"
                  >
                    {INITIAL_DELIVERY_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name} (৳{area.delivery_fee} • ~{area.estimated_delivery_minutes}m)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Calculations */}
                <div className="space-y-3 pt-3 border-t border-[#E4EAE1] text-sm">
                  <div className="flex justify-between text-[#6B726C]">
                    <span>Items Subtotal</span>
                    <span className="font-bold text-[#303631]">৳{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-[#6B726C]">
                    <span>Delivery Charge ({selectedArea.name})</span>
                    <span className="font-bold text-[#303631]">৳{deliveryFee}</span>
                  </div>

                  <div className="border-t border-[#E4EAE1] pt-3 flex justify-between items-baseline font-black text-lg text-[#303631]">
                    <span>Grand Total</span>
                    <span className="font-heading text-2xl text-[#287A48]">৳{grandTotal}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg active:scale-98"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="p-3 bg-[#F1F5EF] rounded-2xl flex items-center space-x-2.5 text-xs text-[#287A48] font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Cash on Delivery available across all Uttara Sectors</span>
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
