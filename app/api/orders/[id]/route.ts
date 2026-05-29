import { NextResponse } from "next/server";
import { orders } from "@/lib/mock-data";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const order = orders.find((item) => item.id === params.id);
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(order);
}
