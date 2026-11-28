'use client';

import React, { useEffect, useState } from 'react';
import { Settings, Save, Check, Phone, MapPin, Clock, ShieldCheck, Mail, Send, Bell, AlertCircle, Truck } from 'lucide-react';
import { StoreSettings } from '@/types/database';
import { getStoreSettings, updateStoreSettings } from '@/lib/supabase/service';
import { isStoreDeliveryFree } from '@/lib/delivery';

interface EmailProviderStatus {
  configured: boolean;
  provider: 'resend' | 'gmail-smtp' | 'unconfigured';
  notificationEmail: string;
  enabled: boolean;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailProviderStatus | null>(null);
  const [sendingTest, setSendingTest] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [lastPaidFee, setLastPaidFee] = useState<number>(60);

  useEffect(() => {
    async function load() {
      try {
        const [data, statusRes] = await Promise.all([
          getStoreSettings(),
          fetch('/api/test-email').then((r) => (r.ok ? r.json() : null)).catch(() => null),
        ]);
        if (data.delivery_rules.default_fee > 0) {
          setLastPaidFee(data.delivery_rules.default_fee);
        }
        setSettings({
          ...data,
          brand_info: {
            ...data.brand_info,
            notification_email: data.brand_info.notification_email || 'rakibul122601@gmail.com',
            email_notifications_enabled: data.brand_info.email_notifications_enabled ?? true,
          },
          delivery_rules: {
            ...data.delivery_rules,
            is_free_delivery: Boolean(
              data.delivery_rules.is_free_delivery || data.delivery_rules.default_fee <= 0
            ),
          },
        });
        if (statusRes) {
          setEmailStatus(statusRes);
        }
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

  const handleSendTestEmail = async () => {
    if (!settings) return;
    const recipient = settings.brand_info.notification_email?.trim() || 'rakibul122601@gmail.com';
    setSendingTest(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: recipient }),
      });
      const data = await res.json();
      if (data.sent) {
        setTestResult({
          ok: true,
          message: `Test email sent to ${data.recipient} via ${data.provider === 'resend' ? 'Resend' : 'Gmail SMTP'}!`,
        });
      } else {
        setTestResult({
          ok: false,
          message: data.error || 'Email delivery failed. Please check Vercel environment variables.',
        });
      }
    } catch (err) {
      setTestResult({
        ok: false,
        message: err instanceof Error ? err.message : 'Failed to reach /api/test-email',
      });
    } finally {
      setSendingTest(false);
    }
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

        {/* Order Email Notifications */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E4EAE1]">
            <h2 className="font-heading font-bold text-base text-[#303631] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#287A48]" />
              Order Email Notifications
            </h2>
            {emailStatus && (
              <span
                className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                  emailStatus.configured
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {emailStatus.configured
                  ? emailStatus.provider === 'resend'
                    ? 'Resend API Active'
                    : 'Gmail SMTP Active'
                  : 'Provider Secret Needed in Vercel'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-end">
            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Notification Recipient Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={settings.brand_info.notification_email ?? 'rakibul122601@gmail.com'}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_info: { ...settings.brand_info, notification_email: e.target.value },
                    })
                  }
                  placeholder="rakibul122601@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4EAE1] text-sm text-[#303631] focus:outline-none focus:border-[#287A48]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F6F8F5] px-4 py-2.5 rounded-xl border border-[#E4EAE1]">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.brand_info.email_notifications_enabled !== false}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_info: {
                        ...settings.brand_info,
                        email_notifications_enabled: e.target.checked,
                      },
                    })
                  }
                  className="w-4 h-4 accent-[#287A48] rounded cursor-pointer"
                />
                <span className="font-bold text-[#303631] text-xs">
                  Send email on every new order
                </span>
              </label>

              <button
                type="button"
                disabled={sendingTest}
                onClick={handleSendTestEmail}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#EAF3EA] text-[#287A48] border border-[#287A48]/30 font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {sendingTest ? 'Sending...' : 'Send Test Email'}
              </button>
            </div>
          </div>

          {testResult && (
            <div
              className={`rounded-2xl px-4 py-3 text-xs font-medium flex items-start gap-2 border ${
                testResult.ok
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border-amber-200'
              }`}
            >
              {testResult.ok ? (
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {emailStatus && !emailStatus.configured && (
            <p className="text-[11px] text-[#6B726C] leading-relaxed">
              To deliver real emails from production, add either{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#F6F8F5] text-[#303631] font-mono">
                GMAIL_APP_PASSWORD
              </code>{' '}
              (with{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#F6F8F5] text-[#303631] font-mono">
                GMAIL_USER=rakibul122601@gmail.com
              </code>
              ) or{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#F6F8F5] text-[#303631] font-mono">
                RESEND_API_KEY
              </code>{' '}
              in your Vercel Project Environment Variables and redeploy.
            </p>
          )}
        </div>

        {/* Delivery Rules */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4EAE1]">
            <h2 className="font-heading font-bold text-base text-[#303631] flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#287A48]" />
              Delivery Pricing Rules
            </h2>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${
                isStoreDeliveryFree(settings.delivery_rules)
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-[#F6F8F5] text-[#287A48] border-[#E4EAE1]'
              }`}
            >
              {isStoreDeliveryFree(settings.delivery_rules)
                ? 'Storefront Shows: Free Delivery'
                : `Storefront Shows: ৳${settings.delivery_rules.default_fee}`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const restoredFee =
                  settings.delivery_rules.default_fee > 0
                    ? settings.delivery_rules.default_fee
                    : lastPaidFee > 0
                      ? lastPaidFee
                      : 60;
                setSettings({
                  ...settings,
                  delivery_rules: {
                    ...settings.delivery_rules,
                    is_free_delivery: false,
                    default_fee: restoredFee,
                  },
                });
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                !isStoreDeliveryFree(settings.delivery_rules)
                  ? 'bg-[#287A48] text-white border-[#287A48] shadow-xs'
                  : 'bg-[#F6F8F5] text-[#303631] border-[#E4EAE1] hover:border-[#287A48]/40'
              }`}
            >
              Set Delivery Charge (৳)
            </button>
            <button
              type="button"
              onClick={() => {
                if (settings.delivery_rules.default_fee > 0) {
                  setLastPaidFee(settings.delivery_rules.default_fee);
                }
                setSettings({
                  ...settings,
                  delivery_rules: {
                    ...settings.delivery_rules,
                    is_free_delivery: true,
                    default_fee: 0,
                  },
                });
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                isStoreDeliveryFree(settings.delivery_rules)
                  ? 'bg-[#287A48] text-white border-[#287A48] shadow-xs'
                  : 'bg-[#F6F8F5] text-[#303631] border-[#E4EAE1] hover:border-[#287A48]/40'
              }`}
            >
              Free Delivery (৳0)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Delivery Charge Amount (৳)
              </label>
              <input
                type="number"
                min={0}
                value={settings.delivery_rules.default_fee}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value) || 0);
                  if (val > 0) {
                    setLastPaidFee(val);
                  }
                  setSettings({
                    ...settings,
                    delivery_rules: {
                      ...settings.delivery_rules,
                      default_fee: val,
                      is_free_delivery: val === 0,
                    },
                  });
                }}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#287A48] focus:outline-none focus:border-[#287A48]"
              />
              <p className="text-[11px] text-[#6B726C] mt-1">
                Set 0 to show Free delivery, or any amount (e.g. 50, 60).
              </p>
            </div>

            <div>
              <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                Free Delivery Above (৳)
              </label>
              <input
                type="number"
                min={0}
                value={settings.delivery_rules.free_delivery_above}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    delivery_rules: {
                      ...settings.delivery_rules,
                      free_delivery_above: Math.max(0, Number(e.target.value) || 0),
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] font-bold text-sm text-[#287A48] focus:outline-none focus:border-[#287A48]"
              />
              <p className="text-[11px] text-[#6B726C] mt-1">
                Set 0 to always charge the delivery fee above.
              </p>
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

          <div className="bg-[#F6F8F5] border border-[#E4EAE1] rounded-2xl px-4 py-3 text-xs text-[#303631]">
            {isStoreDeliveryFree(settings.delivery_rules) ? (
              <span>
                Customers will see <strong>Free</strong> (ফ্রি) in Cart &amp; Checkout and ৳0 will be added to orders.
              </span>
            ) : (
              <span>
                Customers will see <strong>৳{settings.delivery_rules.default_fee}</strong> in Cart &amp; Checkout and{' '}
                <strong>৳{settings.delivery_rules.default_fee}</strong> will be added to their total
                {settings.delivery_rules.free_delivery_above > 0
                  ? ` (becomes Free for orders ৳${settings.delivery_rules.free_delivery_above}+).`
                  : '.'}
              </span>
            )}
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
