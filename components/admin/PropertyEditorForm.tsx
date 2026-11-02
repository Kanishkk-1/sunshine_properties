"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ZONES, isKnownZone, slugifyZone, titleCaseSlug } from "@/lib/zones";
import type { PropertyListing, PropertyDeal, PropertySegment } from "@/lib/property-types";

const NEW_AREA = "__new_area__";

interface Props {
  property: PropertyListing;
  onSave: (p: PropertyListing) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  saving: boolean;
  isNew?: boolean;
  onCancel?: () => void;
}

export default function PropertyEditorForm({
  property,
  onSave,
  onDelete,
  saving,
  isNew = false,
  onCancel,
}: Props) {
  const [form, setForm] = useState<PropertyListing>(property);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // When a property's area isn't one of the curated hubs, treat it as a
  // custom area so the admin can keep editing / renaming it.
  const startedCustom = !!property.zoneId && !isKnownZone(property.zoneId);
  const [addingArea, setAddingArea] = useState(startedCustom);
  const [newAreaName, setNewAreaName] = useState(
    startedCustom ? titleCaseSlug(property.zoneId) : ""
  );

  const onZoneSelect = (value: string) => {
    if (value === NEW_AREA) {
      setAddingArea(true);
      set("zoneId", newAreaName ? slugifyZone(newAreaName) : "");
    } else {
      setAddingArea(false);
      set("zoneId", value);
    }
  };

  const onNewAreaChange = (value: string) => {
    setNewAreaName(value);
    set("zoneId", slugifyZone(value));
  };

  const set = <K extends keyof PropertyListing>(key: K, val: PropertyListing[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const toggleDeal = (deal: PropertyDeal) => {
    const deals = form.deals.includes(deal)
      ? form.deals.filter((d) => d !== deal)
      : [...form.deals, deal];
    set("deals", deals.length ? deals : [deal]);
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    setMsg("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("propertyId", form.id);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      set("imageUrl", json.url);
      setMsg("Photo uploaded ✓");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setMsg("");
    if (!form.name.trim()) {
      setMsg("Please enter a property name.");
      return;
    }
    if (addingArea && !newAreaName.trim()) {
      setMsg("Please type the new area name.");
      return;
    }
    await onSave(form);
    if (!isNew) setMsg("Saved ✓");
  };

  return (
    <div className="space-y-5 border-t border-gold-400/10 pt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Property name *">
          <input
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputCls}
            placeholder="e.g. The Platinum Towers"
          />
        </Field>
        <Field label="Area / hub *">
          <select
            value={addingArea ? NEW_AREA : form.zoneId}
            onChange={(e) => onZoneSelect(e.target.value)}
            className={inputCls}
          >
            {ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name}
              </option>
            ))}
            <option value={NEW_AREA}>+ Add a new area…</option>
          </select>
          {addingArea && (
            <div className="mt-2">
              <input
                value={newAreaName}
                onChange={(e) => onNewAreaChange(e.target.value)}
                className={inputCls}
                placeholder="e.g. Baner, Wakad, Hinjewadi Phase 1"
                autoFocus
              />
              <p className="mt-1 text-xs text-gold-300/80">
                New area — it will appear as its own hub on the website
                {newAreaName.trim() ? ` (“${newAreaName.trim()}”).` : "."}
              </p>
            </div>
          )}
        </Field>
        <Field label="Road / landmark (optional)">
          <input
            value={form.road ?? ""}
            onChange={(e) => set("road", e.target.value || undefined)}
            className={inputCls}
            placeholder="e.g. Dhole Patil Road"
          />
        </Field>
        <Field label="Type">
          <select
            value={form.segment}
            onChange={(e) => set("segment", e.target.value as PropertySegment)}
            className={inputCls}
          >
            <option value="commercial">Commercial</option>
            <option value="residential">Residential</option>
          </select>
        </Field>
      </div>

      <Field label="Available for">
        <div className="flex flex-wrap gap-2">
          {(["lease", "sale"] as PropertyDeal[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDeal(d)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                form.deals.includes(d)
                  ? "bg-gold-sheen text-charcoal-950"
                  : "border border-gold-400/25 text-ivory/60"
              }`}
            >
              {d === "lease" ? "Rent / Lease" : "Buy / Sale"}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Short description (optional)">
        <textarea
          value={form.description ?? ""}
          onChange={(e) => set("description", e.target.value)}
          rows={3}
          className={`${inputCls} resize-none rounded-2xl`}
          placeholder="A line or two about this property — shown on the website."
        />
      </Field>

      <Field label="Photo (optional)">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-gold-400/15 bg-charcoal-800 sm:w-48">
            {form.imageUrl ? (
              <Image
                src={form.imageUrl}
                alt="Preview"
                fill
                className="object-cover"
                sizes="192px"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-ivory/35">
                No photo yet
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadImage(f);
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="rounded-full border border-gold-400/30 px-5 py-2.5 text-sm font-bold text-ivory hover:bg-gold-400/10 disabled:opacity-50"
            >
              {uploading ? "Uploading…" : "Upload photo"}
            </button>
            {form.imageUrl && (
              <button
                type="button"
                onClick={() => set("imageUrl", "")}
                className="text-sm text-red-400/80 hover:text-red-400"
              >
                Remove photo
              </button>
            )}
            <p className="text-xs text-ivory/40">JPG or PNG, max 5 MB</p>
          </div>
        </div>
      </Field>

      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={form.visible}
          onChange={(e) => set("visible", e.target.checked)}
          className="h-4 w-4 rounded border-gold-400/30"
        />
        <span className="text-sm text-ivory/70">
          Show on website (uncheck to hide)
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="rounded-full bg-gold-sheen px-6 py-2.5 text-sm font-bold text-charcoal-950 disabled:opacity-60"
        >
          {saving
            ? "Saving…"
            : isNew
              ? "Add property to website"
              : "Save changes"}
        </button>
        {isNew && onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-ivory/20 px-5 py-2.5 text-sm text-ivory/70 hover:text-ivory"
          >
            Cancel
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onDelete(form.id)}
            className="rounded-full border border-red-400/30 px-5 py-2.5 text-sm text-red-400 hover:bg-red-400/10"
          >
            Delete property
          </button>
        )}
        {msg && (
          <span className="text-sm text-gold-300">{msg}</span>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-gold-400/20 bg-charcoal-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-400/50";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ivory/45">
        {label}
      </span>
      {children}
    </label>
  );
}
