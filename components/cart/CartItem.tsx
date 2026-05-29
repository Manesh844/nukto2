"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/lib/types";
import { formatPKR } from "@/lib/utils";
import { useCartStore } from "@/stores/cartStore";

export function CartItem({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="glass grid gap-4 rounded-lg p-4 sm:grid-cols-[96px_1fr_auto]">
      <Image src={item.images[0]} alt={item.title} width={96} height={96} className="aspect-square rounded-md object-cover" />
      <div>
        <h3 className="font-semibold">{item.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{formatPKR(item.price)} each</p>
        <div className="mt-4 flex w-fit items-center rounded-md border border-white/10">
          <button className="p-2 hover:bg-white/10" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
          <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
          <button className="p-2 hover:bg-white/10" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase"><Plus className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
        <p className="font-black text-emerald">{formatPKR(item.price * item.quantity)}</p>
        <button onClick={() => removeItem(item.id)} className="mt-0 rounded-md p-2 text-red-300 hover:bg-red-500/10 sm:mt-6" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
