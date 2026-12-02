"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

interface SacheStore {
  cart: CartItem[];
  wishlist: string[];
  enrolledCourses: string[];
  completedLessons: string[];
  workshopRegistered: boolean;

  addToCart: (product: Product, color?: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  enrollCourse: (courseId: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  registerWorkshop: () => void;
}

export const useSacheStore = create<SacheStore>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      enrolledCourses: ["course-1"], // Free preview / starter course unlocked by default
      completedLessons: [],
      workshopRegistered: false,

      addToCart: (product, color) =>
        set((state) => {
          const chosenColor = color || product.colors[0] || "Default";
          const existing = state.cart.find(
            (item) => item.product.id === product.id && item.selectedColor === chosenColor
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id && item.selectedColor === chosenColor
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return {
            cart: [...state.cart, { product, quantity: 1, selectedColor: chosenColor }],
          };
        }),

      removeFromCart: (productId, color) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.product.id === productId && item.selectedColor === color)
          ),
        })),

      updateQuantity: (productId, color, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter(
                  (item) => !(item.product.id === productId && item.selectedColor === color)
                )
              : state.cart.map((item) =>
                  item.product.id === productId && item.selectedColor === color
                    ? { ...item, quantity }
                    : item
                ),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      enrollCourse: (courseId) =>
        set((state) => ({
          enrolledCourses: state.enrolledCourses.includes(courseId)
            ? state.enrolledCourses
            : [...state.enrolledCourses, courseId],
        })),

      toggleLessonComplete: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons.filter((id) => id !== lessonId)
            : [...state.completedLessons, lessonId],
        })),

      registerWorkshop: () => set({ workshopRegistered: true }),
    }),
    {
      name: "sachecrafts-store-v1",
    }
  )
);
