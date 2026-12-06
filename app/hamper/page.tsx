"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Gift, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { useSacheStore } from "@/store/useStore";

const BOX_OPTIONS = [
  { id: "kraft", name: "Petite Kraft Gift Box", price: 150, desc: "Ribbed kraft box with shredded tissue" },
  { id: "rose", name: "Signature Rose Keepsake Box", price: 299, desc: "Rigid blush-rose box with satin ribbon" },
  { id: "basket", name: "Handwoven Cotton Basket", price: 499, desc: "Reusable woven basket with dried florals" },
];

const RIBBON_COLORS = ["Dusty Pink", "Sage Olive", "Warm Cream"] as const;

export default function CustomHamperPage() {
  const addToCart = useSacheStore((s) => s.addToCart);
  const [selectedBox, setSelectedBox] = useState(BOX_OPTIONS[1]);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [ribbon, setRibbon] = useState<string>(RIBBON_COLORS[0]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  const toggleItem = (id: string, delta: number) => {
    setSelectedItems((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const chosenProducts = Object.entries(selectedItems)
    .map(([id, qty]) => ({
      product: PRODUCTS.find((p) => p.id === id)!,
      qty,
    }))
    .filter((entry) => entry.product);

  const itemsTotal = chosenProducts.reduce(
    (sum, entry) => sum + entry.product.price * entry.qty,
    0
  );
  const totalCount = chosenProducts.reduce((sum, entry) => sum + entry.qty, 0);
  const grandTotal = selectedBox.price + itemsTotal;

  const handleAddHamper = () => {
    if (totalCount === 0) return;
    const hamperProduct: Product = {
      id: `hamper-${Date.now()}`,
      slug: "custom-hamper",
      name: `Custom Hamper (${selectedBox.name} · ${totalCount} items)`,
      category: "Handmade Gifts",
      price: grandTotal,
      image: "/images/hero-crochet.jpg",
      rating: 5,
      reviews: 1,
      inStock: true,
      yarnType: "Curated Cotton Crochet",
      dimensions: selectedBox.name,
      care: "Handmade with love",
      description: `Ribbon: ${ribbon}${note ? ` | Note: ${note}` : ""}`,
      colors: [ribbon],
    };
    addToCart(hamperProduct, ribbon);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-2 border-b border-[#3b1623]/10 pb-6">
        <p className="text-xs font-medium text-[#6f7f54]">Curate your own gift</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-medium text-[#3b1623]">
          Build a custom crochet hamper
        </h1>
        <p className="text-sm text-[#685e62] max-w-xl">
          Choose your keepsake box, pick your favorite crochet flowers, amigurumi, or handmade gifts, and add a personal note.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Steps 1 & 2 */}
        <div className="lg:col-span-8 space-y-10">
          {/* Step 1: Choose Box */}
          <section className="space-y-4">
            <h2 className="font-heading text-lg font-medium text-[#3b1623]">
              1. Choose your hamper box
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {BOX_OPTIONS.map((box) => {
                const active = selectedBox.id === box.id;
                return (
                  <button
                    key={box.id}
                    onClick={() => setSelectedBox(box)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      active
                        ? "border-[#d9265c] bg-[#fff1f7]/60"
                        : "border-[#261f22]/10 bg-white hover:border-[#261f22]/25"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Gift className="w-4 h-4 text-[#d9265c]" strokeWidth={1.5} />
                      <span className="text-xs font-medium tabular-nums text-[#3b1623]">
                        ₹{box.price}
                      </span>
                    </div>
                    <p className="font-heading text-sm font-medium text-[#3b1623]">{box.name}</p>
                    <p className="text-xs text-[#685e62] mt-0.5">{box.desc}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Pick Crochet Items */}
          <section className="space-y-4">
            <h2 className="font-heading text-lg font-medium text-[#3b1623]">
              2. Pick your crochet pieces
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {PRODUCTS.map((p) => {
                const qty = selectedItems[p.id] || 0;
                return (
                  <div
                    key={p.id}
                    className={`rounded-xl border overflow-hidden bg-white flex flex-col justify-between transition-colors ${
                      qty > 0 ? "border-[#d9265c]" : "border-[#261f22]/10"
                    }`}
                  >
                    <div className="relative aspect-square bg-[#f5f1eb]">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-[11px] text-[#6f7f54]">{p.category}</p>
                      <p className="font-heading text-xs font-medium text-[#3b1623] line-clamp-2">
                        {p.name}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-medium tabular-nums">₹{p.price}</span>
                        {qty === 0 ? (
                          <button
                            onClick={() => toggleItem(p.id, 1)}
                            className="px-2.5 py-1 rounded-lg bg-[#eef2e6] text-[#4f5d38] text-xs font-medium hover:bg-[#d9265c] hover:text-white transition-colors"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => toggleItem(p.id, -1)}
                              className="p-1 rounded-md border border-[#261f22]/15"
                              aria-label="Remove one"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-medium tabular-nums w-4 text-center">
                              {qty}
                            </span>
                            <button
                              onClick={() => toggleItem(p.id, 1)}
                              className="p-1 rounded-md border border-[#261f22]/15"
                              aria-label="Add one"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Hamper Summary */}
        <aside className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#261f22]/10 space-y-5 sticky top-24">
          <h2 className="font-heading text-xl font-medium text-[#3b1623]">Your hamper</h2>

          <div className="space-y-2 text-xs border-b border-[#261f22]/10 pb-4">
            <div className="flex justify-between">
              <span className="text-[#685e62]">{selectedBox.name}</span>
              <span className="tabular-nums font-medium">₹{selectedBox.price}</span>
            </div>
            {chosenProducts.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between gap-2">
                <span className="text-[#685e62] truncate">
                  {qty}× {product.name}
                </span>
                <span className="tabular-nums font-medium shrink-0">
                  ₹{product.price * qty}
                </span>
              </div>
            ))}
          </div>

          {/* Ribbon & Note */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#3b1623]">Ribbon color</p>
            <div className="flex flex-wrap gap-2">
              {RIBBON_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setRibbon(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    ribbon === c
                      ? "border-[#d9265c] bg-[#fff1f7] text-[#d9265c]"
                      : "border-[#261f22]/10 text-[#685e62]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Optional gift note..."
              className="w-full p-3 rounded-xl border border-[#261f22]/15 text-xs focus:outline-none focus:border-[#d9265c]"
            />
          </div>

          <div className="flex justify-between items-baseline pt-2 border-t border-[#261f22]/10">
            <span className="text-sm font-medium text-[#3b1623]">Total</span>
            <span className="text-xl font-medium tabular-nums text-[#3b1623]">
              ₹{grandTotal.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            onClick={handleAddHamper}
            disabled={totalCount === 0}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#d9265c] text-white text-sm font-medium hover:bg-[#b81d4b] transition-colors disabled:opacity-40"
          >
            {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            {added ? "Hamper added to bag" : "Add hamper to bag"}
          </button>

          {added && (
            <Link
              href="/cart"
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#d9265c] hover:underline"
            >
              View shopping bag <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
