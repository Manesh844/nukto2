"use client";

import { SlidersHorizontal } from "lucide-react";
import { categories } from "@/lib/mock-data";
import { Input, Select } from "@/components/ui/Input";

export function ProductFilters() {
  return (
    <aside className="glass rounded-lg p-4 lg:sticky lg:top-24">
      <div className="flex items-center gap-2 font-semibold">
        <SlidersHorizontal className="h-4 w-4 text-emerald" /> Filters
      </div>
      <div className="mt-5 space-y-5">
        <label className="block text-sm">
          <span className="mb-2 block text-slate-400">Search</span>
          <Input placeholder="Search products" />
        </label>
        <div>
          <p className="mb-2 text-sm text-slate-400">Category</p>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" className="accent-emerald" /> {category.name}
              </label>
            ))}
          </div>
        </div>
        <label className="block text-sm">
          <span className="mb-2 block text-slate-400">Price Range</span>
          <input type="range" min="100" max="10000" className="w-full accent-emerald" />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-slate-400">Sort By</span>
          <Select defaultValue="popular">
            <option value="newest">Newest</option>
            <option value="low">Price Low to High</option>
            <option value="high">Price High to Low</option>
            <option value="popular">Popular</option>
          </Select>
        </label>
      </div>
    </aside>
  );
}
