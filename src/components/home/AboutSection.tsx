'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#FBF8F1] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left: Asymmetric 4-Photo Collage Matching Reference Image */}
          <div className="lg:col-span-6 relative">
            {/* Top-left delicate botanical twig */}
            <svg
              className="hidden sm:block absolute -top-8 -left-4 w-24 h-16 text-[#8DA47E] pointer-events-none"
              viewBox="0 0 120 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M10 55 Q 50 35 105 18" strokeLinecap="round" />
              <path d="M35 43 C 30 28, 42 20, 48 36 Z" />
              <path d="M65 30 C 60 15, 75 10, 78 26 Z" />
              <path d="M55 37 C 68 48, 78 44, 68 32 Z" />
            </svg>

            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-center">
              {/* Top Left Large Rounded Tile */}
              <div className="col-span-7 relative h-48 sm:h-60 rounded-[28px] overflow-hidden shadow-md">
                <Image
                  src="/images/food/chia-seed-bowl.jpg"
                  alt="Chia Seed Fruit Bowl preparation"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Top Right Medium Rounded Tile (offset downward) */}
              <div className="col-span-5 relative h-40 sm:h-48 rounded-[24px] overflow-hidden shadow-md mt-8">
                <Image
                  src="/images/food/dates-muesli-bowl.jpg"
                  alt="Dates Power Muesli Bowl"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bottom Left Compact Tile */}
              <div className="col-span-5 relative h-40 sm:h-48 rounded-[24px] overflow-hidden shadow-md -mt-2">
                <Image
                  src="/images/food/chickpea-salad.jpg"
                  alt="Chickpea Power Salad"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bottom Right Wide Tile */}
              <div className="col-span-7 relative h-44 sm:h-52 rounded-[28px] overflow-hidden shadow-md">
                <Image
                  src="/images/food/protein-balls.jpg"
                  alt="Protein Energy Balls"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Bottom-right delicate botanical twig */}
            <svg
              className="hidden sm:block absolute -bottom-8 right-6 w-24 h-16 text-[#8DA47E] rotate-180 pointer-events-none"
              viewBox="0 0 120 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M10 55 Q 50 35 105 18" strokeLinecap="round" />
              <path d="M35 43 C 30 28, 42 20, 48 36 Z" />
              <path d="M65 30 C 60 15, 75 10, 78 26 Z" />
            </svg>
          </div>

          {/* Right: Editorial Text Matching Reference Hierarchy */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {/* Eyebrow with olive twigs */}
            <div className="flex items-center space-x-2 text-[#5C7C4E]">
              <svg className="w-6 h-4" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 14 Q 18 10 34 6" />
                <path d="M12 11 C 10 4, 18 3, 18 10 Z" />
              </svg>
              <span className="font-serif italic text-base">About us</span>
              <svg className="w-6 h-4 scale-x-[-1]" viewBox="0 0 36 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 14 Q 18 10 34 6" />
                <path d="M12 11 C 10 4, 18 3, 18 10 Z" />
              </svg>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#232B24] leading-tight">
              GOOD FOOD, BETTER YOU.
            </h2>

            <h3 className="text-base font-bold text-[#2B332C]">
              The Wholesome Story
            </h3>

            <p className="text-sm text-[#656C64] leading-relaxed max-w-md pt-1">
              At FITBOWL, we believe healthy eating should be delicious, fresh, and convenient.
              We prepare wholesome food to make healthier choices a little easier every day.
            </p>

            {/* 2 Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#1B5E34] hover:bg-[#154A29] text-white font-medium text-[13px] transition-all shadow-sm active:scale-95"
              >
                Discover FITBOWL
              </Link>
              <Link
                href="/#menu"
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-white/80 hover:bg-white text-[#232B24] border border-[#C6CDC4] font-medium text-[13px] transition-all active:scale-95"
              >
                Our Story
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
