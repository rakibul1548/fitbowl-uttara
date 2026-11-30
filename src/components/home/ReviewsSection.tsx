'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Star,
  MessageSquareQuote,
  CheckCircle,
  Send,
  ChevronLeft,
  ChevronRight,
  Leaf,
  BadgeCheck,
} from 'lucide-react';
import { Review } from '@/types/database';
import { createReview, getReviews } from '@/lib/supabase/service';
import { useLanguage } from '@/context/LanguageContext';

export default function ReviewsSection() {
  const { lang, t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [location, setLocation] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const loadReviews = useCallback(async () => {
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (e) {
      console.error('Error loading reviews:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();

    const handleFocus = () => loadReviews();
    const handleUpdated = () => loadReviews();

    window.addEventListener('focus', handleFocus);
    window.addEventListener('fitbowl-reviews-updated', handleUpdated);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('fitbowl-reviews-updated', handleUpdated);
    };
  }, [loadReviews]);

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(reviews.length / pageSize));

  useEffect(() => {
    if (activePage >= totalPages) {
      setActivePage(0);
    }
  }, [activePage, totalPages]);

  useEffect(() => {
    if (loading || isPaused || showReviewForm || totalPages <= 1) return;
    const timer = setInterval(() => {
      setActivePage((p) => (p + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, [loading, isPaused, showReviewForm, totalPages]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;
    setSubmitting(true);

    try {
      const created = await createReview({
        author_name: authorName.trim(),
        location: location.trim() || (lang === 'bn' ? 'উত্তরা, ঢাকা' : 'Uttara, Dhaka'),
        rating,
        comment: comment.trim(),
      });
      if (created) {
        setReviews((prev) => [created, ...prev]);
        setActivePage(0);
      } else {
        await loadReviews();
      }
      setSubmitted(true);
      setShowReviewForm(false);
      setAuthorName('');
      setLocation('');
      setComment('');
      setRating(5);
      setTimeout(() => setSubmitted(false), 4500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
      : '5.0';

  const visibleReviews = reviews.slice(activePage * pageSize, activePage * pageSize + pageSize);

  return (
    <section
      id="reviews"
      className="py-12 lg:py-16 bg-[#FAF6EC] border-t border-[#E6E2D6]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Live Summary */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-[#226B3A] mb-1.5">
              <Leaf className="w-3.5 h-3.5 fill-[#4B9B36] text-[#226B3A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                {lang === 'bn' ? 'রিয়েল কাস্টমার ফিডব্যাক' : 'Verified Customer Feedback'}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#173E26] uppercase tracking-tight">
              {t.reviewsAndSocial.reviewsHeading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {reviews.length > 0 && (
              <div className="inline-flex items-center gap-2 bg-white border border-[#E6E2D6] px-4 py-2 rounded-full shadow-2xs text-xs">
                <Star className="w-4 h-4 fill-[#EAA639] text-[#EAA639]" />
                <span className="font-extrabold text-[#173E26]">{averageRating} / 5.0</span>
                <span className="text-[#4E5A4F]">
                  ({reviews.length} {lang === 'bn' ? 'টি রিভিউ' : reviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>
                {reviews.length > 0 ? t.reviewsAndSocial.leaveReview : t.reviewsAndSocial.writeReview}
              </span>
            </button>
          </div>
        </div>

        {/* Success Feedback */}
        {submitted && (
          <div className="mb-6 bg-[#E5F0DC] border border-[#226B3A]/30 text-[#173E26] px-4 py-3 rounded-2xl flex items-center gap-2.5 text-xs font-semibold">
            <CheckCircle className="w-4 h-4 text-[#226B3A] shrink-0" />
            <span>
              {lang === 'bn'
                ? 'ধন্যবাদ! আপনার রিভিউটি সফলভাবে সাইটে যুক্ত হয়েছে।'
                : 'Thank you! Your review has been published below.'}
            </span>
          </div>
        )}

        {/* Interactive Review Submission Form */}
        {showReviewForm && (
          <form
            onSubmit={handleSubmitReview}
            className="mb-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-sm space-y-4 text-xs max-w-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-[#173E26]">
                {lang === 'bn' ? 'আপনার অভিজ্ঞতা শেয়ার করুন' : 'Share Your Honest Experience'}
              </h3>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="cursor-pointer p-0.5"
                    aria-label={`${s} star`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        s <= rating ? 'fill-[#EAA639] text-[#EAA639]' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder={t.reviewsAndSocial.yourName}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
              />
              <input
                type="text"
                placeholder={t.reviewsAndSocial.uttaraSector}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
              />
            </div>

            <textarea
              rows={3}
              required
              placeholder={t.reviewsAndSocial.shareFeedback}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E6E2D6] focus:outline-none focus:border-[#226B3A]"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="px-4 py-2 rounded-full bg-[#FAF6EC] text-[#4E5A4F] font-semibold cursor-pointer"
              >
                {t.reviewsAndSocial.cancel}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? (lang === 'bn' ? 'জমা হচ্ছে...' : 'Submitting...') : t.reviewsAndSocial.submit}</span>
              </button>
            </div>
          </form>
        )}

        {/* Real Reviews Display */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-[#E6E2D6] animate-pulse space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
                <div className="h-14 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl p-6 border border-[#E6E2D6] shadow-[0_3px_12px_rgba(23,62,38,0.04)] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-0.5 text-[#EAA639]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-[#EAA639]" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#226B3A] bg-[#E5F0DC]/80 px-2.5 py-0.5 rounded-full">
                        <BadgeCheck className="w-3 h-3" />
                        {lang === 'bn' ? 'কাস্টমার রিভিউ' : 'Customer Review'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#173E26] italic leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6E2D6]/70 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#E5F0DC] border border-[#226B3A]/20 flex items-center justify-center text-[#226B3A] font-serif font-bold text-sm shrink-0">
                      {rev.author_name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-bold text-xs text-[#173E26] truncate">
                        {rev.author_name}
                      </h4>
                      <p className="text-[11px] text-[#4E5A4F] truncate">
                        {rev.location || (lang === 'bn' ? 'উত্তরা, ঢাকা' : 'Uttara, Dhaka')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setActivePage((p) => (p - 1 + totalPages) % totalPages)}
                  aria-label="Previous reviews"
                  className="w-8 h-8 rounded-full bg-white border border-[#E6E2D6] flex items-center justify-center text-[#4E5A4F] hover:text-[#226B3A] hover:border-[#226B3A] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePage(idx)}
                      aria-label={`Page ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activePage ? 'w-5 bg-[#226B3A]' : 'w-2 bg-[#D6D2C4]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage((p) => (p + 1) % totalPages)}
                  aria-label="Next reviews"
                  className="w-8 h-8 rounded-full bg-white border border-[#E6E2D6] flex items-center justify-center text-[#4E5A4F] hover:text-[#226B3A] hover:border-[#226B3A] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-3xl p-8 border border-[#E6E2D6] text-center max-w-2xl mx-auto shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#E5F0DC] flex items-center justify-center text-[#226B3A] mx-auto">
              <MessageSquareQuote className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#173E26]">
              {lang === 'bn'
                ? 'এখনো কোনো রিভিউ জমা হয়নি'
                : 'Be the First Customer to Review'}
            </h3>
            <p className="text-xs text-[#4E5A4F] max-w-md mx-auto leading-relaxed">
              {lang === 'bn'
                ? 'এখানে শুধুমাত্র রিয়েল কাস্টমারদের রিভিউ দেখানো হয়। আপনি ফিটবাউল থেকে খাবার অর্ডার করে থাকলে আপনার অভিজ্ঞতা শেয়ার করুন।'
                : 'This section displays genuine feedback from real FITBOWL customers only. Ordered a bowl or energy ball? Share your experience!'}
            </p>
            {!showReviewForm && (
              <button
                type="button"
                onClick={() => setShowReviewForm(true)}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white text-xs font-bold transition-all cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-[#EAA639] text-[#EAA639]" />
                <span>{t.reviewsAndSocial.writeReview}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
