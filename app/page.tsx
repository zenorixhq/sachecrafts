"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const ANNOUNCEMENTS = [
  "Welcome to Sachecrafts",
  "Free Shipping Above ₹1,499",
  "17th May 2026 Kottakkal Crochet Workshop",
  "Learn Crochet in Our LMS",
];

const HERO_SLIDES = [
  {
    eyebrow: "SACHECRAFTS STUDIO",
    title: "Beautiful Beginnings Start Here.",
    subcopy: "Handcrafted crochet bags, plushies & DIY yarn kits made with love.",
    cta: "SHOP NOW",
    href: "/products",
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "COZY VIBES",
    title: "Made to Make You Smile",
    subcopy: "Slow-made amigurumi companions & pastel crochet accessories.",
    cta: "SHOP NOW",
    href: "/products?category=Amigurumi",
    image: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "CROCHET ACADEMY",
    title: "Learn Crochet From Scratch",
    subcopy: "Join our interactive LMS & 17th May 2026 Kottakkal Workshop.",
    cta: "EXPLORE LMS",
    href: "/lms",
    image: "/images/crochet-workshop-poster.jpg",
  },
];

const OUR_COLLECTION = [
  { title: "Bags & Totes", href: "/products?category=Bags%20%26%20Totes", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=80" },
  { title: "Amigurumi Plushies", href: "/products?category=Amigurumi", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=500&q=80" },
  { title: "Home Decor", href: "/products?category=Home%20Decor", image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=500&q=80" },
  { title: "Wearables", href: "/products?category=Wearables", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=80" },
  { title: "DIY Starter Kits", href: "/products?category=DIY%20Kits", image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=500&q=80" },
  { title: "Crochet LMS", href: "/lms", image: "/images/crochet-workshop-poster.jpg" },
];

const PREMIUM_TABS = [
  "Kawaii Crochet",
  "Bags & Totes",
  "Amigurumi",
  "Desk & Decor",
  "DIY Kits",
  "Wearables",
  "LMS Courses",
];

const PRICE_TIERS = [
  { label: "Under 499", href: "/products", image: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?auto=format&fit=crop&w=500&q=80" },
  { label: "Under 799", href: "/products", image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=500&q=80" },
  { label: "Under 999", href: "/products", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=80" },
  { label: "Under 1499", href: "/products", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=500&q=80" },
  { label: "Under 1999", href: "/products", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=80" },
];

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState(PREMIUM_TABS[0]);

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const newArrivals = PRODUCTS.slice(0, 5);
  const popularPicks = PRODUCTS.slice(5, 10);

  return (
    <div className="bg-white text-[#464242]">
      {/* 1. Scrolling Announcement Bar (#ee2761) */}
      <div className="bg-[#ee2761] text-white overflow-hidden py-1.5 text-xs font-medium">
        <div className="animate-marquee whitespace-nowrap">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((msg, i) => (
            <span key={i} className="inline-flex items-center mx-6">
              {msg}
              <span className="ml-6">🧸</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Hero Slideshow (Full-Bleed Synchronized Slider) */}
      <section className="relative w-full overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className="relative w-full shrink-0 h-[430px] sm:h-[520px] flex items-center"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#131313]/65 via-[#131313]/30 to-transparent" />
              <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#ee2761] text-xs font-semibold tracking-wider uppercase">
                  {slide.eyebrow}
                </span>
                <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white max-w-xl leading-tight drop-shadow">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base text-white/95 max-w-md">{slide.subcopy}</p>
                <div className="pt-2">
                  <Link
                    href={slide.href}
                    className="inline-block px-7 py-3 rounded-full bg-[#ee2761] text-white text-xs sm:text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity shadow-md"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered White Pagination Dots */}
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

      {/* 3. Category Carousel — "Our Collection" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 space-y-6">
        <h2 className="font-heading text-2xl sm:text-3xl font-normal text-[#464242]">
          Our Collection
        </h2>
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2 pt-2">
          {OUR_COLLECTION.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group shrink-0 w-44 sm:w-52 space-y-2.5"
            >
              <div className="relative aspect-square">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#fff1f7]">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* White notched cutout + circular arrow with pink bottom-right arc */}
                <span className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <span className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-[1.5px_2.5px_0_#ee2761] text-[#121212] flex items-center justify-center group-hover:bg-[#ee2761] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
              </div>
              <p className="font-heading text-sm font-medium text-[#ee2761] group-hover:underline">
                {cat.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Tabbed Sub-Category Showcase — "Explore Premium Picks" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 space-y-6">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
          Explore Premium Picks
        </h2>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {PREMIUM_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-[#ee2761] text-white"
                  : "border border-gray-300 text-[#464242] hover:border-[#ee2761]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {OUR_COLLECTION.map((item) => (
            <Link key={item.title} href={item.href} className="group text-center space-y-2">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#fff1f7]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#121212]">{item.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Promo Banner 1 (Full-bleed) */}
      <section className="relative w-full h-[300px] sm:h-[360px] my-6 overflow-hidden flex items-center justify-center text-center bg-[#fff1f7]">
        <Image
          src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1600&q=80"
          alt="Little things Big happiness Made for you"
          fill
          className="object-cover opacity-35"
        />
        <div className="relative z-10 px-4 space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#ee2761]">
            Little things. Big happiness. Made for you.
          </h2>
          <Link
            href="/products"
            className="inline-block px-7 py-2.5 rounded-full bg-white text-[#ee2761] border border-[#ee2761] text-sm font-semibold hover:bg-[#ee2761] hover:text-white transition-colors"
          >
            SHOP NOW
          </Link>
        </div>
      </section>

      {/* 6. Featured Products — "New Arrivals" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
            New Arrivals
          </h2>
          <Link
            href="/products"
            className="px-5 py-1.5 rounded-full border border-[#ee2761] text-[#ee2761] text-xs font-semibold hover:bg-[#ee2761] hover:text-white transition-colors"
          >
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 7. Promo Banner 2 (Contained Rounded Banner — LMS & Workshop) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6">
        <div className="relative rounded-3xl overflow-hidden bg-[#f7f8fc] border border-gray-200 grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="p-8 sm:p-12 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#ee2761]">
              17th May 2026 • Kottakkal Workshop &amp; LMS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#121212]">
              A stitch of happiness.
            </h2>
            <p className="text-sm text-[#464242]">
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

      {/* 8. Featured Products — "Popular Picks" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
            Popular Picks
          </h2>
          <Link
            href="/products"
            className="px-5 py-1.5 rounded-full border border-[#ee2761] text-[#ee2761] text-xs font-semibold hover:bg-[#ee2761] hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {popularPicks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 9. Budget / Price-Tier Row — "Way To Cute" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 space-y-6">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#121212]">
          Way To Cute
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PRICE_TIERS.map((tier) => (
            <Link
              key={tier.label}
              href={tier.href}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#fff1f7]"
            >
              <Image
                src={tier.image}
                alt={tier.label}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-heading text-lg font-bold text-white">
                {tier.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Brand Story — "Step into Our Space" */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="rounded-2xl bg-[#fff1f7] p-8 flex flex-col justify-center space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#121212]">
              Step into Our Space
            </h2>
            <p className="text-sm text-[#464242] leading-relaxed">
              Where every find feels a little special! From dreamy crochet totes and amigurumi plushies to DIY yarn kits and guided LMS courses, Sachecrafts brings handmade warmth to your everyday.
            </p>
          </div>
          {PRODUCTS.slice(0, 2).map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="relative min-h-[260px] rounded-2xl overflow-hidden group"
            >
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-white font-heading text-base font-semibold">
                {p.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Stats Counter Bar (#fffcf4) */}
      <section className="bg-[#fffcf4] border-y border-gray-100 py-12 mt-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-[#ee2761]">20,000+</p>
            <p className="text-xs sm:text-sm text-[#464242] mt-1">Happy Customers</p>
          </div>
          <div>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-[#ee2761]">50,000+</p>
            <p className="text-xs sm:text-sm text-[#464242] mt-1">Our Orders</p>
          </div>
          <div>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-[#ee2761]">300+</p>
            <p className="text-xs sm:text-sm text-[#464242] mt-1">Crochet Designs</p>
          </div>
          <div>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-[#ee2761]">2</p>
            <p className="text-xs sm:text-sm text-[#464242] mt-1">Studio &amp; LMS</p>
          </div>
        </div>
      </section>
    </div>
  );
}
