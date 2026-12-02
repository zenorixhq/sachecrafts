"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, Heart, Star, Check } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useSacheStore } from "@/store/useStore";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);

  const addToCart = useSacheStore((s) => s.addToCart);
  const toggleWishlist = useSacheStore((s) => s.toggleWishlist);
  const wishlist = useSacheStore((s) => s.wishlist);
  const isWished = wishlist.includes(product.id);

  const handleAdd = () => {
    addToCart(product, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 relative aspect-square rounded-3xl overflow-hidden bg-secondary border border-border">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              {product.category}
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl">{product.name}</h1>
            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 font-medium">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && (
              <span className="text-base text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-wider font-semibold">
              Yarn Palette: <span className="text-primary">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                    selectedColor === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-hover transition-colors"
            >
              {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              {added ? "Added to Bag" : "Add to Bag"}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
              className="px-4 py-3.5 rounded-full border border-border hover:bg-secondary transition-colors"
            >
              <Heart className={`w-5 h-5 ${isWished ? "fill-primary text-primary" : ""}`} />
            </button>
          </div>

          {/* Craft Specs */}
          <div className="rounded-2xl bg-secondary/60 border border-border p-5 space-y-2.5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Yarn</span>
              <span className="font-medium text-right">{product.yarnType}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Dimensions</span>
              <span className="font-medium text-right">{product.dimensions}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Care</span>
              <span className="font-medium text-right">{product.care}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
