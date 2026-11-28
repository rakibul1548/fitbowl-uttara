'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Product, ProductVariant, ProductAddOn } from '@/types/database';
import { getProducts, updateProduct } from '@/lib/supabase/service';
import { 
  UtensilsCrossed, 
  Edit2, 
  Check, 
  X, 
  Plus, 
  Sparkles, 
  Eye, 
  EyeOff, 
  DollarSign, 
  AlertCircle 
} from 'lucide-react';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for modal
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editVariants, setEditVariants] = useState<ProductVariant[]>([]);
  const [editAddOns, setEditAddOns] = useState<ProductAddOn[]>([]);
  const [editShortDesc, setEditShortDesc] = useState('');
  const [editFullDesc, setEditFullDesc] = useState('');
  const [editIngredients, setEditIngredients] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editIsAvailable, setEditIsAvailable] = useState(true);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setEditPrice(prod.price);
    setEditVariants(prod.variants ? prod.variants.map((v) => ({ ...v })) : []);
    setEditAddOns(prod.add_ons ? prod.add_ons.map((a) => ({ ...a })) : []);
    setEditShortDesc(prod.short_description);
    setEditFullDesc(prod.full_description);
    setEditIngredients(prod.ingredients.join(', '));
    setEditImageUrl(prod.image_url);
    setEditIsAvailable(prod.is_available);
  };

  const handleToggleAvailability = async (prod: Product) => {
    const updated = { ...prod, is_available: !prod.is_available };
    await updateProduct(updated);
    loadProducts();
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const ingredientsList = editIngredients
      .split(',')
      .map((i) => i.trim())
      .filter((i) => i.length > 0);

    const updated: Product = {
      ...editingProduct,
      price: editVariants.length > 0 ? Number(editVariants[0].price) : Number(editPrice),
      variants: editVariants.length > 0 ? editVariants : undefined,
      add_ons: editAddOns.length > 0 ? editAddOns : undefined,
      short_description: editShortDesc,
      full_description: editFullDesc,
      ingredients: ingredientsList,
      image_url: editImageUrl,
      is_available: editIsAvailable,
    };

    await updateProduct(updated);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setEditingProduct(null);
    }, 1000);
    loadProducts();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Menu Products Management
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            Configure product pricing, ingredients, descriptions, and real-time availability.
          </p>
        </div>
        <div className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full w-fit">
          {products.length} Wholesome Products Active
        </div>
      </div>

      {/* Product Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-[#6B726C]">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-3xl p-6 border border-[#E4EAE1] shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="flex gap-4">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-[#F1F5EF] shrink-0 border border-[#E4EAE1]">
                  <Image
                    src={prod.image_url}
                    alt={prod.name}
                    fill
                    className="object-cover"
                  />
                  {!prod.is_available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[10px] font-bold uppercase tracking-wider">
                      Sold Out
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading font-bold text-base text-[#303631]">
                      {prod.name}
                    </h3>
                    <span className="font-heading font-black text-lg text-[#287A48]">
                      {prod.variants?.length
                        ? `৳${prod.variants[0].price}–৳${prod.variants[prod.variants.length - 1].price}`
                        : `৳${prod.price}`}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B726C] line-clamp-2">
                    {prod.short_description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {prod.ingredients.slice(0, 4).map((ing, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-[#F1F5EF] text-[#287A48] px-2 py-0.5 rounded-full font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                    {prod.ingredients.length > 4 && (
                      <span className="text-[10px] text-[#6B726C] px-1 py-0.5">
                        +{prod.ingredients.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-[#E4EAE1] flex items-center justify-between">
                <button
                  onClick={() => handleToggleAvailability(prod)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    prod.is_available
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-red-50 text-red-600 hover:bg-red-100'
                  }`}
                >
                  {prod.is_available ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Available</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Marked Sold Out</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => openEditModal(prod)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#E4EAE1] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#E4EAE1]">
              <div>
                <span className="text-[10px] font-bold text-[#6B726C] uppercase">Edit Product</span>
                <h3 className="font-heading font-black text-xl text-[#303631]">
                  {editingProduct.name}
                </h3>
              </div>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-2 text-[#6B726C] hover:text-[#303631] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {saveSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Product updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              
              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Product Price (৳ BDT) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="1"
                  value={editPrice}
                  onChange={(e) => setEditPrice(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#287A48] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              {editVariants.length > 0 && (
                <div className="space-y-2 p-3 rounded-xl bg-[#F1F5EF]">
                  <label className="block font-bold text-[#303631] uppercase tracking-wide">
                    Size Variants (৳ BDT)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {editVariants.map((variant, idx) => (
                      <div key={variant.id}>
                        <span className="block text-[10px] font-bold text-[#6B726C] mb-1">
                          {variant.name} Price
                        </span>
                        <input
                          type="number"
                          min="0"
                          value={variant.price}
                          onChange={(e) => {
                            const next = [...editVariants];
                            next[idx] = { ...next[idx], price: Number(e.target.value) };
                            setEditVariants(next);
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-bold text-[#287A48]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {editAddOns.length > 0 && (
                <div className="space-y-2 p-3 rounded-xl bg-[#FFF9EF]">
                  <label className="block font-bold text-[#303631] uppercase tracking-wide">
                    Add-ons (৳ BDT)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {editAddOns.map((addon, idx) => (
                      <div key={addon.id}>
                        <span className="block text-[10px] font-bold text-[#6B726C] mb-1">
                          + {addon.name}
                        </span>
                        <input
                          type="number"
                          min="0"
                          value={addon.price}
                          onChange={(e) => {
                            const next = [...editAddOns];
                            next[idx] = { ...next[idx], price: Number(e.target.value) };
                            setEditAddOns(next);
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-bold text-[#287A48]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Ingredients (comma separated) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editIngredients}
                  onChange={(e) => setEditIngredients(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
                <p className="text-[10px] text-[#6B726C] mt-1">
                  Separate each ingredient by comma, e.g. Soaked Chia Seeds, Milk, Dates
                </p>
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={editShortDesc}
                  onChange={(e) => setEditShortDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Full Editorial Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={editFullDesc}
                  onChange={(e) => setEditFullDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Image URL / Asset Path *
                </label>
                <input
                  type="text"
                  required
                  value={editImageUrl}
                  onChange={(e) => setEditImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-xl bg-[#F1F5EF]">
                <input
                  type="checkbox"
                  id="availCheck"
                  checked={editIsAvailable}
                  onChange={(e) => setEditIsAvailable(e.target.checked)}
                  className="w-4 h-4 text-[#287A48] rounded"
                />
                <label htmlFor="availCheck" className="font-bold text-[#303631] cursor-pointer">
                  Available for ordering (In Stock)
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2 rounded-full bg-[#F1F5EF] text-[#6B726C] font-bold hover:text-[#303631]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
