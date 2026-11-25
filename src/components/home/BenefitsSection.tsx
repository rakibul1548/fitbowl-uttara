'use client';

import React from 'react';
import { Smartphone, Gem, ChefHat, Truck } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Smartphone,
      title: 'Easy Ordering',
      description: 'Get your healthy food with just a few clicks.',
    },
    {
      icon: Gem,
      title: 'Fresh Ingredients',
      description: 'Only the best, always.',
    },
    {
      icon: ChefHat,
      title: 'Quality Preparation',
      description: 'Made with care.',
    },
    {
      icon: Truck,
      title: 'Convenient Delivery',
      description: 'Right to your doorstep.',
    },
  ];

  return (
    <section id="benefits" className="py-6 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5-Column Dark Green Horizontal Banner Matching Mockup */}
        <div className="bg-gradient-to-r from-[#174E2B] via-[#226B3A] to-[#174E2B] rounded-[24px] px-6 py-7 sm:px-8 text-white shadow-md relative overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 items-center lg:divide-x lg:divide-white/20">
            
            {/* Column 1: Title Block */}
            <div className="lg:pr-6 text-center lg:text-left">
              <h2 className="font-serif font-extrabold text-xl sm:text-2xl leading-tight tracking-wide uppercase text-white">
                WHY CHOOSE
                <br />
                FITBOWL?
              </h2>
            </div>

            {/* Columns 2-5: 4 Centered Benefit Columns */}
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="flex flex-col items-center text-center px-3 lg:px-4 space-y-1.5"
                >
                  <Icon className="w-7 h-7 text-[#C5E86C] mb-1" strokeWidth={1.8} />
                  <h3 className="font-bold text-sm text-white">{b.title}</h3>
                  <p className="text-[11px] text-white/80 leading-snug max-w-[160px]">
                    {b.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
