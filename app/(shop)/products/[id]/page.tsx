import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductActions } from "./product-actions";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getProduct, products } from "@/lib/mock-data";
import { discountPercent, formatPKR } from "@/lib/utils";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const product = getProduct(params.id);
  return {
    title: product?.title || "Product",
    description: product?.description
  };
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) notFound();
  const discount = discountPercent(product.price, product.originalPrice);
  const related = products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images,
    offers: { "@type": "Offer", priceCurrency: "PKR", price: product.price, availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass overflow-hidden rounded-lg p-4">
          <Image src={product.images[0]} alt={product.title} width={900} height={900} className="aspect-square rounded-md object-cover transition hover:scale-[1.02]" priority />
        </div>
        <div>
          <span className="rounded-full bg-emerald/10 px-3 py-1 text-sm font-semibold text-emerald">{product.category}</span>
          <h1 className="mt-5 text-4xl font-black">{product.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">{product.description}</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl font-black text-emerald">{formatPKR(product.price)}</span>
            {product.originalPrice && <span className="text-xl text-slate-500 line-through">{formatPKR(product.originalPrice)}</span>}
            {discount > 0 && <span className="rounded-full bg-gold px-3 py-1 text-sm font-black text-slate-950">{discount}% OFF</span>}
          </div>
          <p className="mt-3 text-sm text-slate-400">Nukta Coin Price: {(product.nuktaCoinPrice || product.price).toLocaleString()} coins</p>
          <ProductActions product={product} />
          <div className="glass mt-8 rounded-lg p-5">
            <h2 className="text-xl font-bold">Specifications</h2>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-slate-500">Stock</dt><dd>{product.stock > 0 ? `${product.stock} available` : "Out of stock"}</dd></div>
              <div><dt className="text-slate-500">Delivery</dt><dd>Free nationwide</dd></div>
              <div><dt className="text-slate-500">Payment</dt><dd>Nukta Wallet, EasyPaisa, JazzCash</dd></div>
              <div><dt className="text-slate-500">Returns</dt><dd>7-day return window</dd></div>
            </dl>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-5 text-2xl font-black">Related Products</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </section>
  );
}
