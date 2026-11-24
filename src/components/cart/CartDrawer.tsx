'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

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

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFF9EF] shadow-2xl flex flex-col border-l border-[#E4EAE1]">
          {/* Header */}
          <div className="px-6 py-5 bg-white border-b border-[#E4EAE1] flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-[#F1F5EF] rounded-full text-[#287A48]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#303631] font-heading">Your Cart</h2>
                <p className="text-xs text-[#6B726C]">{totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected</p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-[#6B726C] hover:text-[#303631] hover:bg-[#F1F5EF] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48] mb-4">
                  <ShoppingBag className="w-10 h-10 opacity-60" />
                </div>
                <h3 className="text-lg font-bold text-[#303631] mb-1">Your cart is empty</h3>
                <p className="text-sm text-[#6B726C] max-w-xs mb-6">
                  Fill your day with healthy energy! Explore our chef-crafted bowls and wholesome snacks.
                </p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 rounded-full bg-[#287A48] text-white font-semibold text-sm hover:bg-[#21663c] transition-colors shadow-sm"
                >
                  Explore Wholesome Menu
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-[#E4EAE1] shadow-xs flex gap-3 transition-all hover:border-[#287A48]/40"
                >
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F1F5EF] shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-[#303631] leading-tight">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#6B726C] hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Selected Add-ons */}
                      {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.selectedAddOns.map((addon) => (
                            <span
                              key={addon.id}
                              className="text-[10px] bg-[#F1F5EF] text-[#287A48] font-semibold px-2 py-0.5 rounded-full"
                            >
                              + {addon.name} (৳{addon.price})
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-1.5 border border-[#E4EAE1] rounded-full p-1 bg-[#F1F5EF]/50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors text-xs font-bold shadow-xs cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#303631]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors text-xs font-bold shadow-xs cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total for item */}
                      <span className="font-extrabold text-[#287A48] text-sm">
                        ৳{item.totalItemPrice}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#E4EAE1] space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#6B726C]">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#303631]">৳{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#6B726C] text-xs">
                  <span>Delivery (Uttara)</span>
                  <span className="text-[#287A48] font-semibold">Calculated at checkout</span>
                </div>
                <div className="border-t border-[#E4EAE1] pt-2 flex justify-between font-extrabold text-base text-[#303631]">
                  <span>Estimated Total</span>
                  <span className="text-[#287A48] text-lg">৳{subtotal}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-center transition-all shadow-md active:scale-98"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex justify-between items-center pt-1 text-xs">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="text-[#6B726C] hover:text-[#287A48] underline font-medium"
                  >
                    View Full Cart Page
                  </Link>
                  <button
                    onClick={closeCart}
                    className="text-[#6B726C] hover:text-[#303631] font-medium"
                  >
                    Continue Shopping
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
