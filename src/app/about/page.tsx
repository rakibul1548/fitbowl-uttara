'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { useLanguage } from '@/context/LanguageContext';
import { Leaf, Heart, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />

      <main className="flex-1 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#E5F0DC] px-3.5 py-1.5 rounded-full text-[#226B3A] text-xs font-bold uppercase tracking-wider mb-3">
              <Leaf className="w-3.5 h-3.5" />
              <span>{t.aboutPage.badge}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#173E26] font-serif tracking-tight leading-tight">
              {t.aboutPage.titleLine1}
              <br />
              <span className="italic font-normal text-[#226B3A]">{t.aboutPage.titleLine2}</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4E5A4F] leading-relaxed">
              {t.aboutPage.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="FITBOWL Kitchen in Uttara"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 bg-[#173E26] text-white p-6 rounded-3xl shadow-xl max-w-xs">
                <p className="text-2xl font-black font-heading text-[#A3CF45]">
                  {t.aboutPage.freshBadge}
                </p>
                <p className="text-xs text-white/80 mt-1">{t.aboutPage.freshSub}</p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173E26] font-serif">
                {t.aboutPage.storyTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4E5A4F] leading-relaxed">
                {t.aboutPage.storyP1}
              </p>
              <p className="text-sm sm:text-base text-[#4E5A4F] leading-relaxed">
                {t.aboutPage.storyP2}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3 text-sm font-bold text-[#173E26]">
                  <CheckCircle2 className="w-5 h-5 text-[#226B3A] shrink-0" />
                  <span>{t.aboutPage.bullet1}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-bold text-[#173E26]">
                  <CheckCircle2 className="w-5 h-5 text-[#226B3A] shrink-0" />
                  <span>{t.aboutPage.bullet2}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-bold text-[#173E26]">
                  <CheckCircle2 className="w-5 h-5 text-[#226B3A] shrink-0" />
                  <span>{t.aboutPage.bullet3}</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center px-8 py-3.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-bold text-sm shadow-md transition-all group"
                >
                  <span>{t.aboutPage.cta}</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-[#E6E2D6] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#173E26]">
                {t.aboutPage.pillar1Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4E5A4F] leading-relaxed">
                {t.aboutPage.pillar1Desc}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E6E2D6] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#173E26]">
                {t.aboutPage.pillar2Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4E5A4F] leading-relaxed">
                {t.aboutPage.pillar2Desc}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E6E2D6] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E5F0DC] flex items-center justify-center text-[#226B3A]">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#173E26]">
                {t.aboutPage.pillar3Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4E5A4F] leading-relaxed">
                {t.aboutPage.pillar3Desc}
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
