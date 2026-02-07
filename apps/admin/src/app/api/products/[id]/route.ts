import { NextResponse } from "next/server";

const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL ||
  process.env.API_GATEWAY_URL ||
  "http://127.0.0.1:8000";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const base = PRODUCT_SERVICE_URL.replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/products/${id}`, {
      method: "DELETE",
    });
    if (res.status === 204 || res.ok) {
      return new NextResponse(null, { status: res.status });
    }
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(
      data?.message ? { error: data.message } : data,
      { status: res.status }
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[API DELETE /api/products/:id] failed:", message);
    return NextResponse.json(
      { error: "Product service unreachable", detail: message },
      { status: 502 }
    );
  }
}
