'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Order } from '@/types/database';
import { 
  CheckCircle, 
  MapPin, 
  Clock, 
  Phone, 
  ShoppingBag, 
  MessageCircle, 
  Printer, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumberParam = searchParams.get('orderId');
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Fire confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#287A48', '#A3CF45', '#EAA639', '#FFF9EF'],
      });
    } catch (e) {
      // ignore
    }

    // Try reading cached order receipt from sessionStorage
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

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      
      {/* Celebration Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="w-20 h-20 rounded-full bg-[#F1F5EF] border-4 border-[#287A48]/30 flex items-center justify-center text-[#287A48] mx-auto shadow-sm">
          <CheckCircle className="w-10 h-10" />
        </div>
        <span className="inline-block bg-[#F1F5EF] text-[#287A48] text-xs font-black uppercase px-4 py-1 rounded-full">
          Order Successfully Placed
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#303631] font-heading">
          Thank you for choosing FITBOWL!
        </h1>
        <p className="text-sm text-[#6B726C] max-w-md mx-auto">
          Your order <strong className="text-[#287A48]">#{displayOrderNumber}</strong> has been received by our Uttara kitchen. We are preparing it fresh with wholesome ingredients.
        </p>
      </div>

      {/* Order Receipt Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E4EAE1] shadow-md space-y-6">
        
        {/* Order Meta Bar */}
        <div className="flex flex-wrap items-center justify-between pb-6 border-b border-[#E4EAE1] gap-4">
          <div>
            <span className="text-[11px] font-bold text-[#6B726C] uppercase tracking-wider block">
              Order Reference
            </span>
            <span className="font-heading font-black text-xl text-[#303631]">
              #{displayOrderNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-[#A3CF45]/30 text-[#1E5638] font-bold px-3 py-1 rounded-full">
              Status: {order?.status || 'Pending Preparation'}
            </span>
            <span className="text-xs bg-[#F1F5EF] text-[#287A48] font-bold px-3 py-1 rounded-full">
              Payment: Cash on Delivery
            </span>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FFF9EF] border border-[#E4EAE1] text-xs text-[#303631]">
          <div className="space-y-1">
            <p className="font-bold text-[#6B726C] uppercase tracking-wide text-[10px]">Recipient</p>
            <p className="font-bold text-sm">{order?.customer_name || 'Valued Customer'}</p>
            <p className="text-[#6B726C]">{order?.customer_phone || '+880 17XXXXXXXX'}</p>
          </div>

          <div className="space-y-1">
            <p className="font-bold text-[#6B726C] uppercase tracking-wide text-[10px]">Delivery Area</p>
            <p className="font-bold text-sm">{order?.delivery_area || 'Uttara, Dhaka'}</p>
            <p className="text-[#6B726C]">{order?.delivery_address || 'Sector 11, Uttara'}</p>
          </div>
        </div>

        {/* Estimated Time Notice */}
        <div className="p-4 rounded-2xl bg-[#F1F5EF] border border-[#287A48]/20 flex items-center space-x-3 text-xs text-[#1E5638]">
          <Clock className="w-5 h-5 text-[#287A48] shrink-0" />
          <span>
            <strong>Estimated Delivery: 30 – 40 minutes</strong> across Uttara. Our rider will contact your mobile number when arriving.
          </span>
        </div>

        {/* Itemized Receipt */}
        {order?.items && order.items.length > 0 && (
          <div className="space-y-4 pt-2">
            <h3 className="font-heading font-bold text-sm text-[#303631] uppercase tracking-wide">
              Purchased Items
            </h3>
            <div className="divide-y divide-[#E4EAE1]">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#303631]">
                      {item.quantity}x {item.product_name}
                    </span>
                    {item.add_ons && item.add_ons.length > 0 && (
                      <p className="text-[10px] text-[#287A48]">
                        + {item.add_ons.map((a: any) => `${a.name} (৳${a.price})`).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="font-bold text-[#287A48]">
                    ৳{item.total_price}
                  </span>
                </div>
              ))}
            </div>

            {/* Total Breakdown */}
            <div className="pt-4 border-t border-[#E4EAE1] space-y-2 text-xs">
              <div className="flex justify-between text-[#6B726C]">
                <span>Items Subtotal</span>
                <span className="font-bold text-[#303631]">৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B726C]">
                <span>Delivery Charge</span>
                <span className="font-bold text-[#303631]">৳{order.delivery_fee}</span>
              </div>
              <div className="border-t border-[#E4EAE1] pt-2 flex justify-between font-black text-base text-[#303631]">
                <span>Total Amount Due (COD)</span>
                <span className="font-heading text-xl text-[#287A48]">৳{order.total_amount}</span>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`https://wa.me/8801711234567?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-98"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Track on WhatsApp</span>
          </a>

          <button
            onClick={handlePrint}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white hover:bg-[#F1F5EF] text-[#303631] border border-[#E4EAE1] font-bold text-xs transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#6B726C]" />
            <span>Print Receipt</span>
          </button>
        </div>

      </div>

      {/* Return to Home / Menu */}
      <div className="mt-8 text-center space-x-4">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-bold text-[#287A48] hover:underline"
        >
          Return to Homepage
        </Link>
        <span className="text-[#6B726C]">•</span>
        <Link
          href="/menu"
          className="inline-flex items-center text-xs font-bold text-[#287A48] hover:underline"
        >
          Order More Wholesome Food
        </Link>
      </div>

    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex-1 flex items-center justify-center p-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#287A48]" />
          </div>
        }>
          <OrderSuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
