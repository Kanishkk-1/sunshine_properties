"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCurrency } from "./CurrencyProvider";

interface Props {
  propertyId?: string;
  source?: string;
  compact?: boolean;
  cta?: string;
}

type Status = "idle" | "sending" | "done" | "error";

/**
 * Enquiry form that posts to /api/enquiry (which forwards to the client's CRM
 * when configured). Optimistic, accessible, and reused across the site.
 */
export default function EnquiryForm({
  propertyId,
  source = "website",
  compact = false,
  cta = "Request a callback",
}: Props) {
  const { currency } = useCurrency();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, propertyId, currency, source }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-green-400/30 bg-green-400/10 p-5 text-center"
          >
            <div className="text-2xl">✓</div>
            <p className="mt-1 font-serif text-lg text-ivory">Thank you</p>
            <p className="text-sm text-ivory/60">
              Our team will reach out at a time that suits your timezone.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={submit}
            className="space-y-3"
          >
            <div className={compact ? "space-y-3" : "grid gap-3 sm:grid-cols-2"}>
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Phone (with country code)"
                className="w-full rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
              />
            </div>
            <input
              name="email"
              type="email"
              placeholder="Email"
              className="w-full rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
            />
            {!compact && (
              <textarea
                name="message"
                rows={3}
                placeholder="What are you looking for? (optional)"
                className="w-full rounded-2xl border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
              />
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">{error}</p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor="link"
              className="w-full rounded-full bg-gold-sheen px-6 py-3 text-sm font-semibold text-charcoal-950 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : cta}
            </button>
            <p className="text-center text-[11px] text-ivory/35">
              We reply within one business hour, at your local morning.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
