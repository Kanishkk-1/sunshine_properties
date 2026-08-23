"use client";

import { useEffect, useState, useCallback } from "react";
import type { PropertyListing } from "@/lib/property-types";

export function usePropertyListings() {
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/properties");
      const json = await res.json();
      if (!json.ok) throw new Error("Failed to load properties");
      setProperties(json.properties);
      setError(null);
    } catch {
      setError("Could not load properties.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { properties, loading, error, refresh };
}
