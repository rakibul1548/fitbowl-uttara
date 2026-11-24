'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { loginAdmin } from '@/lib/auth/adminAuth';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@fitbowl.com');
  const [password, setPassword] = useState('Fitbowl2026!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await loginAdmin(email, password);
    if (res.success) {
      router.push('/admin');
    } else {
      setError(res.error || 'Authentication failed. Please verify credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF9EF] px-4 py-12">
      
      {/* Back to website link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-bold text-[#6B726C] hover:text-[#287A48] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Return to Website
        </Link>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-[#E4EAE1] shadow-xl space-y-6">
        
        {/* Logo and title */}
        <div className="text-center space-y-2">
          <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-[#287A48]/30 shadow-xs mb-3">
            <Image
              src="/images/fitbowl-logo.jpg"
              alt="FITBOWL – UTTARA"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-[#303631]">
            FITBOWL Admin Portal
          </h1>
          <p className="text-xs text-[#6B726C]">
            Sign in to manage orders, products, customers, and store settings.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fitbowl.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E4EAE1] text-sm focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/20"
              />
            </div>
          </div>

          {/* Quick Demo Credentials Info */}
          <div className="p-3 rounded-xl bg-[#F1F5EF] border border-[#287A48]/20 text-[11px] text-[#1E5638] space-y-0.5">
            <p className="font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#287A48]" /> Pre-configured Credentials:
            </p>
            <p>Email: <span className="font-mono font-bold">admin@fitbowl.com</span></p>
            <p>Password: <span className="font-mono font-bold">Fitbowl2026!</span></p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-[11px] text-center text-[#6B726C]">
          Protected by Supabase Authentication &amp; Role-based Access Control (RLS).
        </p>

      </div>
    </div>
  );
}
