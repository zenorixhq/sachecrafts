"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube, MapPin, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-[#261f22] text-[#fcfaf7] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/10">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/20">
              <Image src="/images/sachecrafts-logo.jpg" alt="Sachecrafts" fill className="object-cover" />
            </div>
            <div>
              <span className="font-heading text-lg font-medium block leading-none">
                Sachecrafts
              </span>
              <span className="text-xs text-white/60">One stitch at a time</span>
            </div>
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Handcrafted crochet flowers, amigurumi companions, handmade gifts, and guided crochet learning.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://instagram.com/sachecrafts"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-lg bg-white/10 hover:bg-[#d9265c] transition-colors"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="p-2 rounded-lg bg-white/10 hover:bg-[#d9265c] transition-colors"
            >
              <Youtube className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Col 2: Shop */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-medium text-white">Shop</h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li><Link href="/products" className="hover:text-white transition-colors">All crochet pieces</Link></li>
            <li><Link href="/products?category=Crochet%20Flowers" className="hover:text-white transition-colors">Crochet Flowers</Link></li>
            <li><Link href="/products?category=Amigurumi" className="hover:text-white transition-colors">Amigurumi</Link></li>
            <li><Link href="/products?category=Handmade%20Gifts" className="hover:text-white transition-colors">Handmade Gifts</Link></li>
          </ul>
        </div>

        {/* Col 3: Academy & Studio */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-medium text-white">Academy and studio</h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li><Link href="/lms" className="hover:text-white transition-colors">Crochet LMS courses</Link></li>
            <li><Link href="/lms#workshop" className="hover:text-white transition-colors">17th May Kottakkal workshop</Link></li>
            <li className="flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#d9265c]" strokeWidth={1.5} />
              Langstroth Co-Works, Kottakkal
            </li>
            <li className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#d9265c]" strokeWidth={1.5} />
              hello@sachecrafts.in
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-3">
          <h4 className="font-heading text-sm font-medium text-white">Stay updated</h4>
          <p className="text-xs text-white/70">
            Get notified about new crochet drops and workshop dates.
          </p>
          {sent ? (
            <p className="text-xs font-medium text-[#eef2e6]">Thanks for subscribing</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="flex items-center bg-white/10 rounded-lg p-1 border border-white/15"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="flex-1 bg-transparent px-3 text-xs text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2 rounded-md bg-[#d9265c] text-white hover:bg-[#b81d4b] transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
        <span>© {new Date().getFullYear()} Sachecrafts</span>
        <div className="flex gap-5">
          <Link href="/products" className="hover:text-white transition-colors">Privacy policy</Link>
          <Link href="/products" className="hover:text-white transition-colors">Terms</Link>
          <Link href="/products" className="hover:text-white transition-colors">Shipping</Link>
        </div>
      </div>
    </footer>
  );
}
