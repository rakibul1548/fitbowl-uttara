'use client';

import React from 'react';
import { Smartphone, Leaf, UtensilsCrossed, Truck } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Smartphone,
      title: 'Easy Ordering',
      description: 'Order your favorite meals in just a few clicks.',
    },
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'We use fresh, natural ingredients for your good health.',
    },
    {
      icon: UtensilsCrossed,
      title: 'Quality Preparation',
      description: 'Hygienic prep with zero refined sugars or additives.',
    },
    {
      icon: Truck,
      title: 'Convenient Delivery',
      description: 'We deliver your order quickly and safely to your door.',
    },
  ];

  return (
    <section id="benefits" className="py-8 bg-[#FBF8F1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rounded Horizontal Dark Green Banner Matching Reference */}
        <div className="bg-gradient-to-r from-[#195632] via-[#216E40] to-[#195632] rounded-[28px] sm:rounded-[34px] px-6 py-7 sm:px-10 sm:py-8 text-white shadow-lg relative overflow-hidden">
          {/* Subtle Translucent Organic Highlight Arc */}
          <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-16 right-1/4 w-64 h-64 rounded-full bg-[#A3CF45]/10 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="flex items-center space-x-3.5">
                  {/* White Rounded-XL Icon Box on Left */}
                  <div className="w-12 h-12 rounded-xl bg-white text-[#1B5E34] flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </div>

                  {/* Title & Short Copy on Right */}
                  <div className="flex flex-col">
                    <h3 className="font-bold text-[13.5px] text-white leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="text-[11px] text-white/80 leading-snug mt-0.5">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
