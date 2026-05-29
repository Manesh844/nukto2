"use client";

import Link from "next/link";
import { Heart, Package, Settings, Wallet } from "lucide-react";
import { WalletCard } from "@/components/wallet/WalletCard";
import { orders, products } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";

export default function AccountPage() {
  const user = useAuthStore((state) => state.user);
  if (!user) {
    return <AccountGate />;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Welcome, {user.fullName}</h1>
      <p className="mt-2 text-slate-400">Manage profile, orders, wishlist, and Nukta Wallet.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-6">
          <WalletCard />
          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/account/orders" className="glass rounded-lg p-5 transition hover:-translate-y-1"><Package className="h-6 w-6 text-emerald" /><p className="mt-3 font-bold">Orders</p></Link>
            <Link href="/account/wallet" className="glass rounded-lg p-5 transition hover:-translate-y-1"><Wallet className="h-6 w-6 text-gold" /><p className="mt-3 font-bold">Wallet</p></Link>
            <Link href="/account/settings" className="glass rounded-lg p-5 transition hover:-translate-y-1"><Settings className="h-6 w-6 text-emerald" /><p className="mt-3 font-bold">Settings</p></Link>
          </div>
          <div className="glass rounded-lg p-5">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-md bg-white/5 p-3 text-sm">
                  <span>{order.id}</span>
                  <span>{order.orderStatus}</span>
                  <span className="font-bold text-emerald">{formatPKR(order.totalAmount)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="glass h-fit rounded-lg p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Heart className="h-5 w-5 text-red-300" /> Wishlist</h2>
          <div className="mt-4 space-y-3">
            {products.slice(0, 3).map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="block rounded-md bg-white/5 p-3 text-sm hover:bg-white/10">{product.title}</Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function AccountGate() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-black">Login required</h1>
      <p className="mt-3 text-slate-400">Please login to view your account dashboard.</p>
      <Link href="/login?redirect=/account" className="mt-6 rounded-md bg-emerald px-5 py-2 font-semibold text-slate-950">Login</Link>
    </section>
  );
}
