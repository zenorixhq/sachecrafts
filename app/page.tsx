"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const ANNOUNCEMENTS = [
  "Crochet Flowers • Amigurumi • Handmade Gifts",
  "Free Shipping Above ₹1,499",
  "17th May 2026 Kottakkal Crochet Workshop",
  "Learn Crochet in Our LMS",
];

const HERO_SLIDES = [
  {
    eyebrow: "SACHECRAFTS CROCHET STUDIO",
    title: "Handcrafted Crochet, Made to Bloom.",
    subcopy: "Everlasting crochet flowers, cozy amigurumi, and thoughtful handmade gifts.",
    cta: "SHOP NOW",
    href: "/products",
    image: "/images/hero-crochet.jpg",
  },
  {
    eyebrow: "CUSTOM CROCHET STUDIO",
    title: "Customize Your Order",
    subcopy: "Pick your yarn colors, flower stems, or amigurumi details—handcrafted just for you.",
    cta: "CUSTOMIZE ORDER",
    href: "/products?category=Handmade%20Gifts",
    image: "/images/hero-craft-desk.jpg",
  },
];

const PRIMARY_CATEGORIES = [
  {
    title: "Crochet Flowers",
    subtitle: "Everlasting blooms & stems",
    href: "/products?category=Crochet%20Flowers",
    image: "/images/crochet-flowers.jpg",
  },
  {
    title: "Amigurumi",
    subtitle: "Handmade plush companions",
    href: "/products?category=Amigurumi",
    image: "/images/amigurumi-collection.jpg",
  },
  {
    title: "Handmade Gifts",
    subtitle: "Totes, coasters & keepsakes",
    href: "/products?category=Handmade%20Gifts",
    image: "/images/hero-crochet.jpg",
  },
];

const CATEGORY_TABS = [
  "All",
  "Crochet Flowers",
  "Amigurumi",
  "Handmade Gifts",
] as const;

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<(typeof CATEGORY_TABS)[number]>("All");

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const displayedProducts =
    activeTab === "All"
      ? PRODUCTS.slice(0, 5)
      : PRODUCTS.filter((p) => p.category === activeTab).slice(0, 5);

  return (
    <div className="bg-white text-[#464242]">
      {/* 1. Scrolling Announcement Bar (#ee2761) */}
      <div className="bg-[#ee2761] text-white overflow-hidden py-1.5 text-xs font-medium">
        <div className="animate-marquee whitespace-nowrap">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((msg, i) => (
            <span key={i} className="inline-flex items-center mx-6">
              {msg}
              <span className="ml-6 opacity-80">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Hero Slideshow (Synchronized Full-Bleed Slider) */}
      <section className="relative w-full overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className="relative w-full shrink-0 min-h-[calc(100svh-104px)] sm:min-h-0 sm:h-[460px] lg:h-[520px] flex items-center"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1f161a]/75 via-[#1f161a]/35 to-transparent" />
              <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-12 space-y-2.5 sm:space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#eef2e6] text-[#4f5d38] text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase">
                  {slide.eyebrow}
                </span>
                <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-white max-w-xl leading-tight drop-shadow">
                  {slide.title}
                </h1>
                <p className="text-xs sm:text-base text-white/95 max-w-md">{slide.subcopy}</p>
                <div className="pt-1 sm:pt-2">
                  <Link
                    href={slide.href}
                    className="inline-block px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#ee2761] text-white text-xs sm:text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity shadow-md"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === slideIdx ? "w-6 bg-white ring-2 ring-white/50" : "w-2.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. Primary Categories — "Our Collection" (3 Minimalistic Cards) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6f7f54]">
              Primary Categories
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
              Our Collection
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold text-[#ee2761] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 pt-2 pb-1 sm:grid sm:grid-cols-3 sm:gap-6">
          {PRIMARY_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group shrink-0 w-[64vw] snap-start sm:w-auto space-y-2.5 sm:space-y-3"
            >
              <div className="relative aspect-[4/3]">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#fff1f7] border border-gray-100">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="absolute -top-2 -right-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-gray-200 shadow-[1.5px_2.5px_0_#ee2761] text-[#121212] flex items-center justify-center group-hover:bg-[#ee2761] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </span>
              </div>
              <div>
                <p className="font-heading text-sm sm:text-base font-semibold text-[#ee2761] group-hover:underline">
                  {cat.title}
                </p>
                <p className="text-[11px] sm:text-xs text-[#6f7f54]">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Minimalistic Product Showcase with Primary Category Tabs */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
            New Arrivals
          </h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-[#ee2761] text-white"
                    : "bg-[#eef2e6] text-[#4f5d38] hover:bg-[#fff1f7] hover:text-[#ee2761]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {displayedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. Minimalistic LMS & Workshop Banner (Pink + Light Olive Touch) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="rounded-3xl overflow-hidden bg-[#eef2e6] border border-[#8a9a6b]/25 grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="p-8 sm:p-12 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white text-[#ee2761] text-xs font-semibold uppercase tracking-wider">
              17th May 2026 • Kottakkal Workshop &amp; LMS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1f161a]">
              A stitch of happiness.
            </h2>
            <p className="text-sm text-[#464242] leading-relaxed">
              Learn crochet from scratch with our interactive LMS courses, material kit, and 1-month recorded class access.
            </p>
            <Link
              href="/lms"
              className="inline-block px-7 py-2.5 rounded-full bg-[#ee2761] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Explore LMS
            </Link>
          </div>
          <div className="relative h-64 md:h-80">
            <Image
              src="/images/crochet-workshop-poster.jpg"
              alt="Crochet Workshop"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Minimalistic Stats Bar */}
      <section className="bg-[#fff1f7]/60 border-y border-gray-100 py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-[#ee2761]">100%</p>
            <p className="text-xs text-[#4f5d38] mt-1">Handmade Crochet</p>
          </div>
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-[#ee2761]">3</p>
            <p className="text-xs text-[#4f5d38] mt-1">Signature Collections</p>
          </div>
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-[#ee2761]">LMS</p>
            <p className="text-xs text-[#4f5d38] mt-1">Guided Video Academy</p>
          </div>
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-[#ee2761]">Kottakkal</p>
            <p className="text-xs text-[#4f5d38] mt-1">Studio &amp; Workshops</p>
          </div>
        </div>
      </section>
    </div>
  );
}
