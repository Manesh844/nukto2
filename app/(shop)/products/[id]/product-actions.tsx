"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/types";
import { useCartStore } from "@/stores/cartStore";

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  return (
    <div className="mt-8">
      <div className="flex w-fit items-center rounded-md border border-white/10">
        <button className="p-3 hover:bg-white/10" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
        <span className="w-12 text-center font-semibold">{quantity}</span>
        <button className="p-3 hover:bg-white/10" onClick={() => setQuantity(Math.min(product.stock || 1, quantity + 1))} aria-label="Increase"><Plus className="h-4 w-4" /></button>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button onClick={() => addItem(product, quantity)} disabled={product.stock === 0}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
        <Button variant="secondary" disabled={product.stock === 0} onClick={() => { addItem(product, quantity); router.push("/checkout"); }}><ShoppingBag className="h-4 w-4" /> Buy Now</Button>
      </div>
    </div>
  );
}
