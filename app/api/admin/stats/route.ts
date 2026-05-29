import { NextResponse } from "next/server";
import { orders, products, transactions, users } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    totalOrders: orders.length,
    totalUsers: users.length,
    totalProducts: products.length,
    pendingDeposits: transactions.filter((item) => item.type === "deposit" && item.status === "pending").length,
    pendingWithdrawals: transactions.filter((item) => item.type === "withdrawal" && item.status === "pending").length
  });
}
