"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useShortlist } from "./ShortlistProvider";

/**
 * A floating bar that appears when spaces are shortlisted, with a quick route
 * to the side-by-side compare view. Sits above the concierge chat.
 */
export default function ShortlistBar() {
  const { count, clear } = useShortlist();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2"
        >
          <div className="flex items-center gap-4 rounded-full glass-strong px-4 py-2.5 shadow-2xl">
            <span className="flex items-center gap-2 pl-2 text-sm text-ivory">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-sheen text-xs font-bold text-charcoal-950">
                {count}
              </span>
              shortlisted
            </span>
            <Link
              href="/compare"
              data-cursor="link"
              className="rounded-full bg-gold-sheen px-5 py-2 text-sm font-semibold text-charcoal-950"
            >
              Compare
            </Link>
            <button
              onClick={clear}
              data-cursor="link"
              aria-label="Clear shortlist"
              className="pr-1 text-ivory/50 transition-colors hover:text-ivory"
            >
              Clear
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
