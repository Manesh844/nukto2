import { NextResponse } from "next/server";
import { getProduct } from "@/lib/mock-data";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, ...(await request.json()) });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, deleted: true });
}
