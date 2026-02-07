const CATEGORIES_URL = "http://localhost/api/v1/categories";

export type CategoryType = {
  id: number;
  name: string;
  slug: string;
};

export async function getCategories(): Promise<CategoryType[]> {
  try {
    const res = await fetch(CATEGORIES_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const data: unknown = await res.json();
    return (Array.isArray(data) ? data : []) as CategoryType[];
  } catch {
    return [];
  }
}
