'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, ProductVariant, CartItem, CartItemAddOn } from '@/types/database';

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    selectedAddOns?: CartItemAddOn[],
    selectedVariant?: ProductVariant | null
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  totalItemsCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'fitbowl_cart_items_v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not load cart from localStorage:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.warn('Could not save cart to localStorage:', e);
      }
    }
  }, [items, isLoaded]);

  const addToCart = (
    product: Product,
    quantity: number = 1,
    selectedAddOns: CartItemAddOn[] = [],
    selectedVariant: ProductVariant | null = null
  ) => {
    const resolvedVariant = selectedVariant || product.variants?.[0] || null;
    const addOnsKey = selectedAddOns
      .map((a) => a.id)
      .sort()
      .join('-');
    const variantKey = resolvedVariant?.id || 'default';
    const cartItemId = `${product.id}_${variantKey}_${addOnsKey || 'none'}`;

    const basePrice = resolvedVariant ? Number(resolvedVariant.price) : Number(product.price);
    const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + Number(a.price), 0);
    const unitPrice = basePrice + addOnsTotal;
    const displayName = resolvedVariant ? `${product.name} (${resolvedVariant.name})` : product.name;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId
            ? {
                ...item,
                quantity: item.quantity + quantity,
                totalItemPrice: (item.quantity + quantity) * unitPrice,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id,
          variantId: resolvedVariant?.id,
          variantName: resolvedVariant?.name,
          name: displayName,
          slug: product.slug,
          price: unitPrice,
          imageUrl: product.image_url,
          quantity,
          selectedAddOns,
          totalItemPrice: quantity * unitPrice,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === cartItemId
          ? {
              ...item,
              quantity: newQty,
              totalItemPrice: newQty * item.price,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.totalItemPrice, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        totalItemsCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
