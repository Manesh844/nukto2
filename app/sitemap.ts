import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nukta.shop";
  return [
    "",
    "/products",
    "/cart",
    "/support",
    "/terms",
    "/about",
    "/login",
    "/signup",
    ...products.map((product) => `/products/${product.id}`),
    ...categories.map((category) => `/category/${category.slug}`)
  ].map((url) => ({
    url: `${base}${url}`,
    lastModified: new Date()
  }));
}
