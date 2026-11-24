'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { getStoreSettings } from '@/lib/supabase/service';

export default function SocialGallerySection() {
  const [instagramUrl, setInstagramUrl] = useState('https://instagram.com/fitbowl.uttara');

  useEffect(() => {
    getStoreSettings()
      .then((s) => {
        if (s?.brand_info?.instagram) setInstagramUrl(s.brand_info.instagram);
      })
      .catch(() => {});
  }, []);

  const images = [
    { src: '/images/food/chia-seed-bowl.jpg', alt: 'FITBOWL Chia Seed Fruit Bowl' },
    { src: '/images/food/dates-muesli-bowl.jpg', alt: 'FITBOWL Dates Power Muesli Bowl' },
    { src: '/images/food/protein-balls.jpg', alt: 'FITBOWL Protein Energy Balls' },
    { src: '/images/food/chickpea-salad.jpg', alt: 'FITBOWL Chickpea Power Salad' },
  ];

  return (
    <section className="py-16 bg-[#FBF8F1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-1.5 text-[#1B5E34] mb-1">
              <InstagramIcon className="w-4 h-4" />
              <span className="font-serif italic text-sm">@fitbowl.uttara</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#232B24]">
              Fresh From Our Kitchen
            </h2>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-white border border-[#D4DAD1] hover:border-[#1B5E34] text-[#232B24] hover:text-[#1B5E34] font-semibold text-xs transition-all shadow-2xs w-fit"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-[#1B5E34]" />
            <span>Follow Us</span>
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
              className="relative aspect-square rounded-2xl overflow-hidden group border border-[#E8E3D9] shadow-xs"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#1B5E34]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <InstagramIcon className="w-6 h-6" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
