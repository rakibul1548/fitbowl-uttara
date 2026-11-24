'use client';

import React, { useEffect, useState } from 'react';
import { Star, MessageSquareQuote, CheckCircle, Send } from 'lucide-react';
import { Review } from '@/types/database';
import { getReviews } from '@/lib/supabase/service';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [location, setLocation] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getReviews();
        setReviews(data);
      } catch (e) {
        console.error('Error loading reviews:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;

    try {
      const stored = localStorage.getItem('fitbowl_reviews_v1');
      const allReviews: Review[] = stored ? JSON.parse(stored) : [];
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        author_name: authorName.trim(),
        location: location.trim() || 'Uttara, Dhaka',
        rating,
        comment: comment.trim(),
        is_approved: false,
        created_at: new Date().toISOString(),
      };
      localStorage.setItem('fitbowl_reviews_v1', JSON.stringify([newReview, ...allReviews]));
      setSubmitted(true);
      setShowReviewForm(false);
      setAuthorName('');
      setLocation('');
      setComment('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-[#FBF8F1] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Serif Heading Matching Reference */}
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#232B24]">
            What Our Customers Say
          </h2>
        </div>

        {submitted && (
          <div className="max-w-md mx-auto mb-8 bg-[#F1F5EF] border border-[#1B5E34]/30 text-[#1B5E34] px-4 py-3 rounded-2xl flex items-center gap-3 text-xs">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>Thank you! Your review has been submitted and will appear once approved.</span>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#E8E3D9] animate-pulse space-y-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full mx-auto" />
                <div className="h-3 bg-gray-100 rounded w-1/3 mx-auto" />
                <div className="h-14 bg-gray-100 rounded" />
                <div className="h-3 bg-gray-100 rounded w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {reviews.slice(0, 3).map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl p-6 border border-[#E8E3D9] shadow-[0_2px_10px_rgba(0,0,0,0.03)] text-center flex flex-col justify-between items-center"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#1B5E34] font-bold text-xs mb-2.5">
                      {rev.author_name.charAt(0)}
                    </div>

                    <div className="flex items-center justify-center space-x-0.5 text-[#EAA639] mb-3">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#EAA639]" />
                      ))}
                    </div>

                    <p className="text-xs text-[#656C64] italic leading-relaxed mb-4">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-xs text-[#232B24]">
                      {rev.author_name}
                    </h4>
                    {rev.location && (
                      <p className="text-[10px] text-[#656C64]">{rev.location}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle Pagination Dots Matching Reference */}
            <div className="flex items-center justify-center space-x-1.5 mt-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1B5E34]" />
              <span className="w-2 h-2 rounded-full bg-[#D4DAD1]" />
              <span className="w-2 h-2 rounded-full bg-[#D4DAD1]" />
              <span className="w-2 h-2 rounded-full bg-[#D4DAD1]" />
            </div>
          </>
        ) : (
          /* Clean Brand Message when no verified reviews are present */
          <div className="max-w-xl mx-auto bg-white rounded-2xl p-8 border border-[#E8E3D9] shadow-[0_2px_10px_rgba(0,0,0,0.03)] text-center">
            <div className="w-12 h-12 rounded-full bg-[#F1F5EF] flex items-center justify-center text-[#1B5E34] mx-auto mb-3">
              <MessageSquareQuote className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#232B24] mb-1.5">
              Freshly Crafted for Uttara
            </h3>
            <p className="text-xs text-[#656C64] leading-relaxed max-w-md mx-auto mb-5">
              We prepare every wholesome bowl, salad, and snack fresh to order daily. Ordered from FITBOWL? Share your honest experience with our community!
            </p>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="inline-flex items-center px-6 py-2 rounded-full bg-[#1B5E34] hover:bg-[#154A29] text-white text-xs font-medium transition-all shadow-xs cursor-pointer"
            >
              Share Your Review
            </button>
          </div>
        )}

        {reviews.length > 0 && !showReviewForm && (
          <div className="mt-5 text-center">
            <button
              onClick={() => setShowReviewForm(true)}
              className="text-[11px] font-medium text-[#1B5E34] hover:underline cursor-pointer"
            >
              + Leave a Review
            </button>
          </div>
        )}

        {showReviewForm && (
          <div className="max-w-md mx-auto mt-6 bg-white rounded-2xl p-6 border border-[#E8E3D9] shadow-md">
            <h3 className="font-serif text-base font-bold text-[#232B24] mb-1">
              Write a Review
            </h3>
            <p className="text-[11px] text-[#656C64] mb-4">
              Verified by our team before publishing.
            </p>
            <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3D9] focus:outline-none focus:border-[#1B5E34]"
              />
              <input
                type="text"
                placeholder="Location (e.g. Sector 11, Uttara)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3D9] focus:outline-none focus:border-[#1B5E34]"
              />
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating ? 'fill-[#EAA639] text-[#EAA639]' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                required
                rows={3}
                placeholder="Share what you loved..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3D9] focus:outline-none focus:border-[#1B5E34]"
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-4 py-1.5 text-[#656C64]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-full bg-[#1B5E34] text-white font-medium flex items-center gap-1.5"
                >
                  <Send className="w-3 h-3" /> Submit
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </section>
  );
}
