import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ balance: 1250, conversionRate: "1 Nukta Coin = 1 PKR" });
}
