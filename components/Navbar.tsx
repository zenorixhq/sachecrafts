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
    <header className="sticky top-0 z-50 bg-[#fcfaf7]/95 backdrop-blur-md border-b border-[#3b1623]/10 text-[#3b1623]">
      {/* Top Workshop Banner */}
      <div className="bg-[#eef2e6] text-[#4f5d38] text-xs py-1.5 px-4 text-center">
        <span>
          17th May 2026 Kottakkal Crochet Workshop —{" "}
          <Link href="/lms#workshop" className="text-[#6d2e46] underline underline-offset-2 font-medium">
            Reserve a seat
          </Link>
        </span>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 h-16 grid grid-cols-3 items-center">
        {/* Left: Mobile Menu Button + Desktop Nav */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 -ml-1.5 text-[#3b1623] transition-colors hover:text-[#6d2e46]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#3b1623]/80">
            <Link href="/" className="hover:text-[#6d2e46] transition-colors">
              Home
            </Link>
            <Link
              href="/products?category=Crochet%20Flowers"
              className="hover:text-[#6d2e46] transition-colors whitespace-nowrap"
            >
              Crochet Flowers
            </Link>
            <Link
              href="/products?category=Amigurumi"
              className="hover:text-[#6d2e46] transition-colors"
            >
              Amigurumi
            </Link>
            <Link
              href="/hamper"
              className="hover:text-[#d9265c] transition-colors whitespace-nowrap"
            >
              Custom Order
            </Link>
            <Link
              href="/lms"
              className="inline-flex items-center gap-1 font-medium text-[#6d2e46] hover:opacity-80 transition-opacity"
            >
              <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.5} />
              LMS
            </Link>
          </nav>
        </div>

        {/* Center: Rounded Logo + Wordmark */}
        <div className="flex justify-center">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-10 h-10 rounded-full overflow-hidden border border-[#6d2e46]/30 shrink-0">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts"
                fill
                className="object-cover"
                priority
              />
            </span>
            <span className="font-heading text-lg font-medium tracking-tight text-[#3b1623] whitespace-nowrap">
              Sache<span className="text-[#d9265c]">crafts</span>
            </span>
          </Link>
        </div>

        {/* Right: Wishlist & Bag */}
        <div className="flex items-center justify-end gap-2">
          <Link
            href="/products?wishlist=true"
            aria-label="Wishlist"
            className="relative p-2 rounded-lg text-[#6d2e46] hover:bg-[#f5f1eb] transition-colors"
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
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#3b1623] text-[#fcfaf7] text-xs font-medium hover:bg-[#6d2e46] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-[11px] opacity-90">{cartCount}</span>
          </Link>
        </div>

        {/* Mobile Overlay Drawer */}
        {mobileOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full z-50 border-b border-[#3b1623]/15 bg-[#fcfaf7] px-6 py-4 space-y-2.5 text-sm text-[#3b1623] shadow-lg">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-[#6d2e46]">
              Home
            </Link>
            <Link
              href="/products?category=Crochet%20Flowers"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 hover:text-[#6d2e46]"
            >
              Crochet Flowers
            </Link>
            <Link
              href="/products?category=Amigurumi"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 hover:text-[#6d2e46]"
            >
              Amigurumi
            </Link>
            <Link
              href="/products?category=Handmade%20Gifts"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 hover:text-[#6d2e46]"
            >
              Handmade Gifts
            </Link>
            <Link
              href="/hamper"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 hover:text-[#d9265c]"
            >
              Build Custom Order
            </Link>
            <Link
              href="/lms"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 font-medium text-[#6d2e46]"
            >
              LMS (Crochet Academy)
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
