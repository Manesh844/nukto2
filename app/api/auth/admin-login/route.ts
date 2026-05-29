import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const validUsername = process.env.ADMIN_USERNAME || "admin1";
  const validPassword = process.env.ADMIN_PASSWORD || "admin1";
  if (username !== validUsername || password !== validPassword) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set("nukta_admin", "1", { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 8 });
  return response;
}
