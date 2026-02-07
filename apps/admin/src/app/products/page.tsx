import { getProducts } from "@/api/products";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Products</h1>
      </div>
      <DataTable columns={columns} data={products} />
    </div>
  );
}
