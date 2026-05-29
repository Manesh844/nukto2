import { CircleDollarSign, Package, ShoppingCart, Users, WalletCards } from "lucide-react";
import { AdminCharts } from "@/components/admin/Charts";
import { StatCard } from "@/components/admin/StatCard";
import { DataTable } from "@/components/admin/DataTable";
import { orders, products, transactions, users } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";

export default function AdminDashboardPage() {
  const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const pendingDeposits = transactions.filter((item) => item.type === "deposit" && item.status === "pending").length;
  const pendingWithdrawals = transactions.filter((item) => item.type === "withdrawal" && item.status === "pending").length;
  return (
    <div>
      <h1 className="text-3xl font-black">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Revenue" value={formatPKR(revenue)} icon={CircleDollarSign} />
        <StatCard label="Total Orders" value={String(orders.length)} icon={ShoppingCart} tone="gold" />
        <StatCard label="Total Users" value={String(users.length)} icon={Users} />
        <StatCard label="Total Products" value={String(products.length)} icon={Package} />
        <StatCard label="Pending Wallet" value={`${pendingDeposits}/${pendingWithdrawals}`} icon={WalletCards} tone="gold" />
      </div>
      <div className="mt-6">
        <AdminCharts />
      </div>
      <div className="mt-6">
        <h2 className="mb-4 text-xl font-bold">Recent Activity</h2>
        <DataTable headers={["Order", "User", "Amount", "Status"]} rows={orders.map((order) => [order.id, order.userId, formatPKR(order.totalAmount), order.orderStatus])} />
      </div>
    </div>
  );
}
