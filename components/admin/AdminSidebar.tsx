"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Boxes, CircleDollarSign, Folder, LogOut, Settings, ShoppingCart, Truck, Users, WalletCards } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";

const items = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/categories", label: "Categories", icon: Folder },
  { href: "/admin/pricing", label: "Pricing", icon: CircleDollarSign },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/delivery", label: "Delivery", icon: Truck },
  { href: "/admin/wallet", label: "Wallet Management", icon: WalletCards },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const adminLogout = useAuthStore((state) => state.adminLogout);

  return (
    <aside className="min-h-screen border-r border-white/10 bg-[#070711] p-4">
      <Link href="/admin" className="mb-8 flex items-center text-xl font-black">
        nukta<span className="mx-1 h-2.5 w-2.5 rounded-full bg-emerald" /><span className="text-emerald">admin</span>
      </Link>
      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white", pathname === item.href && "bg-emerald text-slate-950 hover:bg-emerald hover:text-slate-950")}>
              <Icon className="h-4 w-4" /> {item.label}
            </Link>
          );
        })}
        <button
          onClick={() => {
            adminLogout();
            router.push("/admin");
          }}
          className="mt-4 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </nav>
    </aside>
  );
}
