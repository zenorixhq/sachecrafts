"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowUpDown, RotateCcw } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { useSacheStore } from "@/store/useStore";
import ProductCard from "@/components/ProductCard";

const CATEGORY_CARDS = [
  {
    id: "All",
    label: "Shop All",
    image: "/images/hero-crochet.jpg",
  },
  {
    id: "Crochet Flowers",
    label: "Crochet Flowers",
    image: "/images/crochet-flowers.jpg",
  },
  {
    id: "Amigurumi",
    label: "Amigurumi",
    image: "/images/amigurumi-collection.jpg",
  },
  {
    id: "Handmade Gifts",
    label: "Handmade Gifts",
    image: "/images/hero-craft-desk.jpg",
  },
] as const;

const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under600", label: "Under ₹600" },
  { id: "600to1200", label: "₹600 – ₹1,200" },
  { id: "over1200", label: "Over ₹1,200" },
] as const;

function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialWishlist = searchParams.get("wishlist") === "true";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [onlyWishlist, setOnlyWishlist] = useState(initialWishlist);

  const wishlist = useSacheStore((s) => s.wishlist);

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (onlyWishlist && !wishlist.includes(p.id)) return false;
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (priceRange === "under600" && p.price >= 600) return false;
      if (priceRange === "600to1200" && (p.price < 600 || p.price > 1200)) return false;
      if (priceRange === "over1200" && p.price <= 1200) return false;
      if (
        searchQuery.trim() &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, priceRange, sortBy, onlyWishlist, wishlist]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setPriceRange("all");
    setSortBy("featured");
    setOnlyWishlist(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-6">
      {/* Boutique Editorial Header + Custom Hamper Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#3b1623]/10 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#6f7f54]">Sachecrafts atelier</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-medium text-[#3b1623]">
            Shop all crochet
          </h1>
          <p className="text-sm text-[#685e62] max-w-xl">
            Handcrafted crochet flowers, amigurumi companions, and thoughtful handmade gifts made in small batches.
          </p>
        </div>
        <Link
          href="/hamper"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#d9265c] text-white text-xs font-medium hover:bg-[#b81d4b] transition-colors w-fit"
        >
          Build a custom hamper →
        </Link>
      </div>

      {/* 1. Visual Category Cards Bar */}
      <div className="bg-[#eef2e6]/70 p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl border border-[#8a9a6b]/25">
        <div className="flex items-start gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-1 px-2 sm:px-4">
          {CATEGORY_CARDS.map((card) => {
            const count =
              card.id === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === card.id).length;
            const active = selectedCategory === card.id && !onlyWishlist;
            return (
              <button
                key={card.id}
                onClick={() => {
                  setSelectedCategory(card.id);
                  setOnlyWishlist(false);
                }}
                className="flex flex-col items-center shrink-0 group/card focus:outline-none w-[82px] sm:w-[98px] p-1"
              >
                <div
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 border-2 ${
                    active
                      ? "border-[#ee2761] shadow-md -translate-y-0.5"
                      : "border-white shadow-sm hover:border-[#8a9a6b] hover:-translate-y-0.5"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    className="object-cover group-hover/card:scale-105 transition-transform duration-300"
                  />
                </div>
                <span
                  className={`text-xs sm:text-[13px] text-center whitespace-nowrap mt-2 ${
                    active
                      ? "font-bold text-[#ee2761]"
                      : "font-medium text-[#464242] group-hover/card:text-[#121212]"
                  }`}
                >
                  {card.label}
                </span>
                <span className="text-[10px] text-[#6f7f54] -mt-0.5">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Search, Price Pills & Sort Toolbar */}
      <div className="flex flex-col lg:flex-row gap-3 justify-between items-stretch lg:items-center bg-white p-3 sm:p-4 rounded-2xl border border-gray-200">
        <div className="flex flex-wrap items-center gap-2">
          {PRICE_RANGES.map((pr) => (
            <button
              key={pr.id}
              onClick={() => setPriceRange(pr.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                priceRange === pr.id
                  ? "bg-[#ee2761] text-white"
                  : "bg-[#eef2e6] text-[#4f5d38] hover:bg-[#fff1f7] hover:text-[#ee2761]"
              }`}
            >
              {pr.label}
            </button>
          ))}
          <button
            onClick={() => setOnlyWishlist(!onlyWishlist)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              onlyWishlist
                ? "bg-[#ee2761] text-white"
                : "bg-[#fff1f7] text-[#ee2761] hover:bg-[#ee2761] hover:text-white"
            }`}
          >
            Wishlist ({wishlist.length})
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crochet pieces..."
              className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 text-xs focus:outline-none focus:border-[#ee2761]"
            />
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6f7f54] shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="px-3 py-2 rounded-full border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#ee2761]"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-[#6f7f54] px-1">
        <span>
          Showing <strong className="text-[#121212]">{filtered.length}</strong> of{" "}
          {PRODUCTS.length} handcrafted pieces
        </span>
        {(selectedCategory !== "All" || priceRange !== "all" || searchQuery || onlyWishlist) && (
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[#ee2761] font-semibold hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Filters
          </button>
        )}
      </div>

      {/* 3. Alnaya-Style 4-Column Desktop / 2-Column Mobile Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#fff1f7]/50 rounded-2xl border border-gray-200 space-y-3">
          <p className="font-heading text-lg font-semibold text-[#121212]">
            No crochet pieces match your filter
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2 rounded-full bg-[#ee2761] text-white text-xs font-semibold"
          >
            Show All {PRODUCTS.length} Pieces
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-12 text-sm">Loading collection...</div>}>
      <ProductsCatalog />
    </Suspense>
  );
}
