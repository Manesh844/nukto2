import { DataTable } from "@/components/admin/DataTable";
import { orders } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Order Management</h1>
      <p className="mb-6 mt-2 text-slate-400">New/pending orders: {orders.filter((order) => order.orderStatus === "pending" || order.paymentStatus === "pending").length}</p>
      <DataTable
        headers={["Order ID", "Username", "Email", "Products Ordered", "Total", "Payment Method", "Payment Status", "Order Status", "Order Date", "Actions"]}
        rows={orders.map((order) => [order.id, order.userId, "customer@example.com", order.items.map((item) => item.title).join(", "), formatPKR(order.totalAmount), order.paymentMethod, order.paymentStatus, order.orderStatus, order.createdAt, "View | Status | Verify | Print"])}
      />
    </div>
  );
}
