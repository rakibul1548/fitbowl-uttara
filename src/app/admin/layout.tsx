'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { isAdminLoggedIn, logoutAdmin } from '@/lib/auth/adminAuth';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  UtensilsCrossed, 
  Users, 
  MessageSquareQuote, 
  Settings, 
  LogOut, 
  ExternalLink,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    // If on login page, don't redirect
    if (pathname === '/admin/login') {
      setChecked(true);
      return;
    }

    if (!isAdminLoggedIn()) {
      router.push('/admin/login');
    } else {
      setChecked(true);
    }
  }, [pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF9EF]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#287A48]" />
      </div>
    );
  }

  const navLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Products', href: '/admin/products', icon: UtensilsCrossed },
    { name: 'Customers', href: '/admin/customers', icon: Users },
    { name: 'Reviews', href: '/admin/reviews', icon: MessageSquareQuote },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logoutAdmin();
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F8F4] flex flex-col md:flex-row text-[#303631]">
      
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#1E5638] text-white p-4 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/30">
            <Image src="/images/fitbowl-logo.jpg" alt="FITBOWL" fill className="object-cover" />
          </div>
          <span className="font-heading font-black text-sm tracking-wide">FITBOWL ADMIN</span>
        </div>
        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 text-white hover:bg-white/10 rounded-lg"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar for Desktop & Mobile Overlay */}
      <aside
        className={`${
          mobileNavOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#1E5638] text-white flex flex-col shrink-0 min-h-screen sticky top-0 z-30 transition-all`}
      >
        {/* Brand header */}
        <div className="p-6 border-b border-white/10 flex items-center space-x-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#A3CF45]/40 shadow-sm">
            <Image
              src="/images/fitbowl-logo.jpg"
              alt="FITBOWL – UTTARA"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-lg text-white leading-tight">
              FITBOWL
            </span>
            <span className="text-[10px] font-bold text-[#A3CF45] uppercase tracking-wider">
              Uttara • Admin Portal
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#A3CF45] text-[#1E5638] shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Canvas */}
      <main className="flex-1 overflow-x-hidden min-h-screen p-4 sm:p-6 lg:p-10">
        {children}
      </main>

    </div>
  );
}
