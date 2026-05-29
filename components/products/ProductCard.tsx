"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/types";
import { discountPercent, formatPKR } from "@/lib/utils";
import { useCartStore } from "@/stores/cartStore";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <article className="group glass relative overflow-hidden rounded-lg p-3 transition hover:-translate-y-1 hover:shadow-glow">
      <button className="absolute right-5 top-5 z-10 rounded-full bg-slate-950/60 p-2 text-slate-300 transition hover:text-red-400" aria-label="Add to wishlist">
        <Heart className="h-4 w-4" />
      </button>
      {discount > 0 && <span className="absolute left-5 top-5 z-10 rounded-full bg-gold px-2 py-1 text-xs font-black text-slate-950">{discount}% OFF</span>}
      <Link href={`/products/${product.id}`} className="block overflow-hidden rounded-md bg-white/5">
        <Image src={product.images[0]} alt={product.title} width={600} height={600} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-emerald/10 px-2 py-1 text-xs font-semibold text-emerald">{product.category}</span>
          <span className="flex items-center gap-1 text-xs text-gold"><Star className="h-3 w-3 fill-current" /> {product.rating}</span>
        </div>
        <Link href={`/products/${product.id}`} className="mt-3 block min-h-11 font-semibold leading-snug line-clamp-2">{product.title}</Link>
        <div className="mt-2 flex items-end gap-2">
          <span className="text-lg font-black text-emerald">{formatPKR(product.price)}</span>
          {product.originalPrice && <span className="text-sm text-slate-500 line-through">{formatPKR(product.originalPrice)}</span>}
        </div>
        <div className="mt-2 text-xs">
          {product.stock === 0 ? <span className="text-red-300">Out of Stock</span> : product.stock <= 5 ? <span className="text-gold">Only {product.stock} left!</span> : <span className="text-emerald">In Stock</span>}
        </div>
        <Button onClick={() => addItem(product)} disabled={product.stock === 0} className="mt-4 w-full translate-y-0 md:translate-y-2 md:opacity-90 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </Button>
      </div>
    </article>
  );
}
