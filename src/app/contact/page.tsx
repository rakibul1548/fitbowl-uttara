'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    sector: 'Sector 11',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF]">
      <Header />

      <main className="flex-1 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#303631] font-heading tracking-tight">
              GET IN <span className="font-serif italic font-normal text-[#287A48]">TOUCH</span>
            </h1>
            <p className="mt-3 text-base text-[#6B726C]">
              Have a question about our ingredients, bulk orders, or subscription delivery in Uttara? We would love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left: Contact Info & WhatsApp CTA */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-[#E4EAE1] shadow-xs space-y-6">
                <h2 className="text-xl font-bold font-heading text-[#303631]">
                  FITBOWL – UTTARA
                </h2>

                <div className="space-y-5 text-sm text-[#303631]">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Our Location</p>
                      <p className="text-xs text-[#6B726C] mt-0.5">
                        Sector 11, Uttara, Dhaka 1230, Bangladesh
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Order Hotline</p>
                      <p className="text-xs text-[#6B726C] mt-0.5">+880 1711-234567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Email Us</p>
                      <p className="text-xs text-[#6B726C] mt-0.5">orders@fitbowl-uttara.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48] shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Kitchen Operating Hours</p>
                      <p className="text-xs text-[#6B726C] mt-0.5">8:00 AM – 10:00 PM (7 Days a Week)</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/8801711234567?text=Hi%20FITBOWL,%20I%20would%20like%20to%20order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all active:scale-98"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Delivery info card */}
              <div className="bg-[#1E5638] text-white rounded-3xl p-6 shadow-md">
                <h3 className="font-heading font-bold text-base text-[#A3CF45] mb-2">
                  Delivery Coverage in Uttara
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  We deliver fresh to Uttara Sectors 1 through 18, Uttara DOHS, and Jasimuddin Road. Orders are packaged in insulated, eco-conscious boxes to preserve freshness.
                </p>
              </div>
            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#E4EAE1] shadow-xs">
              <h2 className="text-2xl font-bold font-heading text-[#303631] mb-2">
                Send Us a Message
              </h2>
              <p className="text-xs text-[#6B726C] mb-8">
                Fill in your details below and our team will get back to you shortly.
              </p>

              {submitted ? (
                <div className="p-8 bg-[#F1F5EF] rounded-2xl border border-[#287A48]/30 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#287A48] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#303631]">Message Received!</h3>
                  <p className="text-xs text-[#6B726C] max-w-sm mx-auto">
                    Thank you for reaching out to FITBOWL. One of our wellness coordinators will reply within 30 minutes.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', sector: 'Sector 11', message: '' });
                    }}
                    className="mt-4 px-6 py-2 rounded-full bg-[#287A48] text-white text-xs font-bold"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Farhan Chowdhury"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 017XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                      Your Sector / Area in Uttara
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sector 11, Road 12"
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
                      How Can We Help You?
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Ask about ingredients, delivery times, or custom bulk orders..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-black text-sm uppercase tracking-wider transition-all shadow-md active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
