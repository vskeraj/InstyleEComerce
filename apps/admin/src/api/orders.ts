const ORDERS_URL = `http://localhost/api/v1/orders`;

export type Order = {
  id: number;
  userId: string;
  email: string;
  amount: number;
  status: string;
  items: unknown;
  createdAt: string;
  updatedAt: string;
};

export async function getOrders(): Promise<Order[]> {
  try {
    const res = await fetch(`${ORDERS_URL}/all`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
