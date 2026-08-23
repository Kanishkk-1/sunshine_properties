import fs from "fs";
import path from "path";
import { BUILDINGS } from "./buildings";
import { isSupabaseConfigured } from "./supabase";
import {
  readAllFromSupabase,
  readPublicFromSupabase,
  upsertToSupabase,
  deleteFromSupabase,
  seedFromBuildings,
} from "./property-store-supabase";
import type { PropertyListing } from "./property-types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_PATH = path.join(DATA_DIR, "properties.json");

function now() {
  return new Date().toISOString();
}

// ——— File fallback (local dev without Supabase) ———

function ensureFileStore(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(seedFromBuildings(), null, 2));
    return;
  }
  const existing = JSON.parse(
    fs.readFileSync(DATA_PATH, "utf-8")
  ) as PropertyListing[];
  const ids = new Set(existing.map((p) => p.id));
  const missing = BUILDINGS.filter((b) => !ids.has(b.id)).map((b) => ({
    id: b.id,
    name: b.name,
    zoneId: b.zoneId,
    road: b.road,
    segment: b.segment,
    deals: [...b.deals],
    description: "",
    visible: true,
    createdAt: now(),
    updatedAt: now(),
  }));
  if (missing.length > 0) {
    fs.writeFileSync(
      DATA_PATH,
      JSON.stringify([...existing, ...missing], null, 2)
    );
  }
}

function readAllFromFile(): PropertyListing[] {
  ensureFileStore();
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8")) as PropertyListing[];
}

function writeAllToFile(listings: PropertyListing[]): void {
  ensureFileStore();
  fs.writeFileSync(DATA_PATH, JSON.stringify(listings, null, 2));
}

function upsertToFile(
  input: Partial<PropertyListing> & { id: string }
): PropertyListing[] {
  const all = readAllFromFile();
  const idx = all.findIndex((p) => p.id === input.id);
  const t = now();

  if (idx >= 0) {
    all[idx] = {
      ...all[idx],
      ...input,
      id: all[idx].id,
      createdAt: all[idx].createdAt,
      updatedAt: t,
    };
  } else {
    all.push({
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
    });
  }

  writeAllToFile(all);
  return all;
}

function deleteFromFile(id: string): PropertyListing[] {
  const all = readAllFromFile().filter((p) => p.id !== id);
  writeAllToFile(all);
  return all;
}

// ——— Public API (Supabase when configured, else local file) ———

export function storageMode(): "supabase" | "file" {
  return isSupabaseConfigured() ? "supabase" : "file";
}

export async function readAllListings(): Promise<PropertyListing[]> {
  if (isSupabaseConfigured()) return readAllFromSupabase();
  return readAllFromFile();
}

export async function readPublicListings(): Promise<PropertyListing[]> {
  if (isSupabaseConfigured()) return readPublicFromSupabase();
  return readAllFromFile().filter((p) => p.visible);
}

export async function upsertListing(
  input: Partial<PropertyListing> & { id: string }
): Promise<PropertyListing[]> {
  if (isSupabaseConfigured()) return upsertToSupabase(input);
  return upsertToFile(input);
}

export async function deleteListing(id: string): Promise<PropertyListing[]> {
  if (isSupabaseConfigured()) return deleteFromSupabase(id);
  return deleteFromFile(id);
}

export function slugifyId(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
    "-" +
    Date.now().toString(36)
  );
}
