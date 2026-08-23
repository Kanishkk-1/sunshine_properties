import { NextResponse } from "next/server";
import { readPublicListings } from "@/lib/property-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const properties = await readPublicListings();
    return NextResponse.json({ ok: true, properties });
  } catch (err) {
    console.error("[properties GET]", err);
    return NextResponse.json(
      { ok: false, error: "Could not load properties." },
      { status: 500 }
    );
  }
}
