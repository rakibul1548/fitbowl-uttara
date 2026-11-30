'use client';

import React, { useEffect, useState } from 'react';
import { MessageSquareQuote, Star, Check, X, Plus, Trash2, Send } from 'lucide-react';
import { Review } from '@/types/database';
import {
  getAllReviewsForAdmin,
  toggleReviewApproval,
  createReview,
  deleteReview,
} from '@/lib/supabase/service';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, is_approved: !currentStatus } : r))
    );
    await toggleReviewApproval(reviewId, !currentStatus);
  };

  const handleDelete = async (rev: Review) => {
    if (!confirm(`Delete review from "${rev.author_name}"?`)) return;
    setReviews((prev) => prev.filter((r) => r.id !== rev.id));
    await deleteReview(rev.id);
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;
    setSubmitting(true);
    try {
      const created = await createReview({
        author_name: authorName.trim(),
        location: location.trim() || 'Uttara, Dhaka',
        rating,
        comment: comment.trim(),
      });
      if (created) {
        setReviews((prev) => [created, ...prev]);
      }
      setAuthorName('');
      setLocation('');
      setRating(5);
      setComment('');
      setShowAddModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Customer Reviews Management
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            Published customer reviews appear live above the website footer. Add, publish, hide, or delete reviews here.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full">
            {reviews.filter((r) => r.is_approved).length} Published / {reviews.length} Total
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Customer Review</span>
          </button>
        </div>
      </div>

      {/* Review Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-[#6B726C]">Loading reviews...</div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E4EAE1] shadow-xs max-w-md mx-auto space-y-3">
          <MessageSquareQuote className="w-8 h-8 text-[#287A48]/50 mx-auto" />
          <h3 className="font-bold text-sm text-[#303631]">No customer reviews submitted yet</h3>
          <p className="text-xs text-[#6B726C]">
            When customers leave feedback on the website, or when you add verified customer feedback from WhatsApp/Facebook, it appears live above the footer.
          </p>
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
                    {rev.is_approved ? 'Published' : 'Hidden'}
                  </span>
                </div>

                <p className="text-xs text-[#303631] italic leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E4EAE1] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="font-heading font-bold text-xs text-[#303631] truncate">
                    {rev.author_name}
                  </h4>
                  <p className="text-[10px] text-[#6B726C] truncate">{rev.location || 'Uttara, Dhaka'}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggle(rev.id, rev.is_approved)}
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                      rev.is_approved
                        ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                        : 'bg-[#287A48] text-white hover:bg-[#21663c]'
                    }`}
                  >
                    {rev.is_approved ? (
                      <>
                        <X className="w-3.5 h-3.5" /> Hide
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Publish
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(rev)}
                    className="p-1.5 bg-red-50 hover:bg-red-600 hover:text-white rounded-full text-red-600 transition-colors cursor-pointer"
                    aria-label={`Delete review from ${rev.author_name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Customer Review Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-[#E4EAE1] shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4EAE1]">
              <h3 className="font-heading font-black text-lg text-[#303631]">
                Add Real Customer Review
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-2 text-[#6B726C] hover:text-[#303631] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Tasnim Rahman"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                    Sector / Area
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Sector 11, Uttara"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                  Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className="cursor-pointer"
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

              <div>
                <label className="block font-bold text-[#303631] uppercase tracking-wide mb-1">
                  Customer Feedback *
                </label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write exact customer feedback..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAE1] focus:outline-none focus:border-[#287A48]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2 rounded-full bg-[#F1F5EF] text-[#6B726C] font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Saving...' : 'Publish Review'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
