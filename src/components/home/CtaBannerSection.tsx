'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function CtaBannerSection() {
  return (
    <section className="py-6 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Horizontal Dark Green Promotional Banner Matching Mockup */}
        <div className="bg-gradient-to-r from-[#174E2B] via-[#226B3A] to-[#2B7A45] rounded-[26px] px-6 py-6 sm:px-10 sm:py-7 text-white shadow-md relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="hidden lg:block absolute -right-10 -top-10 w-64 h-64 rounded-full bg-[#A3CF45]/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Left Copy */}
            <div className="text-center lg:text-left space-y-1.5 max-w-md">
              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl tracking-tight text-white uppercase">
                GOOD FOOD. GOOD MOOD.
              </h2>
              <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                Make healthy eating part of your everyday lifestyle.
              </p>
            </div>

            {/* Center Bright Lime Pill CTA */}
            <div className="shrink-0">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D9EC7B] hover:bg-[#cde364] text-[#173E26] font-bold text-xs transition-all shadow-sm active:scale-95 group whitespace-nowrap"
              >
                <span>ORDER YOUR FAVORITES</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Right Fresh Salad Bowl Image */}
            <div className="relative w-40 h-28 sm:w-48 sm:h-32 rounded-2xl overflow-hidden border-2 border-white/25 shadow-lg shrink-0">
              <Image
                src="/images/food/chickpea-salad.jpg"
                alt="Fresh Chickpea Protein Bowl"
                fill
                className="object-cover"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
