import { NextResponse } from "next/server";
import { products } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase();
  const category = searchParams.get("category");
  let data = products;
  if (query) data = data.filter((product) => [product.title, product.description, product.category].some((value) => value.toLowerCase().includes(query)));
  if (category) data = data.filter((product) => product.categoryId === category);
  return NextResponse.json({ products: data, total: data.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ id: crypto.randomUUID(), ...body }, { status: 201 });
}
