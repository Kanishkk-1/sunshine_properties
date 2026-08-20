"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  contactFormWhatsAppMessage,
  whatsappHref,
} from "@/lib/contact";

interface Props {
  interestDefault?: string;
  cta?: string;
  compact?: boolean;
}

/**
 * Contact form that opens WhatsApp with the client's details pre-filled.
 */
export default function WhatsAppContactForm({
  interestDefault = "",
  cta = "Continue on WhatsApp",
  compact = false,
}: Props) {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const email = String(data.email || "").trim();
    const interest = String(data.interest || "").trim();
    const message = String(data.message || "").trim();

    if (!name || (!phone && !email)) return;

    const href = whatsappHref(
      contactFormWhatsAppMessage({ name, phone, email, interest, message })
    );
    setSent(true);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-green-400/30 bg-green-400/10 p-6 text-center"
          >
            <p className="font-serif text-xl font-bold text-ivory">
              Opening WhatsApp…
            </p>
            <p className="mt-2 text-sm text-ivory/60">
              If it didn&apos;t open, check your pop-up blocker — or tap the
              green WhatsApp button below.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-4 text-sm font-semibold text-gold-300 underline-offset-2 hover:underline"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={submit}
            className="space-y-3"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name *"
                className="w-full rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Phone / WhatsApp"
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
              <>
                <input
                  name="interest"
                  defaultValue={interestDefault}
                  placeholder="Building or area of interest"
                  className="w-full rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
                />
                <textarea
                  name="message"
                  rows={4}
                  placeholder="What do you need — lease, buy, size, budget? (optional)"
                  className="w-full rounded-2xl border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
                />
              </>
            )}
            {compact && (
              <input type="hidden" name="interest" value={interestDefault} />
            )}
            <p className="text-xs text-ivory/40">
              Provide a name and phone or email. We&apos;ll open WhatsApp with
              your details so Sanjay can reply with clear insights.
            </p>
            <button
              type="submit"
              data-cursor="link"
              className="w-full rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white"
            >
              {cta}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
