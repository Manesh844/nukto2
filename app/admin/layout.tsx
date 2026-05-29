"use client";

import { useAuthStore } from "@/stores/authStore";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminLogin } from "./login";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = useAuthStore((state) => state.admin);
  if (!admin) return <AdminLogin />;
  return (
    <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
      <AdminSidebar />
      <main className="p-4 lg:p-8">{children}</main>
    </div>
  );
}
