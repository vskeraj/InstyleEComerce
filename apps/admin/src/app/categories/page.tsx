import { getCategories } from "@/api/categories";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Categories</h1>
      </div>
      <DataTable columns={columns} data={categories} />
    </div>
  );
}
