'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Leaf, Heart, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF6EC] via-[#F7F5E8] to-[#DCECA9]/60 pt-8 pb-14 lg:pt-12 lg:pb-16">
      {/* Subtle Ambient Lime Wash on Right */}
      <div className="hidden lg:block absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#B9DF6C]/35 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            {/* Soft Green Pill Eyebrow */}
            <div className="inline-flex items-center space-x-1.5 bg-[#E5F0DC] text-[#226B3A] px-3.5 py-1 rounded-full w-fit">
              <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A]" />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                FRESH &amp; HEALTHY
              </span>
            </div>

            {/* Bold Serif Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[62px] font-extrabold text-[#173E26] leading-[1.06] tracking-tight">
              EAT CLEAN.
              <br />
              FEEL GOOD.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-[15.5px] text-[#4E5A4F] max-w-md leading-relaxed">
              Fresh, nutritious and delicious food made for your everyday wellness.
              Discover a healthier way to enjoy your favorite meals.
            </p>

            {/* 2 Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-semibold text-xs sm:text-[13px] transition-all shadow-sm active:scale-95 group"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#menu"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/70 hover:bg-white text-[#173E26] border border-[#226B3A]/40 font-semibold text-xs sm:text-[13px] transition-all active:scale-95"
              >
                Order Now
              </Link>
            </div>

            {/* 3 Clean Minimal Benefit Columns Separated by Vertical Lines (Matching Mockup) */}
            <div className="grid grid-cols-3 divide-x divide-[#D6D2C4] pt-4 max-w-[420px]">
              <div className="flex flex-col items-center text-center pr-3">
                <Leaf className="w-5 h-5 text-[#226B3A] mb-1.5" strokeWidth={2} />
                <span className="text-[11px] font-bold text-[#173E26] leading-tight">
                  Fresh<br />Ingredients
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-3">
                <Heart className="w-5 h-5 text-[#226B3A] fill-[#226B3A] mb-1.5" strokeWidth={2} />
                <span className="text-[11px] font-bold text-[#173E26] leading-tight">
                  Balanced<br />Nutrition
                </span>
              </div>

              <div className="flex flex-col items-center text-center pl-3">
                <ShieldCheck className="w-5 h-5 text-[#226B3A] mb-1.5" strokeWidth={2} />
                <span className="text-[11px] font-bold text-[#173E26] leading-tight">
                  Made with<br />Care
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Dominant Chia Seed Fruit Bowl + Lime Backdrop + Handwritten Accent */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px]">
              {/* Soft Lime Green Mat Shadow Under Bowl */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[82%] h-[36%] rounded-full bg-[#92C83E]/45 blur-md pointer-events-none" />

              {/* Floating Decorative Leaves */}
              <svg
                className="hidden sm:block absolute top-6 -left-6 w-12 h-12 text-[#4B9B36] -rotate-12 drop-shadow-sm z-20 pointer-events-none"
                viewBox="0 0 64 64"
                fill="currentColor"
              >
                <path d="M54 10C30 10 12 28 12 52C36 52 54 34 54 10Z" />
                <path d="M12 52C24 40 36 28 48 16" stroke="#A3CF45" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              <svg
                className="hidden sm:block absolute bottom-12 -left-8 w-14 h-14 text-[#3F8A2F] rotate-45 drop-shadow-sm z-20 pointer-events-none"
                viewBox="0 0 64 64"
                fill="currentColor"
              >
                <path d="M54 10C30 10 12 28 12 52C36 52 54 34 54 10Z" />
                <path d="M12 52C24 40 36 28 48 16" stroke="#A3CF45" strokeWidth="2" strokeLinecap="round" />
              </svg>

              {/* Main Ceramic Bowl Photo */}
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_28px_60px_-14px_rgba(23,62,38,0.32)] border-4 border-white/80">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="FITBOWL Chia Seed Fruit Bowl"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Handwritten Cursive Accent at Bottom-Right (Matching Mockup) */}
              <div className="hidden sm:block absolute -bottom-2 -right-4 lg:-right-6 -rotate-6 text-center pointer-events-none select-none z-20">
                <p className="font-serif italic font-semibold text-lg lg:text-xl text-[#173E26] leading-tight drop-shadow-xs">
                  Healthy
                  <br />
                  Choices,
                  <br />
                  Happier You!
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
