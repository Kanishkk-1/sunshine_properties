"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AdminLogin from "./admin/AdminLogin";
import PropertyEditorForm from "./admin/PropertyEditorForm";
import { orderedZonesFor, zoneLabel } from "@/lib/zones";
import type { PropertyListing } from "@/lib/property-types";

const EMPTY_NEW: Omit<PropertyListing, "id" | "createdAt" | "updatedAt"> = {
  name: "",
  zoneId: "kalyani-nagar",
  road: "",
  segment: "commercial",
  deals: ["lease", "sale"],
  description: "",
  visible: true,
};

export default function AdminClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [storage, setStorage] = useState<"supabase" | "file" | null>(null);
  const [newDraft, setNewDraft] = useState<PropertyListing | null>(null);

  const showToast = (t: string) => {
    setToast(t);
    setTimeout(() => setToast(""), 2500);
  };

  const loadSession = useCallback(async () => {
    const res = await fetch("/api/admin/session");
    const json = await res.json();
    setAuthed(json.authenticated === true);
  }, []);

  const loadProperties = useCallback(async () => {
    const [propsRes, statusRes] = await Promise.all([
      fetch("/api/admin/properties"),
      fetch("/api/admin/status"),
    ]);
    if (propsRes.ok) {
      const json = await propsRes.json();
      setProperties(json.properties ?? []);
    }
    if (statusRes.ok) {
      const status = await statusRes.json();
      setStorage(status.storage ?? "file");
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  useEffect(() => {
    if (authed) loadProperties();
  }, [authed, loadProperties]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties.filter((p) => {
      if (zoneFilter && p.zoneId !== zoneFilter) return false;
      if (!q) return true;
      const zone = zoneLabel(p.zoneId);
      return (
        p.name.toLowerCase().includes(q) ||
        zone.toLowerCase().includes(q) ||
        (p.road?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [properties, search, zoneFilter]);

  const hubs = useMemo(
    () => orderedZonesFor(properties.map((p) => p.zoneId)),
    [properties]
  );

  const saveProperty = async (p: PropertyListing) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/properties", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setProperties(json.properties);
      setExpanded(p.id);
      showToast("Property saved");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const createProperty = () => {
    const t = new Date().toISOString();
    setNewDraft({
      id: `draft-${Date.now().toString(36)}`,
      ...EMPTY_NEW,
      createdAt: t,
      updatedAt: t,
    });
    setExpanded(null);
    requestAnimationFrame(() => {
      document
        .getElementById("add-property-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const cancelNewProperty = () => {
    setNewDraft(null);
  };

  const saveNewProperty = async (p: PropertyListing) => {
    setSaving(true);
    try {
      const { id: _draftId, createdAt: _c, updatedAt: _u, ...payload } = p;
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setProperties(json.properties);
      setNewDraft(null);
      setExpanded(json.property?.id ?? null);
      showToast("Property added to website");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not add property");
    } finally {
      setSaving(false);
    }
  };

  const deleteProperty = async (id: string) => {
    if (!confirm("Delete this property? This cannot be undone.")) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/properties?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setProperties(json.properties);
      setExpanded(null);
      showToast("Property deleted");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
  };

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal-950 text-ivory/50">
        Loading…
      </div>
    );
  }

  if (!authed) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAuthed(true);
          loadProperties();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-charcoal-950">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-gold-400/10 bg-charcoal-950/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-sheen font-serif text-sm font-bold text-charcoal-950">
              S
            </span>
            <div>
              <h1 className="font-serif text-xl font-bold text-ivory">
                Property admin
              </h1>
              <p className="text-xs text-ivory/45">
                {properties.length} listings ·{" "}
                {storage === "supabase" ? (
                  <span className="text-green-400">Database: Supabase ✓</span>
                ) : storage === "file" ? (
                  <span className="text-amber-400">Database: Local file (add Supabase for hosting)</span>
                ) : (
                  "Loading…"
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/properties"
              target="_blank"
              className="rounded-full border border-gold-400/25 px-4 py-2 text-sm font-semibold text-ivory/70 hover:text-ivory"
            >
              View site ↗
            </Link>
            <button
              onClick={logout}
              className="rounded-full border border-ivory/15 px-4 py-2 text-sm text-ivory/50 hover:text-ivory"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Help banner */}
        <div className="mb-8 rounded-2xl border border-gold-400/15 bg-gold-400/5 p-5 text-sm leading-relaxed text-ivory/70">
          <strong className="text-ivory">How to use:</strong> Click a property
          to edit. Upload photos — they are stored in{" "}
          {storage === "supabase" ? "Supabase" : "your computer (local only)"}.
          See <code className="text-gold-300">SUPABASE_SETUP.md</code> to connect
          a cloud database for hosting.
        </div>

        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search properties…"
            className="w-full rounded-xl border border-gold-400/20 bg-charcoal-900 px-4 py-3 text-ivory outline-none focus:border-gold-400/50 sm:max-w-sm"
          />
          <button
            onClick={createProperty}
            disabled={saving || !!newDraft}
            className="shrink-0 rounded-full bg-gold-sheen px-6 py-3 text-sm font-bold text-charcoal-950 disabled:opacity-60"
          >
            + Add new property
          </button>
        </div>

        {/* New property form — always at top when adding */}
        {newDraft && (
          <div
            id="add-property-panel"
            className="mb-8 overflow-hidden rounded-2xl border-2 border-gold-400/50 bg-charcoal-900 shadow-lg shadow-gold-500/10"
          >
            <div className="flex items-center justify-between gap-4 border-b border-gold-400/20 bg-gold-400/10 px-5 py-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-ivory">
                  Add new property
                </h2>
                <p className="mt-0.5 text-sm text-ivory/55">
                  Fill in the details below, then click{" "}
                  <strong className="text-gold-200">Add property to website</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={cancelNewProperty}
                className="shrink-0 rounded-full border border-ivory/20 px-4 py-2 text-sm text-ivory/60 hover:text-ivory"
              >
                ✕ Close
              </button>
            </div>
            <div className="px-5 pb-5 pt-2">
              <PropertyEditorForm
                key={newDraft.id}
                property={newDraft}
                onSave={saveNewProperty}
                onDelete={async () => cancelNewProperty()}
                saving={saving}
                isNew
                onCancel={cancelNewProperty}
              />
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          <FilterChip
            active={!zoneFilter}
            onClick={() => setZoneFilter(null)}
            label="All areas"
          />
          {hubs.map((z) => (
            <FilterChip
              key={z.id}
              active={zoneFilter === z.id}
              onClick={() => setZoneFilter(z.id)}
              label={z.shortName ?? z.name}
            />
          ))}
        </div>

        {/* List */}
        <div className="space-y-3">
          {filtered.map((p) => {
            const open = expanded === p.id;
            return (
              <div
                key={p.id}
                className={`overflow-hidden rounded-2xl border bg-charcoal-900 transition-colors ${
                  open
                    ? "border-gold-400/35"
                    : "border-gold-400/10"
                } ${!p.visible ? "opacity-60" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setExpanded(open ? null : p.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif text-lg font-bold text-ivory">
                        {p.name || "Untitled property"}
                      </span>
                      {!p.visible && (
                        <span className="rounded-full bg-charcoal-700 px-2 py-0.5 text-[10px] font-bold uppercase text-ivory/50">
                          Hidden
                        </span>
                      )}
                      {p.imageUrl && (
                        <span className="rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                          Photo
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-ivory/45">
                      {zoneLabel(p.zoneId)}
                      {p.road ? ` · ${p.road}` : ""} · {p.segment}
                    </p>
                  </div>
                  <span className="shrink-0 text-gold-300/80">
                    {open ? "▲" : "▼"}
                  </span>
                </button>

                {open && (
                  <div className="border-t border-gold-400/10 px-5 pb-5">
                    <PropertyEditorForm
                      key={p.id}
                      property={p}
                      onSave={saveProperty}
                      onDelete={deleteProperty}
                      saving={saving}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-ivory/50">
            No properties match your search.
          </p>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-charcoal-800 px-6 py-3 text-sm font-semibold text-gold-200 shadow-xl ring-1 ring-gold-400/20">
          {toast}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
        active
          ? "bg-gold-sheen text-charcoal-950"
          : "border border-gold-400/20 text-ivory/55 hover:text-ivory"
      }`}
    >
      {label}
    </button>
  );
}
