const ORDERS_URL = "http://localhost/api/v1/orders";

export type CreateOrderPayload = {
  email: string;
  items: { name: string; quantity: number; price: number }[];
  amount: number;
};

export type OrderType = {
  id: number;
  userId: string;
  email: string;
  amount: number;
  status: string;
  items: unknown;
  createdAt: string;
  updatedAt: string;
};

export async function createOrder(
  payload: CreateOrderPayload,
  token: string | null
): Promise<{ order?: OrderType; error?: string }> {
  if (!token) {
    return { error: "Please sign in to place an order." };
  }
  try {
    const res = await fetch(ORDERS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        error: (data as { message?: string })?.message ?? "Failed to create order.",
      };
    }
    return { order: data as OrderType };
  } catch {
    return { error: "Failed to create order. Please try again." };
  }
}

export async function getOrders(
  token: string | null
): Promise<{ orders?: OrderType[]; error?: string }> {
  if (!token) {
    return { error: "Please sign in to view orders." };
  }
  try {
    const res = await fetch(ORDERS_URL, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        error: (data as { message?: string })?.message ?? "Failed to load orders.",
      };
    }
    return { orders: Array.isArray(data) ? data : [] };
  } catch {
    return { error: "Failed to load orders. Please try again." };
  }
}
