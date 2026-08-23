import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { storageMode } from "@/lib/property-store";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    storage: storageMode(),
    supabaseConfigured: isSupabaseConfigured(),
  });
}
