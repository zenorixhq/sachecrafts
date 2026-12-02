"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useSacheStore } from "@/store/useStore";

const ANNOUNCEMENTS = [
  "Over 20,000+ Happy Customers",
  "Handcrafted Crochet Made With Love",
  "Enjoy Free Shipping All Over Kerala",
  "17th May 2026 Kottakkal Workshop & LMS",
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cart = useSacheStore((s) => s.cart);

  useEffect(() => setMounted(true), []);

  const cartCount = mounted ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <header className="sticky top-0 z-50 bg-[#f5ebe0] border-b border-[#3b1623]/20">
      {/* Top Scrolling Marquee Announcement Bar */}
      <div
        role="region"
        aria-label="Announcement"
        className="bg-[#6d2e46] text-[#f5ebe0] overflow-hidden py-2 text-xs tracking-wide"
      >
        <div className="animate-marquee whitespace-nowrap">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center mx-6 font-medium">
              {text}
              <span className="ml-6 opacity-80">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main 3-Column Sticky Header (Crafto Arte layout) */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 grid grid-cols-3 items-center">
        {/* Left: Navigation Links (Desktop) / Hamburger (Mobile) */}
        <div className="flex items-center">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 -ml-2 text-[#3d081b]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-[#3d081b]">
            <Link href="/" className="hover:underline underline-offset-4">
              Home
            </Link>
            <Link href="/products" className="hover:underline underline-offset-4">
              Collections
            </Link>
            <Link
              href="/lms"
              className="font-semibold text-[#6d2e46] hover:underline underline-offset-4"
            >
              LMS
            </Link>
            <Link href="/#about" className="hover:underline underline-offset-4">
              About us
            </Link>
            <Link href="/#contact" className="hover:underline underline-offset-4">
              Contact
            </Link>
          </nav>
        </div>

        {/* Center: Logo + Brand Wordmark */}
        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-heading text-xl sm:text-2xl tracking-tight text-[#3b1623] font-semibold whitespace-nowrap"
          >
            <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-[#3b1623] shrink-0">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts Logo"
                fill
                className="object-cover"
                priority
              />
            </span>
            <span>Sachecrafts</span>
          </Link>
        </div>

        {/* Right: Minimalist Line-Art Icon Controls */}
        <div className="flex items-center justify-end gap-4 sm:gap-5 text-[#3d081b]">
          <Link href="/products" aria-label="Search" className="hover:opacity-70 transition-opacity">
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </Link>
          <Link href="/lms" aria-label="LMS Account" className="hover:opacity-70 transition-opacity">
            <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="relative hover:opacity-70 transition-opacity"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#910f3f] text-[#f2efdd] text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#3d081b]/20 bg-[#f2efdd] px-6 py-4 space-y-3 text-sm text-[#3d081b]">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1">
            Home
          </Link>
          <Link href="/products" onClick={() => setMobileOpen(false)} className="block py-1">
            Collections
          </Link>
          <Link
            href="/lms"
            onClick={() => setMobileOpen(false)}
            className="block py-1 font-semibold text-[#910f3f]"
          >
            LMS (Crochet Academy)
          </Link>
          <Link href="/#about" onClick={() => setMobileOpen(false)} className="block py-1">
            About us
          </Link>
          <Link href="/#contact" onClick={() => setMobileOpen(false)} className="block py-1">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
