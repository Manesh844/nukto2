import Image from "next/image";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { categories, products } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Product Management</h1>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <DataTable
          headers={["ID", "Image", "Title", "Category", "Price", "Stock", "Status", "Date Added", "Actions"]}
          rows={products.map((product) => [product.id, <Image key={product.id} src={product.images[0]} alt={product.title} width={48} height={48} className="rounded" />, product.title, product.category, formatPKR(product.price), product.stock, product.status, "2026-05-20", "Edit | Image | Remove"])}
        />
        <form className="glass grid h-fit gap-3 rounded-lg p-5">
          <h2 className="text-xl font-bold">Add Product</h2>
          <Input placeholder="Title" />
          <Textarea placeholder="Description" />
          <Select>{categories.map((category) => <option key={category.id}>{category.name}</option>)}</Select>
          <Input type="number" placeholder="Price" />
          <Input type="number" placeholder="Stock Quantity" />
          <Input type="file" multiple />
          <Select><option>Active</option><option>Draft</option></Select>
          <Button type="button">Save Product</Button>
        </form>
      </div>
    </div>
  );
}
