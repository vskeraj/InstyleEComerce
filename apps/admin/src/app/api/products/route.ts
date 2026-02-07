import { NextResponse } from "next/server";

const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL ||
  process.env.API_GATEWAY_URL ||
  "http://127.0.0.1:8000";

export async function GET() {
  try {
    const res = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/`, {
      cache: "no-store",
    });
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message ?? `Upstream returned ${res.status}` },
        { status: res.status }
      );
    }
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[API /api/products] fetch failed:", message);
    return NextResponse.json(
      {
        error: "Product service unreachable",
        detail: message,
        hint: "Start product-service: pnpm --filter product-service dev",
      },
      { status: 502 }
    );
  }
}
