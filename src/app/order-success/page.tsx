'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Order } from '@/types/database';
import { useLanguage } from '@/context/LanguageContext';
import {
  getLocalizedCartItemName,
  getLocalizedAddOnName,
  getLocalizedAreaName,
} from '@/lib/i18n/translations';
import { CheckCircle, Clock, MessageCircle, Printer, Star, Send } from 'lucide-react';
import { createReview } from '@/lib/supabase/service';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumberParam = searchParams.get('orderId');
  const { lang, t } = useLanguage();
  const [order, setOrder] = useState<Order | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSending, setReviewSending] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#226B3A', '#A3CF45', '#EAA639', '#FAF6EC'],
      });
    } catch {
      // ignore
    }

    try {
      const cached = sessionStorage.getItem('fitbowl_last_order');
      if (cached) {
        setOrder(JSON.parse(cached));
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const displayOrderNumber = order?.order_number || orderNumberParam || 'FB-8942';

  const handlePrint = () => {
    window.print();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello FITBOWL Uttara! I just placed order #${displayOrderNumber}. Looking forward to my fresh wholesome meal!`
  );

  const handleOrderReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setReviewSending(true);
    try {
      await createReview({
        author_name: order?.customer_name || (lang === 'bn' ? 'ফিটবাউল কাস্টমার' : 'FITBOWL Customer'),
        location: order?.delivery_area || 'Uttara, Dhaka',
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setReviewSubmitted(true);
      setReviewComment('');
    } finally {
      setReviewSending(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      
      <div className="text-center space-y-3 mb-10">
        <div className="w-20 h-20 rounded-full bg-[#E5F0DC] border-4 border-[#226B3A]/30 flex items-center justify-center text-[#226B3A] mx-auto shadow-sm">
          <CheckCircle className="w-10 h-10" />
        </div>
        <span className="inline-block bg-[#E5F0DC] text-[#226B3A] text-xs font-black uppercase px-4 py-1 rounded-full">
          {t.orderSuccess.badge}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173E26] font-serif">
          {t.orderSuccess.title}
        </h1>
        <p className="text-sm text-[#4E5A4F] max-w-md mx-auto">
          {t.orderSuccess.subtitlePrefix}{' '}
          <strong className="text-[#226B3A]">#{displayOrderNumber}</strong>{' '}
          {t.orderSuccess.subtitleSuffix}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E6E2D6] shadow-md space-y-6">
        
        <div className="flex flex-wrap items-center justify-between pb-6 border-b border-[#E6E2D6] gap-4">
          <div>
            <span className="text-[11px] font-bold text-[#4E5A4F] uppercase tracking-wider block">
              {t.orderSuccess.orderRef}
            </span>
            <span className="font-heading font-black text-xl text-[#173E26]">
              #{displayOrderNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#A3CF45]/30 text-[#173E26] font-bold px-3 py-1 rounded-full">
              {t.orderSuccess.statusLabel} {order?.status || 'Pending'}
            </span>
            <span className="text-xs bg-[#E5F0DC] text-[#226B3A] font-bold px-3 py-1 rounded-full">
              {t.orderSuccess.paymentLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FAF6EC] border border-[#E6E2D6] text-xs text-[#173E26]">
          <div className="space-y-1">
            <p className="font-bold text-[#4E5A4F] uppercase tracking-wide text-[10px]">
              {t.orderSuccess.recipient}
            </p>
            <p className="font-bold text-sm">{order?.customer_name || 'Valued Customer'}</p>
            <p className="text-[#4E5A4F]">{order?.customer_phone || '+880 17XXXXXXXX'}</p>
          </div>

          <div className="space-y-1">
            <p className="font-bold text-[#4E5A4F] uppercase tracking-wide text-[10px]">
              {t.orderSuccess.deliveryArea}
            </p>
            <p className="font-bold text-sm">
              {getLocalizedAreaName(order?.delivery_area || 'Uttara, Dhaka', lang)}
            </p>
            <p className="text-[#4E5A4F]">{order?.delivery_address || 'Sector 11, Uttara'}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#E5F0DC]/60 border border-[#226B3A]/20 flex items-center space-x-3 text-xs text-[#173E26]">
          <Clock className="w-5 h-5 text-[#226B3A] shrink-0" />
          <span>
            <strong>{t.orderSuccess.estDeliveryStrong}</strong> {t.orderSuccess.estDeliveryRest}
          </span>
        </div>

        {order?.items && order.items.length > 0 && (
          <div className="space-y-4 pt-2">
            <h3 className="font-heading font-bold text-sm text-[#173E26] uppercase tracking-wide">
              {t.orderSuccess.purchasedItems}
            </h3>
            <div className="divide-y divide-[#E6E2D6]">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#173E26]">
                      {item.quantity}x {getLocalizedCartItemName(item.product_name, lang)}
                    </span>
                    {item.add_ons && item.add_ons.length > 0 && (
                      <p className="text-[10px] text-[#226B3A]">
                        +{' '}
                        {item.add_ons
                          .map((a: any) => `${getLocalizedAddOnName(a.name, lang)} (৳${a.price})`)
                          .join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="font-bold text-[#226B3A]">৳{item.total_price}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E6E2D6] space-y-2 text-xs">
              <div className="flex justify-between text-[#4E5A4F]">
                <span>{t.orderSuccess.itemsSubtotal}</span>
                <span className="font-bold text-[#173E26]">৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#4E5A4F]">
                <span>{t.orderSuccess.deliveryCharge}</span>
                <span className="font-bold text-[#173E26]">
                  {order.delivery_fee <= 0 ? (lang === 'bn' ? 'ফ্রি' : 'Free') : `৳${order.delivery_fee}`}
                </span>
              </div>
              <div className="border-t border-[#E6E2D6] pt-2 flex justify-between font-black text-base text-[#173E26]">
                <span>{t.orderSuccess.totalDue}</span>
                <span className="font-heading text-xl text-[#226B3A]">৳{order.total_amount}</span>
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`https://wa.me/8801963957650?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-98"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.orderSuccess.trackWhatsapp}</span>
          </a>

          <button
            onClick={handlePrint}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white hover:bg-[#E5F0DC]/50 text-[#173E26] border border-[#E6E2D6] font-bold text-xs transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#4E5A4F]" />
            <span>{t.orderSuccess.printReceipt}</span>
          </button>
        </div>

      </div>

      <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D6] shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-heading font-bold text-base text-[#173E26]">
              {lang === 'bn' ? 'আপনার অর্ডার অভিজ্ঞতা কেমন ছিল?' : 'How was your ordering experience?'}
            </h3>
            <p className="text-xs text-[#4E5A4F] mt-0.5">
              {lang === 'bn'
                ? 'আপনার মতামত সরাসরি আমাদের হোমপেজের রিভিউ সেকশনে দেখানো হবে।'
                : 'Your real review will appear on our homepage customer reviews section.'}
            </p>
          </div>
          {!reviewSubmitted && (
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setReviewRating(s)}
                  className="cursor-pointer p-0.5"
                  aria-label={`${s} star`}
                >
                  <Star
                    className={`w-5 h-5 ${
                      s <= reviewRating ? 'fill-[#EAA639] text-[#EAA639]' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {reviewSubmitted ? (
          <div className="p-3.5 rounded-2xl bg-[#E5F0DC] text-[#173E26] text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#226B3A] shrink-0" />
            <span>
              {lang === 'bn'
                ? 'ধন্যবাদ! আপনার রিভিউটি সফলভাবে যুক্ত হয়েছে।'
                : 'Thank you! Your real customer review is now live on our site.'}
            </span>
          </div>
        ) : (
          <form onSubmit={handleOrderReview} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'খাবার বা অর্ডার সম্পর্কে আপনার মতামত লিখুন...'
                  : 'Write a quick review about your bowl or experience...'
              }
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#E6E2D6] text-xs focus:outline-none focus:border-[#226B3A]"
            />
            <button
              type="submit"
              disabled={reviewSending}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{reviewSending ? (lang === 'bn' ? 'পাঠানো হচ্ছে...' : 'Submitting...') : (lang === 'bn' ? 'রিভিউ দিন' : 'Submit Review')}</span>
            </button>
          </form>
        )}
      </div>

      <div className="mt-8 text-center space-x-4">
        <Link href="/" className="inline-flex items-center text-xs font-bold text-[#226B3A] hover:underline">
          {t.orderSuccess.returnHome}
        </Link>
        <span className="text-[#4E5A4F]">•</span>
        <Link href="/menu" className="inline-flex items-center text-xs font-bold text-[#226B3A] hover:underline">
          {t.orderSuccess.orderMore}
        </Link>
      </div>

    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center p-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#226B3A]" />
            </div>
          }
        >
          <OrderSuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
