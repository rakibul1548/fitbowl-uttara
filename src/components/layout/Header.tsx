'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItemsCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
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
          ? 'bg-[#FBF8F1]/95 backdrop-blur-md shadow-xs py-3 border-b border-[#E8E3D9]'
          : 'bg-[#FBF8F1] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Original FITBOWL Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#1B5E34]/20 shadow-xs">
              <Image
                src="/images/fitbowl-logo.jpg"
                alt="FITBOWL – UTTARA"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl tracking-tight text-[#1B5E34] leading-none">
                FITBOWL
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#656C64] uppercase mt-1">
                Uttara
              </span>
            </div>
          </Link>

          {/* Center: Clean Horizontal Nav Links matching reference */}
          <nav className="hidden md:flex items-center space-x-7 lg:space-x-9">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[13.5px] font-medium text-[#353D36] hover:text-[#1B5E34] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right: Cart Icon + Order Now Pill Button */}
          <div className="flex items-center space-x-3 sm:space-x-4 shrink-0">
            <button
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative p-2 rounded-full text-[#232B24] hover:text-[#1B5E34] hover:bg-[#F1F5EF] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#1B5E34] text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                  {totalItemsCount}
                </span>
              )}
            </button>

            <Link
              href="/menu"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1B5E34] hover:bg-[#154A29] text-white font-medium text-[13px] transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              Order Now
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-[#232B24] hover:bg-[#F1F5EF] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FBF8F1] border-t border-[#E8E3D9] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#232B24] hover:bg-[#F1F5EF] hover:text-[#1B5E34]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Link
              href="/menu"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block text-center px-6 py-2.5 rounded-full bg-[#1B5E34] text-white font-medium text-sm shadow-sm"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
