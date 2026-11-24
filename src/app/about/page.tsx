'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { Leaf, Heart, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />

      <main className="flex-1 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#F1F5EF] px-3.5 py-1.5 rounded-full text-[#287A48] text-xs font-bold uppercase tracking-wider mb-3">
              <Leaf className="w-3.5 h-3.5" />
              <span>Our Philosophy</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#303631] font-heading tracking-tight leading-tight">
              EAT CLEAN.<br />
              <span className="font-serif italic font-normal text-[#287A48]">LIVE BETTER.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#6B726C] leading-relaxed">
              FITBOWL was founded in Uttara with a simple mission: to prove that healthy, wholesome eating doesn’t have to be bland, difficult, or boring.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/images/food/about-1.jpg"
                  alt="FITBOWL Kitchen in Uttara"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 bg-[#1E5638] text-white p-6 rounded-3xl shadow-xl max-w-xs">
                <p className="text-2xl font-black font-heading text-[#A3CF45]">100% Fresh</p>
                <p className="text-xs text-white/80 mt-1">Made fresh to order daily for residents of Uttara.</p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#303631] font-heading">
                Good Food for Everyday Wellness
              </h2>
              <p className="text-sm sm:text-base text-[#6B726C] leading-relaxed">
                In our modern, fast-paced lives, eating well is often sacrificed for convenience. We are changing that. At FITBOWL, we craft premium, ready-to-enjoy breakfast bowls, natural protein snacks, and crisp salads using ingredients you can see and trust.
              </p>
              <p className="text-sm sm:text-base text-[#6B726C] leading-relaxed">
                We never use artificial sweeteners, preservatives, or synthetic additives. From our slowly soaked chia seeds to our hand-rolled almond-date protein balls, each recipe is balanced for energy, digestion, and pure taste.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3 text-sm font-bold text-[#303631]">
                  <CheckCircle2 className="w-5 h-5 text-[#287A48]" />
                  <span>Real fruit, natural Medjool dates, and whole rolled oats</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-bold text-[#303631]">
                  <CheckCircle2 className="w-5 h-5 text-[#287A48]" />
                  <span>Hygienic prep area with sanitized handling</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-bold text-[#303631]">
                  <CheckCircle2 className="w-5 h-5 text-[#287A48]" />
                  <span>Fast doorstep delivery across all sectors of Uttara</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center px-8 py-3.5 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-sm shadow-md transition-all group"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-[#E4EAE1] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#303631]">Natural Integrity</h3>
              <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed">
                We celebrate pure, unadulterated ingredients. Every nut, seed, and fruit is chosen for peak nutritional value.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E4EAE1] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#303631]">Hygienic Standards</h3>
              <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed">
                Prepared in a clinical-grade sanitary environment with eco-friendly, food-grade packaging.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E4EAE1] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#303631]">Community Focused</h3>
              <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed">
                Rooted in Uttara, Dhaka. Committed to fueling our neighbors, runners, gym-goers, and busy professionals.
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
