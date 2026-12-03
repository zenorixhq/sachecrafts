"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube, MapPin, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-[#1f161a] text-[#faf5f7] border-t-4 border-[#ee2761] mt-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-white/20">
              <Image src="/images/sachecrafts-logo.jpg" alt="Sachecrafts" fill className="object-cover" />
            </div>
            <div>
              <span className="font-heading text-xl font-bold block leading-none">
                Sache<span className="text-[#ee2761]">crafts</span>
              </span>
              <span className="text-[11px] text-white/60">One stitch at a time</span>
            </div>
          </div>
          <p className="text-xs text-white/75 leading-relaxed">
            Handcrafted crochet bags, amigurumi plushies, DIY yarn kits, and guided crochet learning.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/10 hover:bg-[#ee2761] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="YouTube" className="p-2 rounded-full bg-white/10 hover:bg-[#ee2761] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Shop */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Shop
          </h4>
          <ul className="space-y-2 text-xs text-white/75">
            <li><Link href="/products" className="hover:text-[#ee2761]">All Crochet Pieces</Link></li>
            <li><Link href="/products?category=Bags%20%26%20Totes" className="hover:text-[#ee2761]">Bags &amp; Totes</Link></li>
            <li><Link href="/products?category=Amigurumi" className="hover:text-[#ee2761]">Amigurumi Plushies</Link></li>
            <li><Link href="/products?category=DIY%20Kits" className="hover:text-[#ee2761]">DIY Starter Kits</Link></li>
          </ul>
        </div>

        {/* Col 3: Academy & Studio */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Academy &amp; Studio
          </h4>
          <ul className="space-y-2 text-xs text-white/75">
            <li><Link href="/lms" className="hover:text-[#ee2761]">Crochet LMS Courses</Link></li>
            <li><Link href="/lms#workshop" className="hover:text-[#ee2761]">17th May Kottakkal Workshop</Link></li>
            <li className="flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#ee2761]" />
              Langstroth Co-Works, Kottakkal
            </li>
            <li className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#ee2761]" />
              hello@sachecrafts.in
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Stay Updated
          </h4>
          <p className="text-xs text-white/75">
            Get notified about new crochet drops and upcoming workshop dates.
          </p>
          {sent ? (
            <p className="text-xs font-semibold text-[#ee2761]">Thanks for subscribing!</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="flex items-center bg-white/10 rounded-full p-1 border border-white/15"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-3 text-xs text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2 rounded-full bg-[#ee2761] text-white hover:opacity-90"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
        <span>© {new Date().getFullYear()} Sachecrafts. All rights reserved.</span>
        <div className="flex gap-5">
          <Link href="/products" className="hover:text-white">Privacy Policy</Link>
          <Link href="/products" className="hover:text-white">Terms</Link>
          <Link href="/products" className="hover:text-white">Shipping</Link>
        </div>
      </div>
    </footer>
  );
}
