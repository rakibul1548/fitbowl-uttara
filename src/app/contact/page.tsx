'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { useLanguage } from '@/context/LanguageContext';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const { settings } = useStoreSettings();
  const info = settings.brand_info;
  const whatsappNumber = info.whatsapp?.replace(/[^0-9]/g, '') || '8801963957650';
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    sector: 'Sector 11',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />

      <main className="flex-1 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#173E26] font-serif tracking-tight">
              {t.contactPage.titleMain}{' '}
              <span className="italic font-normal text-[#226B3A]">{t.contactPage.titleAccent}</span>
            </h1>
            <p className="mt-3 text-base text-[#4E5A4F]">{t.contactPage.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-[#E6E2D6] shadow-xs space-y-6">
                <h2 className="text-xl font-bold font-heading text-[#173E26]">
                  FITBOWL – UTTARA
                </h2>

                <div className="space-y-5 text-sm text-[#173E26]">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">{t.contactPage.locationLabel}</p>
                      <p className="text-xs text-[#4E5A4F] mt-0.5">
                        {lang === 'bn' && info.address === 'Sector 11, Uttara, Dhaka 1230, Bangladesh'
                          ? t.contactPage.locationValue
                          : info.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">{t.contactPage.hotlineLabel}</p>
                      <p className="text-xs text-[#4E5A4F] mt-0.5">{info.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">{t.contactPage.emailLabel}</p>
                      <p className="text-xs text-[#4E5A4F] mt-0.5">{info.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">{t.contactPage.hoursLabel}</p>
                      <p className="text-xs text-[#4E5A4F] mt-0.5">
                        {lang === 'bn' && info.opening_hours === '8:00 AM – 10:00 PM Daily'
                          ? t.contactPage.hoursValue
                          : info.opening_hours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Hi%20FITBOWL,%20I%20would%20like%20to%20order`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all active:scale-98"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{t.contactPage.whatsappCta}</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#173E26] text-white rounded-3xl p-6 shadow-md">
                <h3 className="font-heading font-bold text-base text-[#A3CF45] mb-2">
                  {t.contactPage.coverageTitle}
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  {t.contactPage.coverageDesc}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#E6E2D6] shadow-xs">
              <h2 className="text-2xl font-bold font-heading text-[#173E26] mb-2">
                {t.contactPage.formTitle}
              </h2>
              <p className="text-xs text-[#4E5A4F] mb-8">{t.contactPage.formSubtitle}</p>

              {submitted ? (
                <div className="p-8 bg-[#E5F0DC]/60 rounded-2xl border border-[#226B3A]/30 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#226B3A] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#173E26]">{t.contactPage.successTitle}</h3>
                  <p className="text-xs text-[#4E5A4F] max-w-sm mx-auto">
                    {t.contactPage.successDesc}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', sector: 'Sector 11', message: '' });
                    }}
                    className="mt-4 px-6 py-2 rounded-full bg-[#226B3A] text-white text-xs font-bold"
                  >
                    {t.contactPage.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                        {t.contactPage.yourName}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t.contactPage.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] text-sm focus:outline-none focus:border-[#226B3A] bg-[#FAF6EC]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                        {t.contactPage.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder={t.contactPage.phonePlaceholder}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] text-sm focus:outline-none focus:border-[#226B3A] bg-[#FAF6EC]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                      {t.contactPage.sector}
                    </label>
                    <input
                      type="text"
                      placeholder={t.contactPage.sectorPlaceholder}
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] text-sm focus:outline-none focus:border-[#226B3A] bg-[#FAF6EC]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#173E26] uppercase tracking-wide mb-1.5">
                      {t.contactPage.message}
                    </label>
                    <textarea
                      rows={4}
                      placeholder={t.contactPage.messagePlaceholder}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E6E2D6] text-sm focus:outline-none focus:border-[#226B3A] bg-[#FAF6EC]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contactPage.sendButton}</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
