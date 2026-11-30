'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { useStoreSettings } from '@/hooks/useStoreSettings';
import { useLanguage } from '@/context/LanguageContext';

export default function SocialGallerySection() {
  const { lang, t } = useLanguage();
  const { settings } = useStoreSettings();
  const instagramUrl = settings.brand_info.instagram || 'https://instagram.com/fitbowl.uttara';

  const images = [
    { src: '/images/food/chia-seed-bowl.jpg', alt: 'FITBOWL Chia Seed Fruit Bowl' },
    { src: '/images/food/dates-muesli-bowl.jpg', alt: 'FITBOWL Dates Power Muesli Bowl' },
    { src: '/images/food/protein-balls.jpg', alt: 'FITBOWL Fit Energy Ball' },
    { src: '/images/food/chickpea-salad.jpg', alt: 'FITBOWL Chickpea Protein Bowl' },
  ];

  return (
    <section className="py-12 lg:py-14 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <div className="flex items-center space-x-1.5 text-[#226B3A] mb-1">
              <InstagramIcon className="w-4 h-4" />
              <span className="font-serif italic text-xs sm:text-sm">@fitbowl.uttara</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#173E26] uppercase tracking-tight">
              {t.reviewsAndSocial.instaHeading}
            </h2>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white border border-[#C9D2C5] hover:border-[#226B3A] text-[#173E26] hover:text-[#226B3A] font-semibold text-xs transition-all shadow-2xs w-fit"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-[#226B3A]" />
            <span>{lang === 'bn' ? t.reviewsAndSocial.followUs : t.reviewsAndSocial.followUs}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <a
              key={i}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-2xl overflow-hidden group border border-[#E6E2D6] shadow-xs"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#173E26]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <InstagramIcon className="w-6 h-6" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
