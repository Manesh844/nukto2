import { NextResponse } from "next/server";
import { users } from "@/lib/mock-data";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json(users.find((user) => user.id === params.id));
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, ...(await request.json()) });
}
