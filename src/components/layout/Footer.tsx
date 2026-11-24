'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { StoreSettings } from '@/types/database';
import { getStoreSettings } from '@/lib/supabase/service';

export default function Footer() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getStoreSettings();
        setSettings(data);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  const info = settings?.brand_info;

  return (
    <footer id="contact" className="bg-[#123D24] text-[#FFF9EF] pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#A3CF45]/40">
                <Image
                  src="/images/fitbowl-logo.jpg"
                  alt="FITBOWL – UTTARA"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-white block leading-none">
                  FITBOWL
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-[#A3CF45] uppercase">
                  Uttara • Eat Clean
                </span>
              </div>
            </Link>

            <p className="text-xs text-white/75 leading-relaxed max-w-xs">
              EAT CLEAN. STAY FIT. Healthy, wholesome bowls, salads, and protein snacks freshly prepared in Uttara, Dhaka.
            </p>

            <div className="flex items-center space-x-2.5 pt-1">
              <a
                href={info?.instagram || 'https://instagram.com/fitbowl.uttara'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#A3CF45] hover:text-[#123D24] transition-all flex items-center justify-center"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={info?.facebook || 'https://facebook.com/fitbowl.uttara'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#A3CF45] hover:text-[#123D24] transition-all flex items-center justify-center"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${info?.whatsapp?.replace(/[^0-9]/g, '') || '8801711234567'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#A3CF45] hover:text-[#123D24] transition-all flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#A3CF45]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/menu" className="hover:text-white">Our Menu</Link></li>
              <li><Link href="/#reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Our Menu */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#A3CF45]">
              Our Menu
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li><Link href="/menu/chia-seed-fruit-bowl" className="hover:text-white">Chia Seed Fruit Bowl</Link></li>
              <li><Link href="/menu/dates-power-muesli-bowl" className="hover:text-white">Dates Power Muesli Bowl</Link></li>
              <li><Link href="/menu/protein-energy-balls" className="hover:text-white">Protein Energy Balls</Link></li>
              <li><Link href="/menu/chickpea-power-salad" className="hover:text-white">Chickpea Power Salad</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#A3CF45]">
              Contact Info
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#A3CF45] shrink-0 mt-0.5" />
                <span>{info?.address || 'Uttara, Dhaka, Bangladesh'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#A3CF45] shrink-0" />
                <span>{info?.phone || '+880 1711-234567'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#A3CF45] shrink-0" />
                <span>{info?.email || 'orders@fitbowl-uttara.com'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-[#A3CF45] shrink-0" />
                <span>{info?.opening_hours || '8:00 AM – 10:00 PM Daily'}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/60 gap-3">
          <p>© {new Date().getFullYear()} FITBOWL – UTTARA. All rights reserved.</p>
          <Link href="/admin/login" className="text-[#A3CF45] hover:underline flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
