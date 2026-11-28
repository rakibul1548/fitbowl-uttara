'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import ProductCard from '@/components/ui/ProductCard';
import { Product, ProductAddOn, ProductVariant } from '@/types/database';
import { getProductBySlug, getProducts } from '@/lib/supabase/service';
import { useCart } from '@/context/CartContext';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Check, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Leaf, 
  Clock, 
  Sparkles,
  MapPin
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<ProductAddOn[]>([]);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [prod, list] = await Promise.all([
          getProductBySlug(resolvedParams.slug),
          getProducts(),
        ]);
        setProduct(prod);
        setSelectedVariant(prod?.variants?.[0] || null);
        setAllProducts(list);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
        <Header />
        <div className="flex-1 flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#287A48]" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
        <Header />
        <div className="flex-1 max-w-xl mx-auto text-center py-24 px-4">
          <div className="w-16 h-16 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#287A48] mx-auto mb-4">
            <Leaf className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-[#303631] mb-2">Item Not Found</h2>
          <p className="text-sm text-[#6B726C] mb-6">
            The wholesome bowl or snack you are looking for is either unavailable or has moved.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center px-6 py-3 rounded-full bg-[#287A48] text-white text-sm font-bold shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Full Menu
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const toggleAddOn = (addon: ProductAddOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) {
        return prev.filter((a) => a.id !== addon.id);
      }
      return [...prev, addon];
    });
  };

  const basePrice = selectedVariant ? Number(selectedVariant.price) : Number(product.price);
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + Number(a.price), 0);
  const unitPrice = basePrice + addOnsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(
      product,
      quantity,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
      selectedVariant
    );
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleOrderNow = () => {
    addToCart(
      product,
      quantity,
      selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
      selectedVariant
    );
    router.push('/checkout');
  };

  const otherProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />

      <main className="flex-1 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb / Back Link */}
          <div className="mb-8">
            <Link
              href="/menu"
              className="inline-flex items-center text-sm font-bold text-[#6B726C] hover:text-[#287A48] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              <span>Back to Menu</span>
            </Link>
          </div>

          {/* Product Detail Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start bg-white rounded-3xl lg:rounded-[40px] p-6 sm:p-10 lg:p-12 border border-[#E4EAE1] shadow-sm">
            
            {/* Left: Product Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-[#F1F5EF] border border-[#E4EAE1] shadow-xs">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-4 left-4 bg-[#1E5638] text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-full shadow-md">
                  Fresh Daily
                </span>
              </div>

              {/* Delivery notice */}
              <div className="mt-5 p-4 rounded-2xl bg-[#F1F5EF] border border-[#287A48]/15 flex items-center space-x-3 text-xs text-[#303631]">
                <MapPin className="w-5 h-5 text-[#287A48] shrink-0" />
                <span>
                  Delivering fast to all sectors in <strong>Uttara, Dhaka</strong>. Prepared fresh upon order placement.
                </span>
              </div>
            </div>

            {/* Right: Details, Ingredients, Add-ons & CTA */}
            <div className="lg:col-span-6 flex flex-col space-y-6">
              
              <div>
                <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#287A48] uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Wholesome Nutrition</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#303631] font-heading tracking-tight leading-tight">
                  {product.name}
                </h1>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-heading font-black text-3xl text-[#287A48]">
                    ৳{unitPrice}
                  </span>
                  <span className="text-xs text-[#6B726C]">BDT (Bangladeshi Taka)</span>
                </div>
              </div>

              {/* Full Description */}
              <p className="text-sm sm:text-base text-[#6B726C] leading-relaxed">
                {product.full_description}
              </p>

              {/* Size / Variant Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#F1F5EF] border border-[#E4EAE1] space-y-3">
                  <h3 className="text-xs font-extrabold text-[#303631] uppercase tracking-wider">
                    Select Size / Variant:
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {product.variants.map((variant) => {
                      const isSelected = selectedVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#287A48] text-white border-[#287A48] shadow-sm'
                              : 'bg-white text-[#303631] border-[#E4EAE1] hover:border-[#287A48]'
                          }`}
                        >
                          <span className="text-sm font-bold">{variant.name}</span>
                          <span className={`text-sm font-extrabold ${isSelected ? 'text-[#A3CF45]' : 'text-[#287A48]'}`}>
                            ৳{variant.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Ingredients List Badges */}
              <div>
                <h3 className="text-xs font-extrabold text-[#303631] uppercase tracking-wider mb-3">
                  Ingredients:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center text-xs font-medium bg-[#F1F5EF] text-[#287A48] px-3 py-1.5 rounded-full border border-[#E4EAE1]"
                    >
                      <Leaf className="w-3 h-3 mr-1 text-[#287A48]" />
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              {product.add_ons && product.add_ons.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FFF9EF] border border-[#E4EAE1] space-y-3">
                  <h3 className="text-xs font-extrabold text-[#303631] uppercase tracking-wider">
                    Optional Add-on:
                  </h3>
                  <div className="space-y-2">
                    {product.add_ons.map((addon) => {
                      const isChecked = selectedAddOns.some((a) => a.id === addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-white border-[#287A48] shadow-xs'
                              : 'bg-white/60 border-[#E4EAE1] hover:border-[#287A48]/50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleAddOn(addon)}
                              className="w-4 h-4 text-[#287A48] rounded focus:ring-[#287A48]"
                            />
                            <span className="text-sm font-bold text-[#303631]">{addon.name}</span>
                          </div>
                          <span className="text-sm font-extrabold text-[#287A48]">
                            +৳{addon.price}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Controls & Live Total */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#6B726C] block mb-1.5 uppercase">Quantity</span>
                  <div className="flex items-center space-x-2 border border-[#E4EAE1] rounded-full p-1 bg-[#F1F5EF]/60">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors font-bold shadow-xs cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-[#303631]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#303631] hover:bg-[#287A48] hover:text-white transition-colors font-bold shadow-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-[#6B726C] block mb-1 uppercase">Total Price</span>
                  <span className="font-heading font-black text-2xl sm:text-3xl text-[#287A48]">
                    ৳{totalPrice}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-sm transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-[#A3CF45]" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleOrderNow}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#A3CF45] hover:bg-[#92bc39] text-[#1E5638] font-black text-sm uppercase tracking-wide transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Order Now</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-[#E4EAE1] grid grid-cols-3 gap-2 text-center text-[11px] text-[#6B726C]">
                <div className="p-2 bg-[#F1F5EF] rounded-xl">
                  <span className="block font-bold text-[#303631]">100% Wholesome</span>
                  <span>No preservatives</span>
                </div>
                <div className="p-2 bg-[#F1F5EF] rounded-xl">
                  <span className="block font-bold text-[#303631]">Uttara Delivery</span>
                  <span>30-45 mins</span>
                </div>
                <div className="p-2 bg-[#F1F5EF] rounded-xl">
                  <span className="block font-bold text-[#303631]">Cash on Delivery</span>
                  <span>Pay at doorstep</span>
                </div>
              </div>

            </div>

          </div>

          {/* Related Dishes */}
          {otherProducts.length > 0 && (
            <div className="mt-20">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#303631] font-heading">
                  More Wholesome Favorites
                </h2>
                <p className="text-sm text-[#6B726C] mt-1">
                  Complete your order with another fresh bowl or snack
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {otherProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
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
