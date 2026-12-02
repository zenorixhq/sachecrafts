"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const SLIDES = [
  {
    eyebrow: "WWW.SACHECRAFTS.IN",
    scriptLine: "Surprise them",
    boldLine: "TODAY!",
    subcopy: "Customized Crochet & Kits Starting from ₹490",
    cta: "EXPLORE COLLECTION",
    href: "/products",
    variant: "polaroids" as const,
    images: [
      "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    eyebrow: "WWW.SACHECRAFTS.IN",
    scriptLine: "not just a gift..",
    boldLine: "ITS A FEELING!",
    subcopy: "Handmade crochet crafted with Love for every special moment",
    cta: "ORDER NOW",
    href: "/products",
    variant: "arch" as const,
    images: [
      "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    eyebrow: "WWW.SACHECRAFTS.IN",
    scriptLine: "From my hands to your",
    boldLine: "SPECIAL MOMENTS",
    subcopy: "its not about the stitch ! its about the moment !",
    cta: "ORDER YOURS TODAY",
    href: "/lms",
    variant: "cutout" as const,
    images: [
      "/images/crochet-workshop-poster.jpg",
    ],
  },
];

const COLLECTIONS = [
  {
    title: "Bags & Totes",
    href: "/products?category=Bags%20%26%20Totes",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Amigurumi Plushies",
    href: "/products?category=Amigurumi",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Home Decor",
    href: "/products?category=Home%20Decor",
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Wearables",
    href: "/products?category=Wearables",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "DIY Starter Kits",
    href: "/products?category=DIY%20Kits",
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Crochet LMS",
    href: "/lms",
    image: "/images/crochet-workshop-poster.jpg",
  },
];

const FLIP_WORDS = ["MOMENTS", "STITCHES", "FOREVER"];

const FAQS = [
  {
    q: "How long does it take to prepare a custom crochet order?",
    a: "Each piece is crocheted by hand. Ready-to-ship items dispatch within 2–3 days, while custom colorways take 5–7 business days.",
  },
  {
    q: "Can I choose a specific delivery date?",
    a: "Yes! Mention your preferred delivery date at checkout and we will schedule dispatch accordingly.",
  },
  {
    q: "Do you offer pan-India shipping?",
    a: "Yes, we ship across India, with free shipping all over Kerala on orders above ₹1,500.",
  },
  {
    q: "What is included in the Crochet LMS & Kottakkal Workshop?",
    a: "Our LMS gives you HD step-by-step video lessons, pattern guides, and quizzes. The 17th May 2026 Kottakkal Workshop includes a full material kit, lunch, and 1-month recorded LMS access.",
  },
  {
    q: "What is your return policy for customized items?",
    a: "Customized crochet pieces are made to order and non-returnable, but we gladly replace any item damaged in transit.",
  },
];

export default function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const t = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % FLIP_WORDS.length);
    }, 2400);
    return () => clearInterval(t);
  }, []);

  const currentWord = FLIP_WORDS[wordIdx].padEnd(8, " ").slice(0, 8).split("");

  return (
    <div className="bg-[#f5ebe0] text-[#3b1623]">
      {/* 1. Hero Slideshow (Synchronized Text + Image Sliding) */}
      <section className="border-b-2 border-[#3b1623] bg-[#f5ebe0]">
        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className="relative w-full shrink-0 min-h-[460px] lg:min-h-[540px] flex items-center"
              >
                <Image
                  src={slide.images[0]}
                  alt={slide.boldLine}
                  fill
                  className="object-cover"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#3b1623]/88 via-[#6d2e46]/55 to-transparent" />

                <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-14">
                  <div className="max-w-xl space-y-4">
                    <p className="text-[11px] sm:text-xs tracking-[0.32em] uppercase text-[#f5ebe0]/85 font-semibold">
                      {slide.eyebrow}
                    </p>
                    <h1 className="leading-[1.05] text-[#f5ebe0]">
                      <span className="font-script text-4xl sm:text-5xl lg:text-6xl block text-[#faf3e8]">
                        {slide.scriptLine}
                      </span>
                      <span className="font-serif-hero text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wider uppercase block mt-1">
                        {slide.boldLine}
                      </span>
                    </h1>
                    <p className="text-sm sm:text-base text-[#f5ebe0]/90 max-w-md pt-1">
                      {slide.subcopy}
                    </p>
                    <div className="pt-3">
                      <Link
                        href={slide.href}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#6d2e46] text-[#f5ebe0] text-xs font-bold tracking-widest uppercase hover:bg-[#572337] transition-colors border border-[#f5ebe0]/30"
                      >
                        {slide.cta}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Slideshow Controls Strip */}
        <div className="border-t border-[#3d081b]/20 py-2.5 flex items-center justify-center gap-4 text-[#3d081b]">
          <button
            onClick={() => setSlideIdx((slideIdx - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous slide"
            className="p-1 hover:opacity-70"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === slideIdx ? "bg-[#3d081b]" : "border border-[#3d081b]"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setSlideIdx((slideIdx + 1) % SLIDES.length)}
            aria-label="Next slide"
            className="p-1 hover:opacity-70"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="h-4 w-px bg-[#3d081b]/25" />
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="p-1 hover:opacity-70"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </section>

      {/* 2. Collection List / Categories */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 space-y-8">
        <h2 className="font-heading text-2xl sm:text-3xl text-[#3d081b]">
          Discover the Perfect Stitch with Our Exclusive Collection.
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {COLLECTIONS.map((col) => (
            <Link key={col.title} href={col.href} className="group space-y-2.5">
              <div className="relative aspect-[4/5] crafto-card overflow-hidden bg-[#faf9e1]">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between text-sm font-heading text-[#3d081b] group-hover:underline">
                <span>{col.title}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10 space-y-8">
        <h2 className="font-heading text-2xl sm:text-3xl text-[#3d081b]">
          Handcrafted Crochet Perfect for Gifting
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Full-Width Image Banner */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
        <div className="relative min-h-[380px] crafto-banner overflow-hidden flex items-center justify-center p-6">
          <Image
            src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1400&q=80"
            alt="Customise Your Crochet Hamper"
            fill
            className="object-cover"
          />
          <div className="relative z-10 max-w-lg w-full crafto-card p-8 text-center space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl">Customise Your Crochet Gift</h2>
            <p className="text-sm text-[#3d081b]/80 leading-relaxed">
              Make your gifting memorable with a personalised crochet hamper. Choose your yarn palette, budget and pieces—our studio will craft and pack it beautifully for you.
            </p>
            <Link
              href="/products"
              className="inline-block px-7 py-2.5 rounded-full bg-[#910f3f] text-[#f2efdd] text-sm font-semibold hover:bg-[#760c33] transition-colors"
            >
              Start Now
            </Link>
          </div>
        </div>
        <hr className="border-t border-[#3d081b] mt-14" />
      </section>

      {/* 5. Brand Story Rich Text */}
      <section id="about" className="max-w-2xl mx-auto px-4 py-10 text-center space-y-5">
        <h2 className="font-heading text-3xl sm:text-4xl">A Small Brand with a Big Heart</h2>
        <p className="text-sm sm:text-base text-[#3d081b]/80 leading-relaxed">
          Sachecrafts is where creativity meets emotions. From handcrafted crochet totes and amigurumi to our interactive Crochet LMS, each piece is made with detail, love, and a personal touch.
        </p>
        <Link
          href="/lms"
          className="inline-block px-7 py-2.5 rounded-full bg-[#910f3f] text-[#f2efdd] text-sm font-semibold hover:bg-[#760c33] transition-colors"
        >
          Read Our Journey &amp; LMS
        </Link>
      </section>

      {/* 6. Animated Split-Flap Milestone Banner */}
      <section className="bg-[#910f3f] text-[#f2efdd] py-16 px-4 text-center space-y-6 my-8">
        <h2 className="font-heading text-3xl sm:text-4xl">Capture Every Milestone</h2>
        <div className="flex justify-center gap-1.5 sm:gap-2.5">
          {currentWord.map((char, i) => (
            <div
              key={i}
              className="w-10 h-14 sm:w-14 sm:h-20 rounded-md bg-[#333333] text-white font-counter text-2xl sm:text-4xl flex items-center justify-center shadow-md border-b-2 border-black/40"
            >
              {char}
            </div>
          ))}
        </div>
        <p className="text-sm sm:text-base text-[#f2efdd]/90 max-w-xl mx-auto">
          Turn your favorite memories into a physical celebration. Personalized, hand-crocheted, and delivered with care.
        </p>
      </section>

      {/* 7. Split Image-with-Text Feature (Workshop & LMS) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
        <div className="crafto-banner overflow-hidden bg-[#f2efdd] grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[360px] bg-[#faf9e1] border-b-2 md:border-b-0 md:border-r-2 border-[#3d081b]">
            <Image
              src="/images/crochet-workshop-poster.jpg"
              alt="Sachecrafts Crochet Workshop 17th May 2026"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 sm:p-12 flex flex-col justify-center space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl">Learn Crochet From Scratch</h2>
            <p className="text-sm sm:text-base text-[#3d081b]/80 leading-relaxed">
              Join our hands-on Crochet Workshop on <strong>17th May 2026</strong> at Langstroth Co-Works, Kottakkal (10 AM – 4 PM, Material Kit &amp; Lunch included) or start learning anytime inside our Crochet LMS with 1-month recorded class access.
            </p>
            <div className="pt-2">
              <Link
                href="/lms"
                className="inline-block px-7 py-2.5 rounded-full bg-[#910f3f] text-[#f2efdd] text-sm font-semibold hover:bg-[#760c33] transition-colors"
              >
                Open Crochet LMS
              </Link>
            </div>
          </div>
        </div>
        <hr className="border-t border-[#3d081b] mt-14" />
      </section>

      {/* 8. FAQ Accordion */}
      <section className="max-w-2xl mx-auto px-4 py-10 space-y-6">
        <h2 className="font-heading text-3xl text-center">Got Questions? We&apos;ve Got Answers.</h2>
        <div className="divide-y divide-[#3d081b]/20 border-y border-[#3d081b]/20">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none flex items-center justify-between font-heading text-base text-[#3d081b]">
                <span>{item.q}</span>
                <span className="text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-2.5 text-sm text-[#3d081b]/80 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. Instagram Feed Carousel */}
      <section className="bg-[#fcf7f1] border-y border-[#3d081b]/15 py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl">
              Follow us on insta. <br />
              <span className="text-[#910f3f]">@sachecrafts</span>
            </h2>
          </div>
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PRODUCTS.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="crafto-card overflow-hidden bg-white p-2 space-y-2"
              >
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#3d081b]/75">
                  <MapPin className="w-3 h-3 text-[#910f3f]" />
                  <span>Kottakkal, Kerala</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Email Newsletter Signup */}
      <section className="max-w-xl mx-auto px-4 py-14 text-center space-y-4">
        <h2 className="font-heading text-2xl sm:text-3xl">Subscribe to our emails</h2>
        <p className="text-sm text-[#3d081b]/75">
          Be the first to know about new crochet collections, DIY kits, and workshop dates.
        </p>
        {subscribed ? (
          <p className="text-sm font-semibold text-[#910f3f]">
            Thank you for subscribing to Sachecrafts!
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
            className="flex items-center max-w-md mx-auto rounded-full border-2 border-[#3d081b] bg-[#f2efdd] px-4 py-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="flex-1 bg-transparent text-sm text-[#3d081b] placeholder:text-[#3d081b]/60 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="p-1.5 text-[#3d081b] hover:text-[#910f3f]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
