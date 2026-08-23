import { BUILDINGS } from "./buildings";
import {
  getSupabaseAdmin,
  PROPERTIES_TABLE,
  STORAGE_BUCKET,
} from "./supabase";
import type { PropertyListing, PropertyDeal, PropertySegment } from "./property-types";

interface PropertyRow {
  id: string;
  name: string;
  zone_id: string;
  road: string | null;
  segment: string;
  deals: string[];
  description: string | null;
  image_url: string | null;
  visible: boolean;
  created_at: string;
  updated_at: string;
}

function now() {
  return new Date().toISOString();
}

function rowToListing(row: PropertyRow): PropertyListing {
  return {
    id: row.id,
    name: row.name,
    zoneId: row.zone_id,
    road: row.road ?? undefined,
    segment: row.segment as PropertySegment,
    deals: row.deals as PropertyDeal[],
    description: row.description ?? "",
    imageUrl: row.image_url ?? undefined,
    visible: row.visible,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function listingToRow(p: PropertyListing): PropertyRow {
  return {
    id: p.id,
    name: p.name,
    zone_id: p.zoneId,
    road: p.road ?? null,
    segment: p.segment,
    deals: p.deals,
    description: p.description ?? "",
    image_url: p.imageUrl || null,
    visible: p.visible,
    created_at: p.createdAt,
    updated_at: p.updatedAt,
  };
}

export function seedFromBuildings(): PropertyListing[] {
  const t = now();
  return BUILDINGS.map((b) => ({
    id: b.id,
    name: b.name,
    zoneId: b.zoneId,
    road: b.road,
    segment: b.segment,
    deals: [...b.deals],
    description: "",
    visible: true,
    createdAt: t,
    updatedAt: t,
  }));
}

async function ensureSeeded(): Promise<void> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from(PROPERTIES_TABLE).select("id");

  if (error) throw error;

  const ids = new Set((data ?? []).map((r: { id: string }) => r.id));
  const missing = BUILDINGS.filter((b) => !ids.has(b.id)).map((b) => {
    const t = now();
    return listingToRow({
      id: b.id,
      name: b.name,
      zoneId: b.zoneId,
      road: b.road,
      segment: b.segment,
      deals: [...b.deals],
      description: "",
      visible: true,
      createdAt: t,
      updatedAt: t,
    });
  });

  if (missing.length > 0) {
    const { error: insertError } = await supabase
      .from(PROPERTIES_TABLE)
      .insert(missing);
    if (insertError) throw insertError;
  }
}

export async function readAllFromSupabase(): Promise<PropertyListing[]> {
  await ensureSeeded();
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from(PROPERTIES_TABLE)
    .select("*")
    .order("name", { ascending: true });

  if (error) throw error;
  return (data as PropertyRow[]).map(rowToListing);
}

export async function readPublicFromSupabase(): Promise<PropertyListing[]> {
  const all = await readAllFromSupabase();
  return all.filter((p) => p.visible);
}

export async function upsertToSupabase(
  input: Partial<PropertyListing> & { id: string }
): Promise<PropertyListing[]> {
  await ensureSeeded();
  const supabase = getSupabaseAdmin();
  const all = await readAllFromSupabase();
  const existing = all.find((p) => p.id === input.id);
  const t = now();

  const listing: PropertyListing = existing
    ? {
        ...existing,
        ...input,
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: t,
      }
    : {
        id: input.id,
        name: input.name ?? "New property",
        zoneId: input.zoneId ?? "kalyani-nagar",
        road: input.road,
        segment: input.segment ?? "commercial",
        deals: input.deals ?? ["lease", "sale"],
        description: input.description ?? "",
        imageUrl: input.imageUrl,
        visible: input.visible ?? true,
        createdAt: t,
        updatedAt: t,
      };

  const { error } = await supabase
    .from(PROPERTIES_TABLE)
    .upsert(listingToRow(listing), { onConflict: "id" });

  if (error) throw error;
  return readAllFromSupabase();
}

export async function deleteFromSupabase(id: string): Promise<PropertyListing[]> {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from(PROPERTIES_TABLE).delete().eq("id", id);
  if (error) throw error;
  return readAllFromSupabase();
}

export async function uploadImageToSupabase(
  file: File,
  propertyId: string
): Promise<string> {
  const supabase = getSupabaseAdmin();
  const ext =
    file.type === "image/png"
      ? "png"
      : file.type === "image/webp"
        ? "webp"
        : file.type === "image/gif"
          ? "gif"
          : "jpg";

  const safeId = propertyId.replace(/[^a-z0-9-]/gi, "").slice(0, 40);
  const path = `${safeId}/${Date.now()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (error) throw error;

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
