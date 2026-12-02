"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { useSacheStore } from "@/store/useStore";
import ProductCard from "@/components/ProductCard";

function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialWishlist = searchParams.get("wishlist") === "true";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyWishlist, setOnlyWishlist] = useState(initialWishlist);

  const wishlist = useSacheStore((s) => s.wishlist);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (onlyWishlist && !wishlist.includes(p.id)) return false;
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (
        searchQuery.trim() &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, onlyWishlist, wishlist]);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          Sachecrafts Atelier
        </p>
        <h1 className="font-serif-luxury text-4xl">Handmade Crochet Collection</h1>
        <p className="text-muted-foreground max-w-2xl">
          Every piece is crocheted by hand in small batches using combed organic cotton and mercerized threads.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOnlyWishlist(false);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat && !onlyWishlist
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => setOnlyWishlist(!onlyWishlist)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
              onlyWishlist
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground hover:bg-primary/10"
            }`}
          >
            Wishlist ({wishlist.length})
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crochet pieces..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-secondary/40 rounded-2xl border border-border">
          <p className="font-serif-luxury text-xl mb-2">No pieces match your filter</p>
          <p className="text-sm text-muted-foreground">Try clearing your search or switching categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
    <Suspense fallback={<div className="container mx-auto px-6 py-12">Loading collection...</div>}>
      <ProductsCatalog />
    </Suspense>
  );
}
