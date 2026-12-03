"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Menu, X, GraduationCap, Sparkles } from "lucide-react";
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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      {/* Minimalistic Blush & Light Olive Top Strip */}
      <div className="bg-[#eef2e6] text-[#4f5d38] text-[11px] font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#ee2761]" />
        <span>
          Crochet Flowers • Amigurumi • Handmade Gifts —{" "}
          <Link href="/lms#workshop" className="text-[#ee2761] underline font-semibold">
            17th May Kottakkal Workshop
          </Link>
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Sachecrafts Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-1.5 -ml-1.5 text-[#464242]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#8a9a6b]/40 shadow-sm shrink-0">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts"
                fill
                className="object-cover"
                priority
              />
            </span>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#1f161a]">
              Sache<span className="text-[#ee2761]">crafts</span>
            </span>
          </Link>
        </div>

        {/* Center: Primary Categories + LMS Pill Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#f7f8fc] p-1.5 rounded-full border border-gray-100 text-xs font-medium text-[#464242]">
          <Link href="/" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#ee2761] transition-colors">
            Home
          </Link>
          <Link
            href="/products?category=Crochet%20Flowers"
            className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#ee2761] transition-colors"
          >
            Crochet Flowers
          </Link>
          <Link
            href="/products?category=Amigurumi"
            className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#ee2761] transition-colors"
          >
            Amigurumi
          </Link>
          <Link
            href="/products?category=Handmade%20Gifts"
            className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#ee2761] transition-colors"
          >
            Handmade Gifts
          </Link>
          <Link
            href="/lms"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#ee2761] text-white font-semibold shadow-sm hover:opacity-90 transition-opacity"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            LMS
          </Link>
        </nav>

        {/* Right: Wishlist & Bag Pills */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/products?wishlist=true"
            aria-label="Wishlist"
            className="relative p-2.5 rounded-full bg-[#eef2e6] hover:bg-[#fff1f7] text-[#4f5d38] hover:text-[#ee2761] transition-colors"
          >
            <Heart className="w-4 h-4" />
            {wishCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#ee2761] text-white text-[10px] font-bold flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f161a] text-white text-xs font-semibold hover:bg-[#ee2761] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[11px]">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-2.5 text-sm text-[#464242]">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1">
            Home
          </Link>
          <Link
            href="/products?category=Crochet%20Flowers"
            onClick={() => setMobileOpen(false)}
            className="block py-1"
          >
            Crochet Flowers
          </Link>
          <Link
            href="/products?category=Amigurumi"
            onClick={() => setMobileOpen(false)}
            className="block py-1"
          >
            Amigurumi
          </Link>
          <Link
            href="/products?category=Handmade%20Gifts"
            onClick={() => setMobileOpen(false)}
            className="block py-1"
          >
            Handmade Gifts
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
