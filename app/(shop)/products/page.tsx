import type { Metadata } from "next";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Products",
  description: "Shop all Nukta.Shop products with free delivery across Pakistan."
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black">All Products</h1>
        <p className="mt-2 text-slate-400">Search, filter, sort, and add your favorites to cart.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <ProductFilters />
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
