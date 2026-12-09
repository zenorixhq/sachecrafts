"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const HERO_SLIDES = [
  {
    label: "Sachecrafts crochet studio",
    title: "Handcrafted crochet, made to bloom",
    subcopy: "Everlasting crochet flowers, cozy amigurumi, and thoughtful handmade gifts.",
    image: "/images/hero-crochet.jpg",
    mobileImage: "/images/hero-crochet-1.jpg",
  },
  {
    label: "Custom crochet studio",
    title: "Customize your order",
    subcopy: "Pick your yarn colors, flower stems, or amigurumi details—handcrafted just for you.",
    image: "/images/hero-craft-desk.jpg",
    mobileImage: "/images/hero-craft-desk.jpg",
  },
];

const PRIMARY_CATEGORIES = [
  {
    title: "Crochet Flowers",
    subtitle: "Everlasting blooms and stems",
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
    subtitle: "Totes, coasters and keepsakes",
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
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const displayedProducts =
    activeTab === "All"
      ? PRODUCTS.slice(0, 5)
      : PRODUCTS.filter((p) => p.category === activeTab).slice(0, 5);

  return (
    <div className="bg-[#fcfaf7] text-[#261f22]">
      {/* 1. Hero Slideshow (Full-Viewport Mobile, Synchronized Text + Image) */}
      <section className="relative w-full overflow-hidden border-b border-[#261f22]/8">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className="relative w-full shrink-0 min-h-[calc(100svh-96px)] sm:min-h-0 sm:h-[460px] lg:h-[520px] flex items-center"
            >
              <Image
                src={slide.mobileImage}
                alt={slide.title}
                fill
                className="object-cover sm:hidden"
                priority={i === 0}
              />
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover hidden sm:block"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#261f22]/75 via-[#261f22]/35 to-transparent" />
              <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 space-y-3 sm:space-y-4">
                <p className="text-xs font-medium text-[#eef2e6]">
                  {slide.label}
                </p>
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-white max-w-lg leading-[1.12]">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base text-white/90 max-w-md leading-relaxed">
                  {slide.subcopy}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/products"
                    className="inline-block px-6 py-2.5 rounded-xl bg-[#d9265c] text-white text-sm font-medium hover:bg-[#b81d4b] transition-colors"
                  >
                    Shop now
                  </Link>
                  <Link
                    href="/hamper"
                    className="inline-block px-6 py-2.5 rounded-xl bg-white/95 text-[#3b1623] text-sm font-medium hover:bg-white transition-colors"
                  >
                    Build custom hamper
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === slideIdx ? "w-5 bg-white" : "w-2 bg-white/55"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Primary Categories — "Our collection" (Scrollable 1.5x on mobile) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#6f7f54]">
              Primary categories
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#261f22]">
              Our collection
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-medium text-[#d9265c] hover:underline underline-offset-4"
          >
            View all
          </Link>
        </div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 pt-2 pb-1 sm:grid sm:grid-cols-3 sm:gap-6">
          {PRIMARY_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group shrink-0 w-[64vw] snap-start sm:w-auto space-y-3"
            >
              <div className="relative aspect-[4/3]">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#f5f1eb] border border-[#261f22]/10">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Quiet Notched Circle Button */}
                <span className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-[#fcfaf7] flex items-center justify-center">
                  <span className="w-8 h-8 rounded-full bg-white border border-[#261f22]/15 text-[#261f22] flex items-center justify-center transition-colors group-hover:bg-[#d9265c] group-hover:text-white group-hover:border-[#d9265c]">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </span>
              </div>
              <div>
                <p className="font-heading text-base font-medium text-[#261f22] group-hover:text-[#d9265c] transition-colors">
                  {cat.title}
                </p>
                <p className="text-xs text-[#685e62]">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Product Showcase with Primary Category Tabs */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#261f22]">
            New arrivals
          </h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-[#d9265c] text-white"
                    : "bg-[#eef2e6] text-[#4f5d38] hover:text-[#261f22]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {displayedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 4. LMS & Kottakkal Workshop Feature */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="rounded-2xl overflow-hidden bg-[#eef2e6] border border-[#261f22]/8 grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="p-8 sm:p-12 space-y-4">
            <p className="text-xs font-medium text-[#4f5d38]">
              17th May 2026 · Kottakkal Workshop and LMS
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#261f22]">
              A stitch of happiness
            </h2>
            <p className="text-sm text-[#685e62] leading-relaxed">
              Learn crochet from scratch with our guided LMS courses, included material kit, and 1-month recorded class access.
            </p>
            <div className="pt-1">
              <Link
                href="/lms"
                className="inline-block px-6 py-2.5 rounded-xl bg-[#d9265c] text-white text-sm font-medium hover:bg-[#b81d4b] transition-colors"
              >
                Explore LMS
              </Link>
            </div>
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

      {/* 5. Grounded Studio Details */}
      <section className="bg-[#f5f1eb] border-y border-[#261f22]/8 py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="font-heading text-xl sm:text-2xl font-medium text-[#261f22] tabular-nums">
              100% cotton
            </p>
            <p className="text-xs text-[#685e62] mt-1">Combed organic yarn</p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-medium text-[#261f22] tabular-nums">
              15 pieces
            </p>
            <p className="text-xs text-[#685e62] mt-1">Across 3 collections</p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-medium text-[#261f22] tabular-nums">
              3 courses
            </p>
            <p className="text-xs text-[#685e62] mt-1">Guided video LMS</p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-medium text-[#261f22]">
              Kottakkal
            </p>
            <p className="text-xs text-[#685e62] mt-1">Langstroth Co-Works</p>
          </div>
        </div>
      </section>
    </div>
  );
}
