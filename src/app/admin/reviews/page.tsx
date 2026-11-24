'use client';

import React, { useEffect, useState } from 'react';
import { MessageSquareQuote, Star, Check, X, ShieldCheck } from 'lucide-react';
import { Review } from '@/types/database';
import { getAllReviewsForAdmin, toggleReviewApproval } from '@/lib/supabase/service';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = async () => {
    try {
      const data = await getAllReviewsForAdmin();
      setReviews(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleToggle = async (reviewId: string, currentStatus: boolean) => {
    await toggleReviewApproval(reviewId, !currentStatus);
    loadReviews();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Customer Reviews Moderation
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            Review and approve customer testimonials before they appear publicly on the website.
          </p>
        </div>
        <div className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full w-fit">
          {reviews.filter((r) => r.is_approved).length} Approved / {reviews.length} Total
        </div>
      </div>

      {/* Review Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-[#6B726C]">Loading reviews...</div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E4EAE1] shadow-xs max-w-md mx-auto space-y-2">
          <MessageSquareQuote className="w-8 h-8 text-[#287A48]/50 mx-auto" />
          <h3 className="font-bold text-sm text-[#303631]">No customer reviews submitted yet</h3>
          <p className="text-xs text-[#6B726C]">When customers leave feedback on the website, they will appear here for verification.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`bg-white rounded-3xl p-6 border transition-all flex flex-col justify-between space-y-4 shadow-xs ${
                rev.is_approved ? 'border-[#E4EAE1]' : 'border-amber-300 bg-amber-50/20'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-[#EAA639]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#EAA639]" />
                    ))}
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rev.is_approved
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {rev.is_approved ? 'Published' : 'Pending Approval'}
                  </span>
                </div>

                <p className="text-xs text-[#303631] italic leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E4EAE1] flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-xs text-[#303631]">
                    {rev.author_name}
                  </h4>
                  <p className="text-[10px] text-[#6B726C]">{rev.location || 'Uttara, Dhaka'}</p>
                </div>

                <button
                  onClick={() => handleToggle(rev.id, rev.is_approved)}
                  className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                    rev.is_approved
                      ? 'bg-red-50 text-red-600 hover:bg-red-100'
                      : 'bg-[#287A48] text-white hover:bg-[#21663c]'
                  }`}
                >
                  {rev.is_approved ? (
                    <>
                      <X className="w-3.5 h-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" /> Approve &amp; Show
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
