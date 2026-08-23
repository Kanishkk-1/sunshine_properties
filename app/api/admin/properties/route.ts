import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  readAllListings,
  upsertListing,
  deleteListing,
  slugifyId,
} from "@/lib/property-store";
import type { PropertyListing } from "@/lib/property-types";

async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const properties = await readAllListings();
    return NextResponse.json({ ok: true, properties });
  } catch (err) {
    console.error("[admin/properties GET]", err);
    return NextResponse.json(
      { ok: false, error: "Could not load properties from database." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await req.json();
    const id = body.id || slugifyId(body.name || "property");
    const listings = await upsertListing({ ...body, id });
    const saved = listings.find((p) => p.id === id);
    return NextResponse.json({ ok: true, property: saved, properties: listings });
  } catch (err) {
    console.error("[admin/properties POST]", err);
    return NextResponse.json(
      { ok: false, error: "Could not create property." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json(
        { ok: false, error: "Property id is required." },
        { status: 400 }
      );
    }
    const listings = await upsertListing(body as PropertyListing);
    const saved = listings.find((p) => p.id === body.id);
    return NextResponse.json({ ok: true, property: saved, properties: listings });
  } catch (err) {
    console.error("[admin/properties PUT]", err);
    return NextResponse.json(
      { ok: false, error: "Could not save property." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "id query param required." },
        { status: 400 }
      );
    }
    const listings = await deleteListing(id);
    return NextResponse.json({ ok: true, properties: listings });
  } catch (err) {
    console.error("[admin/properties DELETE]", err);
    return NextResponse.json(
      { ok: false, error: "Could not delete property." },
      { status: 500 }
    );
  }
}
