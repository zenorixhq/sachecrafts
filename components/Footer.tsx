"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-[#fff1f7] pt-8">
      {/* Organic Pink SVG Wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 90"
          className="w-full h-12 sm:h-16 fill-[#ee2761]"
          preserveAspectRatio="none"
        >
          <path d="M0,48 C240,95 480,5 720,48 C960,90 1200,10 1440,48 L1440,90 L0,90 Z" />
        </svg>
      </div>

      <div className="bg-[#ee2761] text-white pt-6 pb-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/20">
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                <Image src="/images/sachecrafts-logo.jpg" alt="Sachecrafts" fill className="object-cover" />
              </div>
              <span className="font-heading text-xl font-bold">Sachecrafts</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed">
              Crafting cheerful, handmade crochet pieces, DIY yarn kits, and guided crochet learning one stitch at a time.
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold mb-2">Connect With Us</p>
              <div className="flex items-center gap-3">
                <a href="#" aria-label="Instagram" className="hover:opacity-80">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" aria-label="YouTube" className="hover:opacity-80">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-semibold">Our Newsletter</h4>
            {sent ? (
              <p className="text-xs text-white/90">Thanks for subscribing!</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSent(true);
                }}
                className="space-y-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3.5 py-2 rounded-lg bg-white text-[#464242] text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-[#131313] text-white text-xs font-semibold hover:opacity-90"
                >
                  Send
                </button>
              </form>
            )}
          </div>

          {/* Col 3: Support & Policies */}
          <div className="space-y-2.5">
            <h4 className="font-heading text-base font-semibold">Support &amp; Policies</h4>
            <ul className="space-y-1.5 text-xs text-white/90">
              <li><Link href="/products" className="hover:underline">Privacy Policy</Link></li>
              <li><Link href="/products" className="hover:underline">Terms &amp; Conditions</Link></li>
              <li><Link href="/products" className="hover:underline">Return &amp; Refund</Link></li>
              <li><Link href="/products" className="hover:underline">Shipping &amp; Delivery</Link></li>
            </ul>
          </div>

          {/* Col 4: Explore More */}
          <div className="space-y-2.5">
            <h4 className="font-heading text-base font-semibold">Explore More</h4>
            <ul className="space-y-1.5 text-xs text-white/90">
              <li><Link href="/products" className="hover:underline">All Collections</Link></li>
              <li><Link href="/lms" className="hover:underline">Crochet LMS</Link></li>
              <li><Link href="/lms#workshop" className="hover:underline">17th May Workshop</Link></li>
              <li><Link href="/cart" className="hover:underline">Shopping Bag</Link></li>
            </ul>
          </div>

          {/* Col 5: Little things big joy */}
          <div className="space-y-2">
            <h4 className="font-heading text-base font-semibold">Little things big joy</h4>
            <p className="text-xs text-white/90">
              Langstroth Co-Works, Kottakkal, Kerala
            </p>
            <p className="text-xs text-white/90">hello@sachecrafts.in</p>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 text-center text-xs text-white/85">
          © {new Date().getFullYear()}, Sachecrafts | All rights reserved
        </div>
      </div>
    </footer>
  );
}
