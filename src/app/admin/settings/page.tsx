'use client';

import React, { useEffect, useState } from 'react';
import { Settings, Save, Check, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { StoreSettings } from '@/types/database';
import { getStoreSettings, updateStoreSettings } from '@/lib/supabase/service';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getStoreSettings();
        setSettings(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await updateStoreSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (loading || !settings) {
    return <div className="py-20 text-center text-xs text-[#6B726C]">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Store &amp; Delivery Settings
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            Update contact information, social links, kitchen hours, and delivery fees.
          </p>
        </div>
        {saved && (
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5">
            <Check className="w-4 h-4" /> Changes saved successfully!
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Brand Information */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-4">
          <h2 className="font-heading font-bold text-base text-[#303631] pb-2 border-b border-[#E4EAE1]">
            Brand Identity &amp; Contact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={settings.brand_info.name}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, name: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Brand Tagline
              </label>
              <input
                type="text"
                value={settings.brand_info.tagline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, tagline: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Order Hotline Phone
              </label>
              <input
                type="text"
                value={settings.brand_info.phone}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, phone: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                WhatsApp Hotline
              </label>
              <input
                type="text"
                value={settings.brand_info.whatsapp}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, whatsapp: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Kitchen Address (Uttara, Dhaka)
              </label>
              <input
                type="text"
                value={settings.brand_info.address}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, address: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Instagram URL
              </label>
              <input
                type="text"
                value={settings.brand_info.instagram}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, instagram: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Kitchen Operating Hours
              </label>
              <input
                type="text"
                value={settings.brand_info.opening_hours}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    brand_info: { ...settings.brand_info, opening_hours: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>
          </div>
        </div>

        {/* Delivery Rules */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-4">
          <h2 className="font-heading font-bold text-base text-[#303631] pb-2 border-b border-[#E4EAE1]">
            Delivery Pricing Rules
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Default Delivery Fee (৳)
              </label>
              <input
                type="number"
                value={settings.delivery_rules.default_fee}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    delivery_rules: {
                      ...settings.delivery_rules,
                      default_fee: Number(e.target.value),
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#287A48] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Free Delivery Above (৳)
              </label>
              <input
                type="number"
                value={settings.delivery_rules.free_delivery_above}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    delivery_rules: {
                      ...settings.delivery_rules,
                      free_delivery_above: Number(e.target.value),
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#287A48] focus:outline-none focus:border-[#287A48]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Delivery Service Area
              </label>
              <input
                type="text"
                value={settings.delivery_rules.service_area}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    delivery_rules: {
                      ...settings.delivery_rules,
                      service_area: e.target.value,
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-sm transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Store Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
}
