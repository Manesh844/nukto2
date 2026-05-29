import { NextResponse } from "next/server";

export async function POST(request: Request) {
  return NextResponse.json({ id: crypto.randomUUID(), type: "withdrawal", status: "pending", ...(await request.json()) }, { status: 201 });
}
