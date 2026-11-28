'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Leaf, CheckCircle, Send, Star, Sparkles } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { Review } from '@/types/database';
import { getReviews, getStoreSettings } from '@/lib/supabase/service';
import { useLanguage } from '@/context/LanguageContext';

export default function ReviewsAndSocialSection() {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [instagramUrl, setInstagramUrl] = useState('https://instagram.com/fitbowl.uttara');

  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [location, setLocation] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [revData, settingsData] = await Promise.all([
          getReviews(),
          getStoreSettings(),
        ]);
        setReviews(revData);
        if (settingsData?.brand_info?.instagram) {
          setInstagramUrl(settingsData.brand_info.instagram);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const brandSlides = [
    {
      id: 'brand-1',
      title: t.reviewsAndSocial.brandSlide1Title,
      body: t.reviewsAndSocial.brandSlide1Body,
    },
    {
      id: 'brand-2',
      title: t.reviewsAndSocial.brandSlide2Title,
      body: t.reviewsAndSocial.brandSlide2Body,
    },
    {
      id: 'brand-3',
      title: t.reviewsAndSocial.brandSlide3Title,
      body: t.reviewsAndSocial.brandSlide3Body,
    },
  ];

  const totalSlides = reviews.length > 0 ? reviews.length : brandSlides.length;

  useEffect(() => {
    if (activeIndex >= totalSlides) {
      setActiveIndex(0);
    }
  }, [totalSlides, activeIndex]);

  useEffect(() => {
    if (loading || isPaused || showForm || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [loading, isPaused, showForm, totalSlides]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;
    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author_name: authorName.trim(),
          location: location.trim() || 'Uttara, Dhaka',
          rating,
          comment: comment.trim(),
        }),
      });
      setSubmitted(true);
      setShowForm(false);
      setAuthorName('');
      setLocation('');
      setComment('');
    } catch (err) {
      console.error(err);
    }
  };

  const prevSlide = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((i) => (i - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    if (totalSlides <= 1) return;
    setActiveIndex((i) => (i + 1) % totalSlides);
  };

  const instaImages = [
    { src: '/images/food/chickpea-salad.jpg', alt: 'Chickpea Protein Bowl' },
    { src: '/images/food/protein-balls.jpg', alt: 'Fit Energy Ball' },
    { src: '/images/food/chia-seed-bowl.jpg', alt: 'Chia Seed Fruit Bowl' },
    { src: '/images/food/dates-muesli-bowl.jpg', alt: 'Dates Power Muesli Bowl' },
  ];

  return (
    <section id="reviews" className="py-12 lg:py-16 bg-[#FAF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Half: WHAT OUR CUSTOMERS SAY Carousel */}
          <div
            className="lg:col-span-6 space-y-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex items-center justify-center space-x-2 text-[#173E26]">
              <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A]" />
              <h2 className="font-serif font-extrabold text-lg sm:text-xl tracking-tight uppercase">
                {t.reviewsAndSocial.reviewsHeading}
              </h2>
              <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A] -scale-x-100" />
            </div>

            {submitted && (
              <div className="bg-[#E5F0DC] text-[#173E26] px-4 py-2.5 rounded-xl flex items-center gap-2 text-xs">
                <CheckCircle className="w-4 h-4 text-[#226B3A] shrink-0" />
                <span>{t.reviewsAndSocial.submittedMsg}</span>
              </div>
            )}

            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={totalSlides <= 1}
                aria-label="Previous Review"
                className="w-8 h-8 rounded-full bg-white border border-[#E6E2D6] flex items-center justify-center text-[#4E5A4F] hover:text-[#226B3A] hover:border-[#226B3A] disabled:opacity-40 shrink-0 shadow-2xs cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex-1 bg-white/95 rounded-2xl border border-[#E6E2D6] shadow-2xs min-h-[126px] overflow-hidden">
                {loading ? (
                  <div className="p-5">
                    <div className="w-full h-16 bg-gray-100 rounded-xl animate-pulse" />
                  </div>
                ) : (
                  <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                  >
                    {reviews.length > 0
                      ? reviews.map((rev) => (
                          <div
                            key={rev.id}
                            className="w-full shrink-0 p-5 flex items-center gap-4"
                          >
                            <div className="w-12 h-12 rounded-full bg-[#E5F0DC] border border-[#226B3A]/20 flex items-center justify-center text-[#226B3A] font-serif font-bold text-lg shrink-0">
                              {rev.author_name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 text-left">
                              <div className="flex items-center gap-0.5 mb-1">
                                {Array.from({ length: rev.rating }).map((_, idx) => (
                                  <Star
                                    key={idx}
                                    className="w-3 h-3 fill-[#EAA639] text-[#EAA639]"
                                  />
                                ))}
                              </div>
                              <p className="text-xs sm:text-[13px] text-[#173E26] italic leading-relaxed">
                                &ldquo;{rev.comment}&rdquo;
                              </p>
                              <p className="text-[11px] font-bold text-[#4E5A4F] mt-1.5">
                                — {rev.author_name} ({rev.location || 'Uttara'})
                              </p>
                            </div>
                          </div>
                        ))
                      : brandSlides.map((slide) => (
                          <div
                            key={slide.id}
                            className="w-full shrink-0 p-5 flex items-center gap-4"
                          >
                            <div className="w-11 h-11 rounded-full bg-[#E5F0DC] border border-[#226B3A]/20 flex items-center justify-center text-[#226B3A] shrink-0">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="flex-1 text-left">
                              <h3 className="text-xs font-extrabold text-[#173E26]">
                                {slide.title}
                              </h3>
                              <p className="text-[11.5px] text-[#4E5A4F] leading-relaxed mt-1">
                                {slide.body}
                              </p>
                            </div>
                          </div>
                        ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                disabled={totalSlides <= 1}
                aria-label="Next Review"
                className="w-8 h-8 rounded-full bg-white border border-[#E6E2D6] flex items-center justify-center text-[#4E5A4F] hover:text-[#226B3A] hover:border-[#226B3A] disabled:opacity-40 shrink-0 shadow-2xs cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-5 bg-[#226B3A]' : 'w-2 bg-[#D6D2C4] hover:bg-[#99B59E]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowForm(!showForm)}
                className="text-[11px] font-semibold text-[#226B3A] hover:underline ml-2 cursor-pointer"
              >
                {reviews.length > 0 ? t.reviewsAndSocial.leaveReview : t.reviewsAndSocial.writeReview}
              </button>
            </div>

            {showForm && (
              <form
                onSubmit={handleSubmitReview}
                className="bg-white rounded-2xl p-4 border border-[#E6E2D6] shadow-sm space-y-2.5 text-xs"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder={t.reviewsAndSocial.yourName}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
                  />
                  <input
                    type="text"
                    placeholder={t.reviewsAndSocial.uttaraSector}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
                  />
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setRating(s)}>
                      <Star className={`w-4 h-4 ${s <= rating ? 'fill-[#EAA639] text-[#EAA639]' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder={t.reviewsAndSocial.shareFeedback}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setShowForm(false)} className="text-[#4E5A4F] px-3 py-1">
                    {t.reviewsAndSocial.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-[#226B3A] text-white font-semibold flex items-center gap-1"
                  >
                    <Send className="w-3 h-3" /> {t.reviewsAndSocial.submit}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Half: FOLLOW US ON INSTAGRAM */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-center lg:justify-start space-x-2 text-[#173E26]">
              <InstagramIcon className="w-4 h-4 text-[#226B3A]" />
              <h2 className="font-serif font-extrabold text-lg sm:text-xl tracking-tight uppercase">
                {t.reviewsAndSocial.instaHeading}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="grid grid-cols-4 gap-2.5 flex-1 w-full">
                {instaImages.map((img, idx) => (
                  <a
                    key={idx}
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-square rounded-xl overflow-hidden border border-[#E6E2D6] shadow-2xs group"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                ))}
              </div>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white hover:bg-[#E5F0DC]/50 border border-[#C9D2C5] text-[#173E26] font-semibold text-xs whitespace-nowrap transition-colors shadow-2xs shrink-0"
              >
                {t.reviewsAndSocial.followUs}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
