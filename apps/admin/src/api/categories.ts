const CATEGORIES_URL = "http://localhost/api/v1/categories";

export type Category = {
  id: number;
  name: string;
  slug: string;
};

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(CATEGORIES_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function deleteCategory(id: number): Promise<boolean> {
  const res = await fetch(`${CATEGORIES_URL}/${id}`, { method: "DELETE" });
  return res.ok;
}

export type CreateCategoryPayload = {
  name: string;
  slug: string;
};

export async function createCategory(
  payload: CreateCategoryPayload
): Promise<Category | null> {
  try {
    const res = await fetch(CATEGORIES_URL, {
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
