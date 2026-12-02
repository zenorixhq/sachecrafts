"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle2, ArrowRight } from "lucide-react";
import { useSacheStore } from "@/store/useStore";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useSacheStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 1500 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 max-w-xl text-center space-y-5">
        <CheckCircle2 className="w-16 h-16 text-accent mx-auto" />
        <h1 className="font-serif-luxury text-4xl">Thank You for Your Order!</h1>
        <p className="text-muted-foreground">
          Your handcrafted Sachecrafts pieces are being prepared with care. You will receive an order confirmation shortly.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 space-y-8">
      <h1 className="font-serif-luxury text-4xl">Your Shopping Bag</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-secondary/40 rounded-3xl border border-border space-y-4">
          <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto" />
          <p className="font-serif-luxury text-2xl">Your bag is empty</p>
          <p className="text-sm text-muted-foreground">
            Explore our handmade crochet bags, amigurumi, and DIY starter kits.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            Browse Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}`}
                className="flex gap-4 p-4 rounded-2xl bg-card border border-border items-center"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-secondary shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product.slug}`} className="font-serif-luxury text-lg hover:text-primary">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">Palette: {item.selectedColor}</p>
                  <p className="font-bold mt-1">₹{item.product.price.toLocaleString("en-IN")}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.selectedColor, item.quantity - 1)
                    }
                    className="p-1.5 rounded-full border border-border hover:bg-secondary"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.selectedColor, item.quantity + 1)
                    }
                    className="p-1.5 rounded-full border border-border hover:bg-secondary"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                  className="p-2 text-muted-foreground hover:text-destructive"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCheckout}
            className="lg:col-span-4 p-6 rounded-3xl bg-card border border-border space-y-5 h-fit"
          >
            <h2 className="font-serif-luxury text-2xl">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-3 border-t border-border">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <input
                required
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-xl border border-border text-sm bg-background"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2.5 rounded-xl border border-border text-sm bg-background"
              />
              <input
                required
                placeholder="Delivery Address &amp; Pincode"
                className="w-full px-4 py-2.5 rounded-xl border border-border text-sm bg-background"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-hover transition-colors"
            >
              Place Order • ₹{total.toLocaleString("en-IN")}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
