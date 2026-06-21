import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const test = await cookies();
  const token = test.get("token");
  if (!token) return NextResponse.redirect(new URL(`/login`, req.url));
  return NextResponse.redirect(new URL(`/profile`, req.url));
}
