import { NextResponse } from "next/server";
import { users } from "@/lib/mock-data";

export async function POST(request: Request) {
  const { login } = await request.json();
  const user = users.find((item) => item.email === login || item.username === login) || users[0];
  return NextResponse.json({ user });
}
