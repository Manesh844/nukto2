"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { products } from "@/lib/mock-data";
import { useCartStore } from "@/stores/cartStore";
import { useAuthStore } from "@/stores/authStore";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const totalItems = useCartStore((state) => state.totalItems());
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    const needle = query.toLowerCase();
    return products.filter((product) => product.title.toLowerCase().includes(needle) || product.category.toLowerCase().includes(needle)).slice(0, 5);
  }, [query]);

  const nav = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/category/tech-gadgets", label: "Categories" },
    { href: "/support", label: "Support" }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0a0a1a]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="group flex items-center text-2xl font-black tracking-tight">
          nukta<span className="ml-1 h-3 w-3 rounded-full bg-emerald shadow-glow transition group-hover:scale-125" />
          <span className="text-emerald">.shop</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-emerald">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="relative ml-auto hidden w-full max-w-sm md:block">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald" />
          {suggestions.length > 0 && (
            <div className="glass absolute top-12 w-full rounded-lg p-2 shadow-2xl">
              {suggestions.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`} className="block rounded-md px-3 py-2 text-sm hover:bg-white/10" onClick={() => setQuery("")}>
                  {product.title}
                </Link>
              ))}
            </div>
          )}
        </div>
        {totalItems > 0 && <ButtonLink href="/checkout" className="hidden md:inline-flex" variant="secondary">Checkout</ButtonLink>}
        <Link href="/cart" className="relative rounded-full border border-white/10 bg-white/5 p-2 transition hover:scale-105 hover:bg-white/10" aria-label="Cart">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && <span className="animate-badge-bounce absolute -right-2 -top-2 rounded-full bg-emerald px-2 py-0.5 text-xs font-black text-slate-950">{totalItems}</span>}
        </Link>
        <div className="hidden md:block">
          {user ? (
            <div className="group relative">
              <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm">
                <UserRound className="h-4 w-4" /> {user.username}
              </button>
              <div className="glass invisible absolute right-0 top-12 w-44 rounded-lg p-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                <Link href="/account" className="block rounded-md px-3 py-2 text-sm hover:bg-white/10">Profile</Link>
                <Link href="/account/wallet" className="block rounded-md px-3 py-2 text-sm hover:bg-white/10">Wallet</Link>
                <Link href="/account/orders" className="block rounded-md px-3 py-2 text-sm hover:bg-white/10">Orders</Link>
                <button onClick={logout} className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-300 hover:bg-white/10">Logout</button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <ButtonLink href="/login" variant="ghost">Login</ButtonLink>
              <ButtonLink href="/signup">Signup</ButtonLink>
            </div>
          )}
        </div>
        <button className="rounded-full border border-white/10 bg-white/5 p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#0a0a1a] p-4 md:hidden">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald" />
          </div>
          <nav className="grid gap-2">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 hover:bg-white/10" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href={user ? "/account" : "/login"} className="rounded-md px-3 py-2 hover:bg-white/10" onClick={() => setOpen(false)}>
              {user ? "My Account" : "Login / Signup"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
