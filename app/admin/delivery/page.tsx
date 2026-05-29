import { DataTable } from "@/components/admin/DataTable";
import { orders, users } from "@/lib/mock-data";

export default function AdminDeliveryPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Delivery Details & Tracking</h1>
      <div className="mt-6">
        <DataTable
          headers={["Order ID", "Username", "Full Name", "Phone", "Email", "Address", "City", "Province", "Postal", "Note", "Order Status", "Delivery Status", "Actions"]}
          rows={orders.map((order) => {
            const user = users.find((item) => item.id === order.userId) || users[0];
            return [order.id, user.username, user.fullName, user.phone, user.email, "House 12, Main Road", order.city, "Punjab", "-", "-", order.orderStatus, order.deliveryStatus, "Update | Copy | Call"];
          })}
        />
      </div>
    </div>
  );
}
