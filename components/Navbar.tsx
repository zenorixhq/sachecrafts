"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useSacheStore } from "@/store/useStore";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cart = useSacheStore((s) => s.cart);
  const wishlist = useSacheStore((s) => s.wishlist);

  useEffect(() => setMounted(true), []);

  const cartCount = mounted ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const wishCount = mounted ? wishlist.length : 0;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[75px] flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-1.5 -ml-1.5 text-[#464242]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#ee2761] shrink-0">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts"
                fill
                className="object-cover"
                priority
              />
            </span>
            <div className="leading-none">
              <span className="block font-heading text-lg sm:text-xl font-bold tracking-tight text-[#ee2761] uppercase">
                SACHECRAFTS
              </span>
              <span className="block text-[10px] tracking-widest text-[#464242] lowercase">
                crochet &amp; lms
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation (DiecutsMart 4 links + LMS) */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#464242]">
          <Link
            href="/products"
            className="inline-flex items-center gap-1 hover:text-[#ee2761] transition-colors"
          >
            Our Picks <ChevronDown className="w-3.5 h-3.5" />
          </Link>
          <Link href="/products?category=Amigurumi" className="hover:text-[#ee2761] transition-colors">
            Popular Picks
          </Link>
          <Link href="/products?category=Bags%20%26%20Totes" className="hover:text-[#ee2761] transition-colors">
            New &amp; Fresh
          </Link>
          <Link href="/products?category=DIY%20Kits" className="hover:text-[#ee2761] transition-colors">
            Gift Picks
          </Link>
          <Link
            href="/lms"
            className="px-3.5 py-1 rounded-full bg-[#fff1f7] text-[#ee2761] font-semibold hover:bg-[#ee2761] hover:text-white transition-colors"
          >
            LMS
          </Link>
        </nav>

        {/* Right: 4 Utility Icon Buttons */}
        <div className="flex items-center gap-4 text-[#121212]">
          <Link href="/products" aria-label="Search" className="hover:text-[#ee2761] transition-colors">
            <Search className="w-5 h-5" strokeWidth={1.8} />
          </Link>
          <Link href="/lms" aria-label="Account" className="hidden sm:inline-flex hover:text-[#ee2761] transition-colors">
            <User className="w-5 h-5" strokeWidth={1.8} />
          </Link>
          <Link
            href="/products?wishlist=true"
            aria-label="Wishlist"
            className="relative hover:text-[#ee2761] transition-colors"
          >
            <Heart className="w-5 h-5" strokeWidth={1.8} />
            {wishCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#ee2761] text-white text-[10px] font-bold flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="relative hover:text-[#ee2761] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#ee2761] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-3 text-sm text-[#464242]">
          <Link href="/products" onClick={() => setMobileOpen(false)} className="block py-1">
            Our Picks
          </Link>
          <Link href="/products?category=Amigurumi" onClick={() => setMobileOpen(false)} className="block py-1">
            Popular Picks
          </Link>
          <Link href="/products?category=Bags%20%26%20Totes" onClick={() => setMobileOpen(false)} className="block py-1">
            New &amp; Fresh
          </Link>
          <Link href="/products?category=DIY%20Kits" onClick={() => setMobileOpen(false)} className="block py-1">
            Gift Picks
          </Link>
          <Link
            href="/lms"
            onClick={() => setMobileOpen(false)}
            className="block py-1 font-semibold text-[#ee2761]"
          >
            LMS (Crochet Academy)
          </Link>
        </div>
      )}
    </header>
  );
}
