'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, ChevronRight, MessageCircle, ShieldCheck, Check } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { useProducts } from '@/hooks/useProducts';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProduct } from '@/lib/i18n/translations';

export default function Footer() {
  const { lang, t } = useLanguage();
  const { settings } = useStoreSettings();
  const { products } = useProducts();
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const info = settings.brand_info;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribed(true);
    setEmailInput('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer id="contact" className="bg-[#173E26] text-white pt-12 pb-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          
          <div className="lg:col-span-3 space-y-3.5">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#A3CF45]/40">
                <Image
                  src="/images/fitbowl-logo.jpg"
                  alt="FITBOWL – UTTARA"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-black text-lg text-white">
                  FIT<span className="text-[#A3CF45]">BOWL</span>
                </span>
                <span className="text-[8.5px] font-bold tracking-[0.2em] text-white/75 uppercase mt-1">
                  — {t.nav.tagline} —
                </span>
              </div>
            </Link>

            <p className="text-xs font-semibold tracking-wide text-white/85">
              {t.footer.tagline}
            </p>

            <div className="flex items-center space-x-2.5 pt-1">
              <a
                href={info?.facebook || 'https://www.facebook.com/profile.php?id=61597017623965'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white text-[#173E26] hover:bg-[#A3CF45] transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={info?.instagram || 'https://instagram.com/fitbowl.uttara'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white text-[#173E26] hover:bg-[#A3CF45] transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${info?.whatsapp?.replace(/[^0-9]/g, '') || '8801711234567'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white text-[#173E26] hover:bg-[#A3CF45] transition-colors flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-1.5 text-xs text-white/75">
              <li><Link href="/" className="hover:text-[#A3CF45]">{t.nav.home}</Link></li>
              <li><Link href="/about" className="hover:text-[#A3CF45]">{t.nav.about}</Link></li>
              <li><Link href="/menu" className="hover:text-[#A3CF45]">{t.nav.menu}</Link></li>
              <li><Link href="/#reviews" className="hover:text-[#A3CF45]">{t.nav.reviews}</Link></li>
              <li><Link href="/contact" className="hover:text-[#A3CF45]">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs text-white">{t.footer.ourMenu}</h4>
            <ul className="space-y-1.5 text-xs text-white/75">
              {products.length > 0 ? (
                products.slice(0, 6).map((prod) => (
                  <li key={prod.id}>
                    <Link href={`/menu/${prod.slug}`} className="hover:text-[#A3CF45]">
                      {getLocalizedProduct(prod, lang).name}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link href="/menu/chia-seed-fruit-bowl" className="hover:text-[#A3CF45]">
                      {lang === 'bn' ? 'চিয়া সিড ফ্রুট বাউল' : 'Chia Seed Fruit Bowl'}
                    </Link>
                  </li>
                  <li>
                    <Link href="/menu/dates-power-muesli-bowl" className="hover:text-[#A3CF45]">
                      {lang === 'bn' ? 'ডেটস পাওয়ার মুসলি বাউল' : 'Dates Power Muesli Bowl'}
                    </Link>
                  </li>
                  <li>
                    <Link href="/menu/fit-energy-ball" className="hover:text-[#A3CF45]">
                      {lang === 'bn' ? 'ফিট এনার্জি বল' : 'Fit Energy Ball'}
                    </Link>
                  </li>
                  <li>
                    <Link href="/menu/chickpea-protein-bowl" className="hover:text-[#A3CF45]">
                      {lang === 'bn' ? 'চিকপি প্রোটিন বাউল' : 'Chickpea Protein Bowl'}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs text-white">{t.footer.contactUs}</h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#A3CF45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'bn'
                    ? 'সেক্টর ১১, উত্তরা, ঢাকা ১২৩০, বাংলাদেশ'
                    : info?.address || 'Uttara, Dhaka, Bangladesh'}
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#A3CF45] shrink-0" />
                <span>{info?.phone || '+880 1711-234567'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#A3CF45] shrink-0" />
                <span className="truncate">{info?.email || 'orders@fitbowl-uttara.com'}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs text-white">{t.footer.stayUpdated}</h4>
            <p className="text-[11px] text-white/75 leading-snug">
              {t.footer.subscribeDesc}
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center bg-white rounded-lg overflow-hidden p-0.5 shadow-xs">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 px-3 py-2 text-xs text-[#173E26] placeholder:text-[#656C64] focus:outline-none bg-transparent min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-[#388E3C] hover:bg-[#226B3A] text-white p-2 rounded-md transition-colors cursor-pointer shrink-0"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-[#A3CF45]">{t.footer.subscribedMsg}</p>
            )}
          </div>

        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/70 gap-3">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center space-x-4">
            <Link href="/admin/login" className="text-[#A3CF45] hover:underline flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> {t.footer.admin}
            </Link>
            <span className="text-[#A3CF45] font-semibold">{t.footer.bottomMotto}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
