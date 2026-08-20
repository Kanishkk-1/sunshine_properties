"use client";

import { motion } from "framer-motion";
import { useShortlist } from "./ShortlistProvider";

interface Props {
  id: string;
  /** "icon" = round overlay button on cards, "full" = labelled button */
  variant?: "icon" | "full";
  className?: string;
}

/**
 * Save / shortlist toggle. Reads the global shortlist so the state is shared
 * across cards, the detail page and the compare view.
 */
export default function SaveButton({ id, variant = "icon", className = "" }: Props) {
  const { has, toggle } = useShortlist();
  const saved = has(id);

  const handle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(id);
  };

  if (variant === "full") {
    return (
      <button
        onClick={handle}
        data-cursor="link"
        aria-pressed={saved}
        className={`flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors ${
          saved
            ? "border-gold-400/60 bg-gold-400/15 text-gold-200"
            : "border-ivory/20 text-ivory hover:bg-ivory/5"
        } ${className}`}
      >
        <Heart filled={saved} />
        {saved ? "Saved to shortlist" : "Save to shortlist"}
      </button>
    );
  }

  return (
    <button
      onClick={handle}
      data-cursor="link"
      aria-pressed={saved}
      aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
      className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
        saved
          ? "bg-gold-sheen text-charcoal-950"
          : "bg-charcoal-950/60 text-ivory hover:bg-charcoal-950/80"
      } ${className}`}
    >
      <motion.span
        key={saved ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
      >
        <Heart filled={saved} />
      </motion.span>
    </button>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}
