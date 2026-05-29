import { NextResponse } from "next/server";
import { orders } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  return NextResponse.json({ id: `NS-${Date.now()}`, ...(await request.json()), createdAt: new Date().toISOString() }, { status: 201 });
}
