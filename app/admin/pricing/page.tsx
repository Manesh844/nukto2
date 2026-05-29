import { DataTable } from "@/components/admin/DataTable";
import { products } from "@/lib/mock-data";
import { discountPercent, formatPKR } from "@/lib/utils";

export default function AdminPricingPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Price Management</h1>
      <p className="mb-6 mt-2 text-slate-400">Connected to Products; every product appears here automatically.</p>
      <DataTable
        headers={["Product", "Current Price", "Original Price", "Discount %", "Nukta Coin Price", "Status", "Actions"]}
        rows={products.map((product) => [product.title, formatPKR(product.price), product.originalPrice ? formatPKR(product.originalPrice) : "-", `${discountPercent(product.price, product.originalPrice)}%`, product.nuktaCoinPrice || product.price, product.status, "Edit Price | Bulk Discount"])}
      />
    </div>
  );
}
