"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Menu, X, GraduationCap } from "lucide-react";
import { useState, useEffect } from "react";
import { useSacheStore } from "@/store/useStore";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cart = useSacheStore((s) => s.cart);
  const wishlist = useSacheStore((s) => s.wishlist);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = mounted ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const wishCount = mounted ? wishlist.length : 0;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fcfaf7]/75 backdrop-blur-xl border-b border-[#3b1623]/10 shadow-sm text-[#3b1623]"
          : "bg-transparent text-white"
      }`}
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 h-16 grid grid-cols-3 items-center">
        {/* Left: Mobile Menu Button + Desktop Nav */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-1.5 -ml-1.5 transition-colors ${
              scrolled ? "text-[#3b1623] hover:text-[#6d2e46]" : "text-white hover:text-white/80"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>

          <nav
            className={`hidden lg:flex items-center gap-5 text-xs font-medium ${
              scrolled ? "text-[#3b1623]/80" : "text-white/90"
            }`}
          >
            <Link href="/" className="hover:opacity-75 transition-opacity">
              Home
            </Link>
            <Link
              href="/products?category=Crochet%20Flowers"
              className="hover:opacity-75 transition-opacity whitespace-nowrap"
            >
              Crochet Flowers
            </Link>
            <Link
              href="/products?category=Amigurumi"
              className="hover:opacity-75 transition-opacity"
            >
              Amigurumi
            </Link>
            <Link
              href="/hamper"
              className="hover:opacity-75 transition-opacity whitespace-nowrap"
            >
              Custom Order
            </Link>
            <Link
              href="/lms"
              className={`inline-flex items-center gap-1 font-medium ${
                scrolled ? "text-[#d9265c]" : "text-[#eef2e6]"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.5} />
              LMS
            </Link>
          </nav>
        </div>

        {/* Center / Left-to-Center Animated Logo + Fading Wordmark */}
        <div className="flex justify-center">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative w-10 h-10 rounded-full overflow-hidden border border-white/40 shadow-sm shrink-0 transition-transform duration-300">
              <Image
                src="/images/sachecrafts-logo.jpg"
                alt="Sachecrafts"
                fill
                className="object-cover"
                priority
              />
            </span>
            <span
              className={`font-heading text-lg font-medium tracking-tight whitespace-nowrap transition-all duration-300 ${
                scrolled
                  ? "opacity-0 max-w-0 overflow-hidden"
                  : "opacity-100 max-w-[140px]"
              }`}
            >
              Sache<span className="text-[#ff8fb1]">crafts</span>
            </span>
          </Link>
        </div>

        {/* Right: Wishlist & Bag */}
        <div className="flex items-center justify-end gap-2">
          <Link
            href="/products?wishlist=true"
            aria-label="Wishlist"
            className={`relative p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-[#6d2e46] hover:bg-[#f5f1eb]"
                : "text-white hover:bg-white/15"
            }`}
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
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              scrolled
                ? "bg-[#3b1623] text-[#fcfaf7] hover:bg-[#6d2e46]"
                : "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
            }`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-[11px] opacity-90">{cartCount}</span>
          </Link>
        </div>

        {/* Mobile Overlay Drawer */}
        {mobileOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full z-50 border-b border-[#3b1623]/15 bg-[#fcfaf7]/95 backdrop-blur-xl px-6 py-4 space-y-2.5 text-sm text-[#3b1623] shadow-lg">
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
