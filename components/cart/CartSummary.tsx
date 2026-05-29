"use client";

import { Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { formatPKR } from "@/lib/utils";
import { useCartStore } from "@/stores/cartStore";

export function CartSummary() {
  const subtotal = useCartStore((state) => state.totalAmount());
  return (
    <aside className="glass h-fit rounded-lg p-5 lg:sticky lg:top-24">
      <h2 className="text-xl font-bold">Order Summary</h2>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between text-slate-400"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
        <div className="flex justify-between text-emerald"><span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Delivery</span><span>FREE</span></div>
        <div className="border-t border-white/10 pt-3 text-lg font-black">
          <div className="flex justify-between"><span>Total</span><span className="text-emerald">{formatPKR(subtotal)}</span></div>
        </div>
      </div>
      <ButtonLink href="/checkout" className="mt-6 w-full">Proceed to Checkout</ButtonLink>
      <p className="mt-3 text-center text-xs text-slate-500">Free delivery on all orders. No minimum purchase required.</p>
    </aside>
  );
}
