"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Menu, X, GraduationCap } from "lucide-react";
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
    <header className="sticky top-0 z-50 bg-[#fcfaf7]/95 backdrop-blur-md border-b border-[#261f22]/8">
      {/* Quiet Top Workshop Strip */}
      <div className="bg-[#eef2e6] text-[#4f5d38] text-xs py-1.5 px-4 text-center">
        <span>
          17th May 2026 Kottakkal Crochet Workshop —{" "}
          <Link href="/lms#workshop" className="text-[#d9265c] underline underline-offset-2 font-medium">
            Reserve a seat
          </Link>
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Sachecrafts Mark & Wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 -ml-1.5 text-[#261f22] transition-colors hover:text-[#d9265c]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#261f22]/10 shrink-0">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts"
                fill
                className="object-cover"
                priority
              />
            </span>
            <span className="font-heading text-lg font-medium tracking-tight text-[#261f22]">
              Sachecrafts
            </span>
          </Link>
        </div>

        {/* Center: Quiet Sentence-Case Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm text-[#685e62]">
          <Link href="/" className="hover:text-[#261f22] transition-colors">
            Home
          </Link>
          <Link
            href="/products?category=Crochet%20Flowers"
            className="hover:text-[#261f22] transition-colors"
          >
            Crochet Flowers
          </Link>
          <Link
            href="/products?category=Amigurumi"
            className="hover:text-[#261f22] transition-colors"
          >
            Amigurumi
          </Link>
          <Link
            href="/products?category=Handmade%20Gifts"
            className="hover:text-[#261f22] transition-colors"
          >
            Handmade Gifts
          </Link>
          <Link
            href="/lms"
            className="inline-flex items-center gap-1.5 text-[#d9265c] font-medium hover:opacity-80 transition-opacity"
          >
            <GraduationCap className="w-4 h-4" strokeWidth={1.5} />
            LMS
          </Link>
        </nav>

        {/* Right: Wishlist & Bag */}
        <div className="flex items-center gap-2">
          <Link
            href="/products?wishlist=true"
            aria-label="Wishlist"
            className="relative p-2 rounded-lg text-[#685e62] hover:text-[#261f22] hover:bg-[#f5f1eb] transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {wishCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#d9265c] text-white text-[10px] font-medium tabular-nums flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#261f22] text-[#fcfaf7] text-xs font-medium hover:bg-[#d9265c] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-[11px] opacity-80">{cartCount}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#261f22]/8 bg-[#fcfaf7] px-6 py-4 space-y-2.5 text-sm text-[#685e62]">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-[#261f22]">
            Home
          </Link>
          <Link
            href="/products?category=Crochet%20Flowers"
            onClick={() => setMobileOpen(false)}
            className="block py-1 hover:text-[#261f22]"
          >
            Crochet Flowers
          </Link>
          <Link
            href="/products?category=Amigurumi"
            onClick={() => setMobileOpen(false)}
            className="block py-1 hover:text-[#261f22]"
          >
            Amigurumi
          </Link>
          <Link
            href="/products?category=Handmade%20Gifts"
            onClick={() => setMobileOpen(false)}
            className="block py-1 hover:text-[#261f22]"
          >
            Handmade Gifts
          </Link>
          <Link
            href="/lms"
            onClick={() => setMobileOpen(false)}
            className="block py-1 font-medium text-[#d9265c]"
          >
            LMS (Crochet Academy)
          </Link>
        </div>
      )}
    </header>
  );
}
