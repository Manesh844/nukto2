"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { ButtonLink } from "@/components/ui/Button";
import { useCartStore } from "@/stores/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);

  if (items.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <div className="glass grid h-24 w-24 place-items-center rounded-full">
          <ShoppingBag className="h-10 w-10 text-emerald" />
        </div>
        <h1 className="mt-6 text-4xl font-black">Your cart is empty</h1>
        <p className="mt-3 text-slate-400">Fresh products are waiting for your first click.</p>
        <ButtonLink href="/products" className="mt-8">Continue Shopping</ButtonLink>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black">Shopping Cart</h1>
          <p className="mt-2 text-slate-400">{items.length} product lines ready for checkout.</p>
        </div>
        <Link href="/products" className="text-sm text-emerald">Continue Shopping</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          {items.map((item) => <CartItem key={item.id} item={item} />)}
        </div>
        <CartSummary />
      </div>
    </section>
  );
}
