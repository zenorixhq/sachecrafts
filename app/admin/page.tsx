"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  GraduationCap,
  TrendingUp,
  Plus,
  CheckCircle2,
  ArrowLeft,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  MessageSquare,
} from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { COURSES } from "@/data/courses";

type Tab = "overview" | "products" | "orders" | "lms";

interface DemoOrder {
  id: string;
  customer: string;
  items: string;
  total: number;
  status: "Pending" | "Crafting" | "Shipped" | "Delivered";
  date: string;
}

const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "SC-1042",
    customer: "Aishwarya Menon",
    items: "Everlasting Crochet Tulip Bouquet × 1",
    total: 899,
    status: "Crafting",
    date: "Today, 11:20 AM",
  },
  {
    id: "SC-1041",
    customer: "Fathima Nasrin",
    items: "Custom Hamper (Signature Rose Box · 3 items)",
    total: 2439,
    status: "Pending",
    date: "Yesterday",
  },
  {
    id: "SC-1040",
    customer: "Sneha Nair",
    items: "Barnabas Striped-Sweater Amigurumi Bear × 1",
    total: 1290,
    status: "Shipped",
    date: "2 days ago",
  },
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<DemoOrder[]>(INITIAL_ORDERS);

  // Add Product Form State
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<Product["category"]>("Crochet Flowers");
  const [newPrice, setNewPrice] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice) return;
    const item: Product = {
      id: `sc-${Date.now()}`,
      slug: newName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: newName.trim(),
      category: newCategory,
      price: Number(newPrice),
      image: "/images/hero-crochet.jpg",
      rating: 5.0,
      reviews: 0,
      inStock: true,
      yarnType: "100% Combed Cotton",
      dimensions: "Standard",
      care: "Gentle hand wash",
      description: "Handcrafted crochet piece added from Admin Studio.",
      colors: ["Blush Pink", "Light Olive"],
    };
    setProducts([item, ...products]);
    setNewName("");
    setNewPrice("");
  };

  const updateOrderStatus = (id: string, status: DemoOrder["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const toggleStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginEmail.trim().toLowerCase() === "admin@sachecrafts.in" &&
      loginPassword === "sachecrafts2026"
    ) {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials. Use admin@sachecrafts.in / sachecrafts2026");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100svh-160px)] flex items-center justify-center px-4 py-12 bg-[#fcfaf7]">
        <div className="w-full max-w-sm rounded-2xl bg-white border border-[#3b1623]/10 overflow-hidden">
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#6d2e46]/25 shrink-0">
                <Image
                  src="/images/sachecrafts-logo.jpg"
                  alt="Sachecrafts"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h1 className="font-heading text-lg font-medium text-[#3b1623] leading-tight">
                  Sachecrafts studio
                </h1>
                <p className="text-xs text-[#685e62]">
                  Admin sign in
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="block text-xs font-medium text-[#3b1623]">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@sachecrafts.in"
                  className="w-full h-10 px-3 rounded-lg border border-[#3b1623]/15 bg-[#fcfaf7] text-sm text-[#3b1623] placeholder:text-[#91878b] focus:outline-none focus:border-[#6d2e46] focus:ring-2 focus:ring-[#6d2e46]/15 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="block text-xs font-medium text-[#3b1623]">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full h-10 px-3 pr-10 rounded-lg border border-[#3b1623]/15 bg-[#fcfaf7] text-sm text-[#3b1623] placeholder:text-[#91878b] focus:outline-none focus:border-[#6d2e46] focus:ring-2 focus:ring-[#6d2e46]/15 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#685e62] hover:text-[#3b1623] transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" strokeWidth={1.5} />
                    ) : (
                      <Eye className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="text-xs text-[#d9265c]" role="alert">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#3b1623] text-[#fcfaf7] text-sm font-medium hover:bg-[#6d2e46] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d2e46]"
              >
                Sign in
              </button>
            </form>
          </div>

          <div className="px-6 py-3 bg-[#f5f1eb] border-t border-[#3b1623]/8 flex items-center justify-between text-xs text-[#685e62]">
            <span>Demo access</span>
            <span className="font-mono text-[#3b1623]">admin@sachecrafts.in · sachecrafts2026</span>
          </div>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#3b1623]/15 text-xs font-medium text-[#685e62] hover:text-[#3b1623] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3b1623]/10 pb-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#685e62] hover:text-[#d9265c] mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to storefront
          </Link>
          <h1 className="font-heading text-2xl sm:text-3xl font-medium text-[#3b1623]">
            Sachecrafts Admin Studio
          </h1>
          <p className="text-xs text-[#685e62]">
            Manage crochet products, custom hamper orders, and LMS workshop seats.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "products", label: `Products (${products.length})` },
              { id: "orders", label: `Orders (${orders.length})` },
              { id: "lms", label: "LMS & Workshop" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === t.id
                  ? "bg-[#3b1623] text-white"
                  : "bg-[#eef2e6] text-[#4f5d38] hover:text-[#3b1623]"
              }`}
            >
              {t.label}
            </button>
          ))}
          <button
            onClick={() => setIsAuthenticated(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#3b1623]/15 text-xs font-medium text-[#685e62] hover:text-[#3b1623] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            Sign out
          </button>
        </div>
      </div>

      {/* KPI Cards (Overview) */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-white border border-[#261f22]/10 space-y-1">
              <div className="flex items-center justify-between text-[#685e62]">
                <span className="text-xs">Monthly revenue</span>
                <TrendingUp className="w-4 h-4 text-[#d9265c]" strokeWidth={1.5} />
              </div>
              <p className="font-heading text-2xl font-medium tabular-nums text-[#3b1623]">
                ₹42,680
              </p>
              <p className="text-[11px] text-[#4f5d38]">+18% vs last month</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#261f22]/10 space-y-1">
              <div className="flex items-center justify-between text-[#685e62]">
                <span className="text-xs">Active orders</span>
                <ShoppingBag className="w-4 h-4 text-[#d9265c]" strokeWidth={1.5} />
              </div>
              <p className="font-heading text-2xl font-medium tabular-nums text-[#3b1623]">
                {orders.length}
              </p>
              <p className="text-[11px] text-[#685e62]">Includes custom hampers</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#261f22]/10 space-y-1">
              <div className="flex items-center justify-between text-[#685e62]">
                <span className="text-xs">Catalog items</span>
                <Package className="w-4 h-4 text-[#4f5d38]" strokeWidth={1.5} />
              </div>
              <p className="font-heading text-2xl font-medium tabular-nums text-[#3b1623]">
                {products.length}
              </p>
              <p className="text-[11px] text-[#685e62]">Across 3 categories</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#261f22]/10 space-y-1">
              <div className="flex items-center justify-between text-[#685e62]">
                <span className="text-xs">LMS &amp; workshop</span>
                <GraduationCap className="w-4 h-4 text-[#4f5d38]" strokeWidth={1.5} />
              </div>
              <p className="font-heading text-2xl font-medium tabular-nums text-[#3b1623]">
                {COURSES.length} courses
              </p>
              <p className="text-[11px] text-[#4f5d38]">17th May Kottakkal</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#eef2e6]/70 border border-[#8a9a6b]/25 space-y-2">
            <p className="font-heading text-base font-medium text-[#3b1623]">
              Demo mode active
            </p>
            <p className="text-xs text-[#685e62] leading-relaxed">
              Changes made here (adding products or updating order statuses) update the current session. Connect PostgreSQL/Prisma and authentication to persist data in production.
            </p>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === "products" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddProduct}
            className="p-5 rounded-2xl bg-white border border-[#261f22]/10 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-medium text-[#3b1623]">Product name</label>
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Crochet Rose Keychain"
                className="w-full px-3.5 py-2 rounded-lg border border-[#261f22]/15 text-xs focus:outline-none focus:border-[#d9265c]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-[#3b1623]">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as Product["category"])}
                className="w-full px-3 py-2 rounded-lg border border-[#261f22]/15 text-xs bg-white"
              >
                <option value="Crochet Flowers">Crochet Flowers</option>
                <option value="Amigurumi">Amigurumi</option>
                <option value="Handmade Gifts">Handmade Gifts</option>
              </select>
            </div>
            <div className="flex gap-2">
              <input
                required
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price (₹)"
                className="w-full px-3 py-2 rounded-lg border border-[#261f22]/15 text-xs focus:outline-none focus:border-[#d9265c]"
              />
              <button
                type="submit"
                className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[#d9265c] text-white text-xs font-medium hover:bg-[#b81d4b]"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </form>

          <div className="bg-white rounded-2xl border border-[#261f22]/10 overflow-hidden">
            <div className="divide-y divide-[#261f22]/8">
              {products.map((p) => (
                <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-[#f5f1eb] shrink-0">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-medium text-[#3b1623] truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#6f7f54]">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-sm font-medium tabular-nums">₹{p.price}</span>
                    <button
                      onClick={() => toggleStock(p.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium ${
                        p.inStock
                          ? "bg-[#eef2e6] text-[#4f5d38]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {p.inStock ? "In stock" : "Out of stock"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <div className="bg-white rounded-2xl border border-[#261f22]/10 divide-y divide-[#261f22]/8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-heading text-sm font-medium text-[#3b1623]">
                    {order.id}
                  </span>
                  <span className="text-xs text-[#685e62]">· {order.date}</span>
                </div>
                <p className="text-sm font-medium text-[#3b1623]">{order.customer}</p>
                <p className="text-xs text-[#685e62]">{order.items}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium tabular-nums">
                  ₹{order.total.toLocaleString("en-IN")}
                </span>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateOrderStatus(order.id, e.target.value as DemoOrder["status"])
                  }
                  className="px-3 py-1.5 rounded-lg border border-[#261f22]/15 text-xs bg-[#fcfaf7]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Crafting">Crafting</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hi ${order.customer}, your Sachecrafts order ${order.id} (${order.items}) is currently ${order.status}. Total: ₹${order.total}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#eef2e6] text-[#4f5d38] text-xs font-medium hover:bg-[#d9265c] hover:text-white transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LMS & Workshop Tab */}
      {activeTab === "lms" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#261f22]/10 space-y-4">
            <h2 className="font-heading text-lg font-medium text-[#3b1623]">
              Active LMS courses
            </h2>
            <div className="space-y-3">
              {COURSES.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-xl bg-[#fcfaf7] border border-[#261f22]/8 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-[#3b1623]">{c.title}</p>
                    <p className="text-xs text-[#685e62]">{c.duration}</p>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#d9265c]">
                    ₹{c.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#eef2e6]/70 border border-[#8a9a6b]/25 space-y-3">
            <div className="flex items-center gap-2 text-[#4f5d38]">
              <CheckCircle2 className="w-5 h-5" />
              <h2 className="font-heading text-lg font-medium text-[#3b1623]">
                17th May 2026 Kottakkal Workshop
              </h2>
            </div>
            <p className="text-xs text-[#685e62] leading-relaxed">
              Langstroth Co-Works, Kottakkal · 10 AM – 4 PM · Material Kit &amp; Lunch included + 1-month recorded LMS access.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
