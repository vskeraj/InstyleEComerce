const PRODUCTS_URL = "http://localhost/api/v1/products";

export type Product = {
  id: number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: string[] | Record<string, string>;
  categorySlug: string;
};

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(PRODUCTS_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function deleteProduct(id: number): Promise<boolean> {
  const res = await fetch(`${PRODUCTS_URL}/${id}`, { method: "DELETE" });
  return res.ok;
}

export type CreateProductPayload = {
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
  categorySlug: string;
};

export async function createProduct(
  payload: CreateProductPayload
): Promise<Product | null> {
  try {
    const res = await fetch(PRODUCTS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
