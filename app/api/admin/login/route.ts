import { NextResponse } from "next/server";
import { setAdminSession, verifyCredentials } from "@/lib/admin-auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const username = String(body.username ?? "").trim();
  const password = String(body.password ?? "");

  if (!verifyCredentials(username, password)) {
    return NextResponse.json(
      { ok: false, error: "Invalid username or password." },
      { status: 401 }
    );
  }

  await setAdminSession();
  return NextResponse.json({ ok: true });
}
