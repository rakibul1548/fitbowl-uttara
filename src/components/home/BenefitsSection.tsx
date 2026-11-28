'use client';

import React from 'react';
import { Smartphone, Gem, ChefHat, Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function BenefitsSection() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Smartphone,
      title: t.benefits.item1Title,
      description: t.benefits.item1Desc,
    },
    {
      icon: Gem,
      title: t.benefits.item2Title,
      description: t.benefits.item2Desc,
    },
    {
      icon: ChefHat,
      title: t.benefits.item3Title,
      description: t.benefits.item3Desc,
    },
    {
      icon: Truck,
      title: t.benefits.item4Title,
      description: t.benefits.item4Desc,
    },
  ];

  return (
    <section id="benefits" className="py-6 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#174E2B] via-[#226B3A] to-[#174E2B] rounded-[24px] px-6 py-7 sm:px-8 text-white shadow-md relative overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 items-center lg:divide-x lg:divide-white/20">
            
            <div className="lg:pr-6 text-center lg:text-left">
              <h2 className="font-serif font-extrabold text-xl sm:text-2xl leading-tight tracking-wide uppercase text-white">
                {t.benefits.titleLine1}
                <br />
                {t.benefits.titleLine2}
              </h2>
            </div>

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
