'use client';

import React from 'react';
import { Apple, Sparkles, Clock, Heart } from 'lucide-react';

export default function WhyChooseSection() {
  const reasons = [
    {
      icon: Apple,
      title: 'Fresh & Wholesome',
      description: 'Hand-selected fruits, organic seeds, rich nuts, and natural honey with zero fillers.',
    },
    {
      icon: Sparkles,
      title: 'Thoughtfully Prepared',
      description: 'Crafted in small fresh batches daily using clean techniques and strict hygiene.',
    },
    {
      icon: Clock,
      title: 'Convenient Ordering',
      description: 'Effortless online checkout with reliable Cash on Delivery across Uttara.',
    },
    {
      icon: Heart,
      title: 'Healthy Everyday Choices',
      description: 'Balanced nutrition built to energize your mornings, workouts, and workday.',
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-[#F4F1E8]/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Serif Title Matching Reference */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#232B24] tracking-tight">
            WHY CHOOSE <span className="text-[#1B5E34]">FITBOWL?</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#656C64]">
            We make wholesome eating effortless, flavorful, and deeply satisfying.
          </p>
        </div>

        {/* 4 Clean Editorial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="bg-white rounded-2xl p-6 border border-[#E8E3D9] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex flex-col items-center text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F1F5EF] flex items-center justify-center text-[#1B5E34]">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <h3 className="font-bold text-sm text-[#232B24]">
                  {reason.title}
                </h3>
                <p className="text-xs text-[#656C64] leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
