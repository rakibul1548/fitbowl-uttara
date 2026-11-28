'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Product, ProductVariant, ProductAddOn } from '@/types/database';
import { getProducts, updateProduct, createProduct, deleteProduct } from '@/lib/supabase/service';
import {
  Edit2,
  Check,
  X,
  Plus,
  Eye,
  EyeOff,
  Trash2,
  Star,
} from 'lucide-react';

const PRESET_IMAGES = [
  { label: 'Chia Bowl', url: '/images/food/chia-seed-bowl.jpg' },
  { label: 'Muesli Bowl', url: '/images/food/dates-muesli-bowl.jpg' },
  { label: 'Energy Ball', url: '/images/food/protein-balls.jpg' },
  { label: 'Chickpea Bowl', url: '/images/food/chickpea-salad.jpg' },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState<'edit' | 'create' | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for modal
  const [editName, setEditName] = useState('');
  const [editNameBn, setEditNameBn] = useState('');
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editVariants, setEditVariants] = useState<ProductVariant[]>([]);
  const [editAddOns, setEditAddOns] = useState<ProductAddOn[]>([]);
  const [editShortDesc, setEditShortDesc] = useState('');
  const [editShortDescBn, setEditShortDescBn] = useState('');
  const [editFullDesc, setEditFullDesc] = useState('');
  const [editIngredients, setEditIngredients] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editIsAvailable, setEditIsAvailable] = useState(true);
  const [editIsFeatured, setEditIsFeatured] = useState(true);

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
    setModalMode('edit');
    setEditingProduct(prod);
    setEditName(prod.name);
    setEditNameBn(prod.name_bn || '');
    setEditPrice(prod.price);
    setEditVariants(prod.variants ? prod.variants.map((v) => ({ ...v })) : []);
    setEditAddOns(prod.add_ons ? prod.add_ons.map((a) => ({ ...a })) : []);
    setEditShortDesc(prod.short_description);
    setEditShortDescBn(prod.short_description_bn || '');
    setEditFullDesc(prod.full_description);
    setEditIngredients(prod.ingredients.join(', '));
    setEditImageUrl(prod.image_url);
    setEditIsAvailable(prod.is_available);
    setEditIsFeatured(prod.is_featured !== false);
    setSaveSuccess(false);
  };

  const openCreateModal = () => {
    setModalMode('create');
    setEditingProduct(null);
    setEditName('');
    setEditNameBn('');
    setEditPrice(250);
    setEditVariants([]);
    setEditAddOns([]);
    setEditShortDesc('');
    setEditShortDescBn('');
    setEditFullDesc('');
    setEditIngredients('');
    setEditImageUrl('/images/food/chia-seed-bowl.jpg');
    setEditIsAvailable(true);
    setEditIsFeatured(true);
    setSaveSuccess(false);
  };

  const closeModal = () => {
    setModalMode(null);
    setEditingProduct(null);
    setSaveSuccess(false);
  };

  const handleToggleAvailability = async (prod: Product) => {
    const updated = { ...prod, is_available: !prod.is_available };
    await updateProduct(updated);
    loadProducts();
  };

  const handleDelete = async (prod: Product) => {
    if (!confirm(`Delete "${prod.name}" from your menu?`)) return;
    await deleteProduct(prod.id);
    loadProducts();
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    setSaving(true);

    const ingredientsList = editIngredients
      .split(',')
      .map((i) => i.trim())
      .filter((i) => i.length > 0);

    const cleanedVariants = editVariants
      .filter((v) => v.name.trim().length > 0)
      .map((v) => ({ ...v, name: v.name.trim(), price: Math.max(0, Number(v.price) || 0) }));

    const cleanedAddOns = editAddOns
      .filter((a) => a.name.trim().length > 0)
      .map((a) => ({ ...a, name: a.name.trim(), price: Math.max(0, Number(a.price) || 0) }));

    const resolvedPrice =
      cleanedVariants.length > 0
        ? Math.min(...cleanedVariants.map((v) => v.price))
        : Math.max(0, Number(editPrice) || 0);

    try {
      if (modalMode === 'create') {
        const slug = editName
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');

        await createProduct({
          name: editName.trim(),
          name_bn: editNameBn.trim() || undefined,
          slug: slug || `item-${Date.now()}`,
          price: resolvedPrice,
          variants: cleanedVariants.length > 0 ? cleanedVariants : undefined,
          add_ons: cleanedAddOns.length > 0 ? cleanedAddOns : undefined,
          short_description: editShortDesc.trim(),
          short_description_bn: editShortDescBn.trim() || undefined,
          full_description: editFullDesc.trim() || editShortDesc.trim(),
          ingredients: ingredientsList,
          image_url: editImageUrl.trim() || '/images/food/chia-seed-bowl.jpg',
          is_available: editIsAvailable,
          is_featured: editIsFeatured,
        });
      } else if (editingProduct) {
        const updated: Product = {
          ...editingProduct,
          name: editName.trim(),
          name_bn: editNameBn.trim() || undefined,
          price: resolvedPrice,
          variants: cleanedVariants.length > 0 ? cleanedVariants : undefined,
          add_ons: cleanedAddOns.length > 0 ? cleanedAddOns : undefined,
          short_description: editShortDesc.trim(),
          short_description_bn: editShortDescBn.trim() || undefined,
          full_description: editFullDesc.trim(),
          ingredients: ingredientsList,
          image_url: editImageUrl.trim() || '/images/food/chia-seed-bowl.jpg',
          is_available: editIsAvailable,
          is_featured: editIsFeatured,
        };
        await updateProduct(updated);
      }

      setSaveSuccess(true);
      await loadProducts();
      setTimeout(() => {
        closeModal();
      }, 700);
    } finally {
      setSaving(false);
    }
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
            Edit menu names, prices, variants, add-ons, ingredients, and live availability. Changes sync instantly to the store.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full">
            {products.length} Menu Items
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Menu Item</span>
          </button>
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
                    src={prod.image_url || '/images/food/chia-seed-bowl.jpg'}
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
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#303631]">
                        {prod.name}
                      </h3>
                      {prod.is_featured !== false && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#287A48] font-bold">
                          <Star className="w-2.5 h-2.5 fill-current" /> Shown on Homepage
                        </span>
                      )}
                    </div>
                    <span className="font-heading font-black text-lg text-[#287A48] shrink-0">
                      {prod.variants?.length
                        ? `৳${Math.min(...prod.variants.map((v) => v.price))}–৳${Math.max(...prod.variants.map((v) => v.price))}`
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
              <div className="pt-4 border-t border-[#E4EAE1] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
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

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDelete(prod)}
                    className="p-2 rounded-full text-[#6B726C] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    aria-label={`Delete ${prod.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(prod)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Create Product Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E4EAE1] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4EAE1]">
              <div>
                <span className="text-[10px] font-bold text-[#6B726C] uppercase">
                  {modalMode === 'create' ? 'New Menu Item' : 'Edit Product'}
                </span>
                <h3 className="font-heading font-black text-xl text-[#303631]">
                  {modalMode === 'create' ? 'Add Wholesome Item' : editingProduct?.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 text-[#6B726C] hover:text-[#303631] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {saveSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Saved &amp; synced to live store!</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                    Menu Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="e.g. Chia Seed Fruit Bowl"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                    Menu Name (Bangla - Optional)
                  </label>
                  <input
                    type="text"
                    value={editNameBn}
                    onChange={(e) => setEditNameBn(e.target.value)}
                    placeholder="যেমন: চিয়া সিড ফ্রুট বাউল"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
                  />
                </div>
              </div>

              {editVariants.length === 0 && (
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
              )}

              {/* Variants Editor */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#F1F5EF]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#303631] uppercase tracking-wide">
                    Size Variants (Optional)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditVariants([
                        ...editVariants,
                        { id: `var-${Date.now()}`, name: '', price: editPrice || 100 },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#287A48] border border-[#287A48]/30 font-bold text-[11px] hover:bg-[#EAF3EA] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Variant
                  </button>
                </div>

                {editVariants.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {editVariants.map((variant, idx) => (
                      <div key={variant.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Size name (e.g. Mini)"
                          value={variant.name}
                          onChange={(e) => {
                            const next = [...editVariants];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setEditVariants(next);
                          }}
                          className="col-span-6 px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-semibold text-[#303631]"
                        />
                        <input
                          type="number"
                          min="0"
                          placeholder="Price (৳)"
                          value={variant.price}
                          onChange={(e) => {
                            const next = [...editVariants];
                            next[idx] = { ...next[idx], price: Number(e.target.value) };
                            setEditVariants(next);
                          }}
                          className="col-span-4 px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-bold text-[#287A48]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditVariants(editVariants.filter((_, i) => i !== idx))
                          }
                          className="col-span-2 flex justify-center p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          aria-label="Remove variant"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add-ons Editor */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-[#FFF9EF] border border-[#E4EAE1]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#303631] uppercase tracking-wide">
                    Optional Add-ons
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditAddOns([
                        ...editAddOns,
                        { id: `addon-${Date.now()}`, name: '', price: 30, is_available: true },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#287A48] border border-[#287A48]/30 font-bold text-[11px] hover:bg-[#EAF3EA] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Add-on
                  </button>
                </div>

                {editAddOns.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {editAddOns.map((addon, idx) => (
                      <div key={addon.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Add-on (e.g. Chicken)"
                          value={addon.name}
                          onChange={(e) => {
                            const next = [...editAddOns];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setEditAddOns(next);
                          }}
                          className="col-span-6 px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-semibold text-[#303631]"
                        />
                        <input
                          type="number"
                          min="0"
                          placeholder="৳"
                          value={addon.price}
                          onChange={(e) => {
                            const next = [...editAddOns];
                            next[idx] = { ...next[idx], price: Number(e.target.value) };
                            setEditAddOns(next);
                          }}
                          className="col-span-4 px-3 py-2 rounded-lg border border-[#E4EAE1] bg-white font-bold text-[#287A48]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditAddOns(editAddOns.filter((_, i) => i !== idx))
                          }
                          className="col-span-2 flex justify-center p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          aria-label="Remove add-on"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Ingredients (comma separated) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editIngredients}
                  onChange={(e) => setEditIngredients(e.target.value)}
                  placeholder="Soaked Chia Seeds, Milk, Dates, Nuts"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                    Short Description (EN) *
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
                    Short Description (BN - Optional)
                  </label>
                  <input
                    type="text"
                    value={editShortDescBn}
                    onChange={(e) => setEditShortDescBn(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Full Editorial Description
                </label>
                <textarea
                  rows={3}
                  value={editFullDesc}
                  onChange={(e) => setEditFullDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-[#303631] uppercase tracking-wide">
                  Image URL / Asset Path *
                </label>
                <input
                  type="text"
                  required
                  value={editImageUrl}
                  onChange={(e) => setEditImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setEditImageUrl(preset.url)}
                      className={`text-[10px] px-2.5 py-1 rounded-full border cursor-pointer ${
                        editImageUrl === preset.url
                          ? 'bg-[#287A48] text-white border-[#287A48] font-bold'
                          : 'bg-[#F6F8F5] text-[#303631] border-[#E4EAE1]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center space-x-3 p-3 rounded-xl bg-[#F1F5EF] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editIsAvailable}
                    onChange={(e) => setEditIsAvailable(e.target.checked)}
                    className="w-4 h-4 accent-[#287A48] rounded"
                  />
                  <span className="font-bold text-[#303631]">Available (In Stock)</span>
                </label>

                <label className="flex items-center space-x-3 p-3 rounded-xl bg-[#F1F5EF] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editIsFeatured}
                    onChange={(e) => setEditIsFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#287A48] rounded"
                  />
                  <span className="font-bold text-[#303631]">Show on Homepage</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 rounded-full bg-[#F1F5EF] text-[#6B726C] font-bold hover:text-[#303631] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : modalMode === 'create' ? 'Add Menu Item' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
