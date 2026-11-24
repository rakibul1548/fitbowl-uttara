'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function CtaBannerSection() {
  return (
    <section className="pt-8 pb-0 bg-[#FBF8F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Curved Dark Green Banner Flowing into Footer (Matching Reference Bottom) */}
        <div className="bg-gradient-to-r from-[#174F2E] via-[#1E623A] to-[#174F2E] rounded-t-[36px] px-7 py-10 sm:px-12 sm:py-12 text-white relative overflow-hidden shadow-lg">
          {/* Subtle Decorative Leaf Silhouette */}
          <div className="absolute -bottom-8 -left-8 w-44 h-44 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -top-10 right-1/3 w-56 h-56 rounded-full bg-[#A3CF45]/10 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                GOOD FOOD. GOOD MOOD.
              </h2>
              <p className="text-sm text-white/80 max-w-md">
                Make healthy eating part of your everyday lifestyle. Freshly crafted in Uttara and delivered right to your door.
              </p>
              <div className="pt-3">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#A3CF45] hover:bg-[#92bc39] text-[#123D24] font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 group"
                >
                  <span>ORDER YOUR FAVORITES</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white/20 shadow-xl">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="FITBOWL Wholesome Bowls"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
