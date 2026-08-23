"use client";

import { useState } from "react";
import Link from "next/link";

interface Props {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Login failed.");
        return;
      }
      onSuccess();
    } catch {
      setError("Could not connect. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-gold-400/15 bg-charcoal-900 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-sheen font-serif text-xl font-bold text-charcoal-950">
            S
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold text-ivory">
            Admin login
          </h1>
          <p className="mt-2 text-sm text-ivory/50">
            Manage properties for Sunshine Properties
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ivory/45">
              Username
            </span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              className="w-full rounded-xl border border-gold-400/20 bg-charcoal-800 px-4 py-3 text-ivory outline-none focus:border-gold-400/50"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ivory/45">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-gold-400/20 bg-charcoal-800 px-4 py-3 text-ivory outline-none focus:border-gold-400/50"
            />
          </label>
          {error && (
            <p className="text-center text-sm text-red-400">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gold-sheen py-3.5 text-sm font-bold text-charcoal-950 disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-ivory/45 hover:text-ivory"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}
