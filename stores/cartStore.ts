"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import type { CartItem, Product } from "@/lib/types";

type CartState = {
  items: CartItem[];
  popupOpen: boolean;
  lastAdded?: string;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  hidePopup: () => void;
  totalItems: () => number;
  totalAmount: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      popupOpen: false,
      addItem: (product, quantity = 1) => {
        if (product.stock <= 0) {
          toast.error(`${product.title} is out of stock`);
          return;
        }
        const current = get().items;
        const existing = current.find((item) => item.id === product.id);
        const items = existing
          ? current.map((item) => (item.id === product.id ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item))
          : [...current, { ...product, quantity }];
        set({ items, popupOpen: true, lastAdded: product.title });
        toast.success(`${product.title} added to cart`);
        window.setTimeout(() => set({ popupOpen: false }), 4000);
      },
      removeItem: (productId) => set({ items: get().items.filter((item) => item.id !== productId) }),
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({ items: get().items.map((item) => (item.id === productId ? { ...item, quantity: Math.min(quantity, item.stock) } : item)) });
      },
      clearCart: () => set({ items: [] }),
      hidePopup: () => set({ popupOpen: false }),
      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalAmount: () => get().items.reduce((sum, item) => sum + item.quantity * item.price, 0)
    }),
    { name: "nukta-cart" }
  )
);
