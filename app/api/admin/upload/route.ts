import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseConfigured } from "@/lib/supabase";
import { uploadImageToSupabase } from "@/lib/property-store-supabase";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "properties");
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const propertyId = String(form.get("propertyId") ?? "img");

  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "No image file provided." },
      { status: 400 }
    );
  }

  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json(
      { ok: false, error: "Use JPG, PNG, or WebP images only." },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image must be under 5 MB." },
      { status: 400 }
    );
  }

  try {
    if (isSupabaseConfigured()) {
      const url = await uploadImageToSupabase(file, propertyId);
      return NextResponse.json({ ok: true, url, storage: "supabase" });
    }

    const ext =
      file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
          ? "webp"
          : file.type === "image/gif"
            ? "gif"
            : "jpg";

    const safeId = propertyId.replace(/[^a-z0-9-]/gi, "").slice(0, 40);
    const filename = `${safeId}-${Date.now()}.${ext}`;

    await mkdir(UPLOAD_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOAD_DIR, filename), buffer);

    return NextResponse.json({
      ok: true,
      url: `/uploads/properties/${filename}`,
      storage: "file",
    });
  } catch (err) {
    console.error("[admin/upload]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Upload failed. Check Supabase storage bucket.",
      },
      { status: 500 }
    );
  }
}
