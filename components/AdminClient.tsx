"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROPERTIES, type Property } from "@/lib/properties";

const STORAGE_KEY = "sp-admin-draft";

type Draft = Record<string, Partial<Property> & { hidden?: boolean }>;

/**
 * Lightweight, no-backend Admin CMS (demo).
 *
 * It lets the client edit headline fields, toggle availability / visibility and
 * export the result as JSON, all persisted to localStorage so nothing is lost
 * on refresh. To make edits permanent for every visitor, wire the "Export JSON"
 * output into a database or CMS (e.g. save to Postgres / Sanity / a JSON file
 * in the repo) and read from it in lib/properties.ts.
 */
export default function AdminClient() {
  const [draft, setDraft] = useState<Draft>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDraft(JSON.parse(raw));
    } catch {
      /* noop */
    }
  }, []);

  const persist = (next: Draft) => {
    setDraft(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const update = (id: string, patch: Partial<Property> & { hidden?: boolean }) => {
    persist({ ...draft, [id]: { ...draft[id], ...patch } });
  };

  const merged = (p: Property) => ({ ...p, ...draft[p.id] });

  const exportJson = () => {
    const full = PROPERTIES.map((p) => merged(p));
    const blob = new Blob([JSON.stringify(full, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sunshine-properties.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    if (confirm("Discard all local edits and revert to defaults?")) {
      localStorage.removeItem(STORAGE_KEY);
      setDraft({});
    }
  };

  return (
    <main className="min-h-screen bg-charcoal-950 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-sheen font-serif text-sm font-bold text-charcoal-950">
                S
              </span>
              <h1 className="font-serif text-2xl text-ivory">Admin · Listings</h1>
            </div>
            <p className="mt-1 text-sm text-ivory/50">
              Edit headline fields and availability. Changes save locally; export
              JSON to publish.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saved && <span className="text-sm text-green-400">Saved ✓</span>}
            <button
              onClick={exportJson}
              className="rounded-full bg-gold-sheen px-5 py-2.5 text-sm font-semibold text-charcoal-950"
            >
              Export JSON
            </button>
            <button
              onClick={resetAll}
              className="rounded-full border border-ivory/20 px-5 py-2.5 text-sm text-ivory/70 hover:bg-ivory/5"
            >
              Reset
            </button>
            <Link href="/" className="text-sm text-ivory/50 hover:text-ivory">
              ← Site
            </Link>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-6 rounded-2xl border border-gold-400/20 bg-gold-400/5 p-4 text-sm text-ivory/70">
          Demo CMS: edits persist in your browser only. To publish for all
          visitors, connect the exported JSON to a database or headless CMS.
        </div>

        {/* Listings */}
        <div className="mt-8 space-y-4">
          {PROPERTIES.map((base) => {
            const p = merged(base);
            return (
              <div
                key={p.id}
                className={`rounded-2xl border border-gold-400/10 bg-charcoal-900 p-5 ${
                  draft[p.id]?.hidden ? "opacity-50" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-serif text-lg text-ivory">{p.title}</div>
                    <div className="text-xs text-ivory/45">
                      {p.zoneName} · {p.type} · Grade {p.grade}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        update(p.id, {
                          deal: p.deal === "lease" ? "sale" : "lease",
                        })
                      }
                      className="rounded-full border border-gold-400/20 px-3 py-1.5 text-xs text-ivory/70 hover:bg-gold-400/10"
                    >
                      {p.deal === "lease" ? "For Lease" : "For Sale"}
                    </button>
                    <button
                      onClick={() => update(p.id, { hidden: !draft[p.id]?.hidden })}
                      className="rounded-full border border-gold-400/20 px-3 py-1.5 text-xs text-ivory/70 hover:bg-gold-400/10"
                    >
                      {draft[p.id]?.hidden ? "Hidden" : "Visible"}
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <Field
                    label="Rent / month (₹)"
                    value={p.rentPerMonthInr}
                    onChange={(v) => update(p.id, { rentPerMonthInr: Number(v) })}
                    type="number"
                  />
                  <Field
                    label="Asset value (₹)"
                    value={p.priceInr}
                    onChange={(v) => update(p.id, { priceInr: Number(v) })}
                    type="number"
                  />
                  <Field
                    label="Yield (%)"
                    value={p.rentalYieldPct}
                    onChange={(v) => update(p.id, { rentalYieldPct: Number(v) })}
                    type="number"
                  />
                  <Field
                    label="Availability"
                    value={p.availability}
                    onChange={(v) => update(p.id, { availability: v })}
                  />
                  <Field
                    label="Tagline"
                    value={p.tagline}
                    onChange={(v) => update(p.id, { tagline: v })}
                    className="sm:col-span-2"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  className = "",
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-[11px] uppercase tracking-wide text-ivory/40">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gold-400/15 bg-charcoal-800 px-3 py-2 text-sm text-ivory outline-none focus:border-gold-400/50"
      />
    </label>
  );
}
