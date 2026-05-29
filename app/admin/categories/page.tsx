import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { categories, products } from "@/lib/mock-data";

export default function AdminCategoriesPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Category Management</h1>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <DataTable headers={["ID", "Name", "Slug", "Product Count", "Status", "Actions"]} rows={categories.map((category) => [category.id, category.name, category.slug, products.filter((product) => product.categoryId === category.id).length, category.status, "Edit | Remove"])} />
        <form className="glass grid h-fit gap-3 rounded-lg p-5">
          <h2 className="text-xl font-bold">Add Category</h2>
          <Input placeholder="Name" />
          <Input placeholder="Slug auto-generated" />
          <Textarea placeholder="Description" />
          <Input type="file" />
          <Select><option>Active</option><option>Hidden</option></Select>
          <Button type="button">Save Category</Button>
        </form>
      </div>
    </div>
  );
}
