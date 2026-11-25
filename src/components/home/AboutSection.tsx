'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Leaf } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-20 bg-[#FAF6EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: 2x2 Rounded Food Collage Matching Reference */}
          <div className="lg:col-span-6 relative">
            {/* Botanical Outline Sprig Top-Left */}
            <svg
              className="hidden sm:block absolute -top-6 -left-6 w-20 h-20 text-[#97B484] pointer-events-none z-0"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M15 85 Q 40 45 85 15" />
              <path d="M35 60 C 20 45, 32 30, 46 48 Z" />
              <path d="M58 38 C 45 20, 62 12, 70 28 Z" />
              <path d="M50 52 C 68 64, 78 52, 62 40 Z" />
            </svg>

            <div className="grid grid-cols-12 gap-3.5 relative z-10">
              {/* Top Left: Chia Seed Bowl */}
              <div className="col-span-6 relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="Chia Seed Fruit Bowl"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Top Right: Protein Energy Balls */}
              <div className="col-span-6 relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                <Image
                  src="/images/food/protein-balls.jpg"
                  alt="Protein Energy Balls"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bottom Left: Chickpea Power Salad */}
              <div className="col-span-6 relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                <Image
                  src="/images/food/chickpea-salad.jpg"
                  alt="Chickpea Power Salad"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bottom Right: Dates Power Muesli Bowl */}
              <div className="col-span-6 relative h-44 sm:h-52 rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                <Image
                  src="/images/food/dates-muesli-bowl.jpg"
                  alt="Dates Power Muesli Bowl"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Botanical Outline Sprig Bottom-Right */}
            <svg
              className="hidden sm:block absolute -bottom-6 -right-4 w-20 h-20 text-[#97B484] rotate-180 pointer-events-none z-0"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M15 85 Q 40 45 85 15" />
              <path d="M35 60 C 20 45, 32 30, 46 48 Z" />
              <path d="M58 38 C 45 20, 62 12, 70 28 Z" />
            </svg>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            <div className="inline-flex items-center space-x-1.5 bg-[#E5F0DC] text-[#226B3A] px-3.5 py-1 rounded-full w-fit">
              <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A]" />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                ABOUT FITBOWL
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#173E26] leading-[1.12]">
              GOOD FOOD,
              <br />
              BETTER YOU.
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4E5A4F] leading-relaxed max-w-md pt-1">
              At FITBOWL, we believe healthy eating should be delicious, fresh, and convenient.
              We prepare wholesome food to make healthier choices a little easier every day.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-semibold text-xs transition-all shadow-sm active:scale-95 group"
              >
                <span>Discover FITBOWL</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
