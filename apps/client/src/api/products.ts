import { ProductType } from "@/types";

const PRODUCTS_URL = `http://localhost/api/v1/products`;

export type GetProductsParams = {
  sort?: string | null;
  category?: string | null;
  search?: string | null;
  limit?: number;
};

export async function getProducts(
  params?: GetProductsParams,
): Promise<ProductType[]> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.sort) searchParams.set("sort", params.sort);
    if (params?.category && params.category !== "all")
      searchParams.set("category", params.category);
    if (params?.search) searchParams.set("search", params.search);
    if (params?.limit != null) searchParams.set("limit", String(params.limit));

    const url = searchParams.toString()
      ? `${PRODUCTS_URL}?${searchParams.toString()}`
      : PRODUCTS_URL;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const data: unknown = await res.json();
    return (Array.isArray(data) ? data : []) as ProductType[];
  } catch {
    return [];
  }
}

export async function getProduct(id: string): Promise<ProductType | null> {
  try {
    const res = await fetch(`${PRODUCTS_URL}/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    return data as ProductType;
  } catch {
    return null;
  }
}
