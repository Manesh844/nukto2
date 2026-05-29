"use client";

import Link from "next/link";
import { ShoppingCart, X } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

export function CartPopup() {
  const popupOpen = useCartStore((state) => state.popupOpen);
  const totalItems = useCartStore((state) => state.totalItems());
  const hidePopup = useCartStore((state) => state.hidePopup);

  if (!popupOpen) return null;

  return (
    <div className="glass fixed bottom-24 right-5 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg p-4 shadow-2xl md:right-24">
      <ShoppingCart className="h-5 w-5 text-emerald" />
      <Link href="/cart" className="text-sm font-semibold">
        {totalItems} items in cart — View Cart
      </Link>
      <button onClick={hidePopup} aria-label="Close cart popup" className="rounded-full p-1 hover:bg-white/10">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
