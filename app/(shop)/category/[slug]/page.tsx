import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getCategory, products } from "@/lib/mock-data";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategory(params.slug);
  if (!category) notFound();
  const filtered = products.filter((product) => product.categoryId === category.id);
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">{category.name}</h1>
      <p className="mb-8 mt-2 text-slate-400">{category.description}</p>
      <ProductGrid products={filtered} />
    </section>
  );
}
