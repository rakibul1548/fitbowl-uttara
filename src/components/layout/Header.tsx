'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingCart, ArrowRight, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItemsCount, openCart } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Menu', href: '/menu' },
    { name: 'Reviews', href: '/#reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF6EC]/95 backdrop-blur-md shadow-xs py-3 border-b border-[#E6E2D6]'
          : 'bg-[#FAF6EC] py-3.5 border-b border-[#E6E2D6]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Original FITBOWL Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#226B3A]/20 shadow-xs">
              <Image
                src="/images/fitbowl-logo.jpg"
                alt="FITBOWL – UTTARA"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-black text-xl tracking-tight text-[#173E26]">
                FIT<span className="text-[#4B9B36]">BOWL</span>
              </span>
              <span className="text-[9px] font-bold tracking-[0.22em] text-[#4E5A4F] uppercase mt-1">
                — UTTARA —
              </span>
            </div>
          </Link>

          {/* Center: Clean Horizontal Nav Links with Active Underline */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive =
                (link.href === '/' && pathname === '/') ||
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[13.5px] font-medium transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-[#173E26] font-semibold border-[#226B3A]'
                      : 'text-[#4E5A4F] border-transparent hover:text-[#226B3A]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Cart Icon + Green Badge + Order Now Pill */}
          <div className="flex items-center space-x-3 sm:space-x-4 shrink-0">
            <button
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative p-2 rounded-full text-[#173E26] hover:bg-[#E5F0DC]/70 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={2} />
              <span className="absolute -top-0.5 -right-0.5 bg-[#226B3A] text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                {totalItemsCount}
              </span>
            </button>

            <Link
              href="/menu"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#226B3A] hover:bg-[#19542D] text-white font-semibold text-xs transition-all shadow-sm active:scale-95 group"
            >
              <span>Order Now</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-[#173E26] hover:bg-[#E5F0DC] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6EC] border-t border-[#E6E2D6] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#173E26] hover:bg-[#E5F0DC]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Link
              href="/menu"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#226B3A] text-white font-semibold text-sm shadow-sm"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
