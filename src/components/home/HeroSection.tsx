'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Leaf, HeartPulse, UtensilsCrossed } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FBF8F1] pt-6 pb-14 lg:pt-10 lg:pb-20">
      {/* Right-Side Organic Deep Green Wave Curve (Matching Reference SVG Silhouette) */}
      <div className="hidden lg:block absolute top-0 right-0 w-[46%] h-[98%] pointer-events-none z-0">
        <svg
          viewBox="0 0 600 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M600 0H340C290 85 180 140 165 265C148 400 220 510 350 580C450 634 540 675 600 720V0Z"
            fill="url(#heroGreenGrad)"
          />
          <defs>
            <linearGradient id="heroGreenGrad" x1="160" y1="60" x2="600" y2="680" gradientUnits="userSpaceOnUse">
              <stop stopColor="#216E40" />
              <stop offset="1" stopColor="#17522F" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Mobile Organic Green Curve */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 h-56 bg-[#1B5E34] rounded-t-[60%] pointer-events-none z-0 opacity-95" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column (Headline, Copy, Buttons, 3 Compact Benefit Cards) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 pt-2 lg:pt-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#232B24] leading-[1.12] tracking-tight">
              EAT CLEAN.
              <br />
              <span className="text-[#1B5E34]">FEEL GOOD.</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-[#5C645B] max-w-md leading-relaxed">
              Fresh, nutritious and delicious food made for your everyday wellness.
              Discover a healthier way to enjoy your favorite meals.
            </p>

            {/* 2 Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#1B5E34] hover:bg-[#154A29] text-white font-medium text-[13px] transition-all shadow-sm active:scale-95"
              >
                Explore Our Menu
              </Link>
              <Link
                href="/#menu"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-white/75 hover:bg-white text-[#232B24] border border-[#C6CDC4] font-medium text-[13px] transition-all active:scale-95"
              >
                Order Now
              </Link>
            </div>

            {/* 3 Compact Benefit Cards Matching Reference Layout */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 pt-4 max-w-[445px]">
              <div className="bg-[#F4F1E8]/95 border border-[#E8E3D9] rounded-xl py-3.5 px-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <Leaf className="w-5 h-5 text-[#1B5E34] mx-auto mb-1.5" strokeWidth={1.8} />
                <h4 className="font-bold text-[11px] text-[#1B5E34] leading-tight">
                  Fresh Ingredients
                </h4>
                <p className="text-[9.5px] text-[#666E65] leading-snug mt-1">
                  Only fresh &amp; healthy ingredients
                </p>
              </div>

              <div className="bg-[#F4F1E8]/95 border border-[#E8E3D9] rounded-xl py-3.5 px-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <HeartPulse className="w-5 h-5 text-[#1B5E34] mx-auto mb-1.5" strokeWidth={1.8} />
                <h4 className="font-bold text-[11px] text-[#1B5E34] leading-tight">
                  Balanced Nutrition
                </h4>
                <p className="text-[9.5px] text-[#666E65] leading-snug mt-1">
                  Nutritious meals for daily wellness
                </p>
              </div>

              <div className="bg-[#F4F1E8]/95 border border-[#E8E3D9] rounded-xl py-3.5 px-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <UtensilsCrossed className="w-5 h-5 text-[#1B5E34] mx-auto mb-1.5" strokeWidth={1.8} />
                <h4 className="font-bold text-[11px] text-[#1B5E34] leading-tight">
                  Made with Care
                </h4>
                <p className="text-[9.5px] text-[#666E65] leading-snug mt-1">
                  Hygienic cooking &amp; safe packaging
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Dominant Chia Seed Fruit Bowl Straddling Curve */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end py-4">
            <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px]">
              {/* Subtle Floating Leaf Accent Top-Left */}
              <svg
                className="hidden sm:block absolute -top-3 -left-8 w-12 h-12 text-[#5B8E3E] rotate-[-25deg] drop-shadow-sm z-20 pointer-events-none"
                viewBox="0 0 64 64"
                fill="currentColor"
              >
                <path d="M54 10C30 10 12 28 12 52C36 52 54 34 54 10Z" />
                <path d="M12 52C24 40 36 28 48 16" stroke="#A3CF45" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              {/* Main Circular Food Bowl */}
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_25px_55px_-12px_rgba(0,0,0,0.35)] ring-8 ring-[#1A201B]">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="FITBOWL Chia Seed Fruit Bowl"
                  fill
                  className="object-cover scale-105"
                  priority
                />
              </div>

              {/* Subtle Floating Leaf Accent Bottom-Right */}
              <svg
                className="hidden sm:block absolute -bottom-3 right-6 w-11 h-11 text-[#4E8433] rotate-[135deg] drop-shadow-sm z-20 pointer-events-none"
                viewBox="0 0 64 64"
                fill="currentColor"
              >
                <path d="M54 10C30 10 12 28 12 52C36 52 54 34 54 10Z" />
                <path d="M12 52C24 40 36 28 48 16" stroke="#A3CF45" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
