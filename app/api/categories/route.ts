import { NextResponse } from "next/server";
import { categories } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ categories });
}

export async function POST(request: Request) {
  return NextResponse.json({ id: crypto.randomUUID(), ...(await request.json()) }, { status: 201 });
}
