"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  {
    title: "Guided video walkthrough",
    body: "A dedicated relationship manager walks the floor, the frontage and the views on a live call, at a time that suits your timezone.",
    icon: "🎥",
  },
  {
    title: "Title & tenancy due diligence",
    body: "Title verification, RERA status, existing-lease review and yield validation by our empanelled advisors, in writing.",
    icon: "⚖️",
  },
  {
    title: "Remote transaction",
    body: "Lease deeds or sale registration handled end-to-end via Power of Attorney. Sign from Dubai, London or New York.",
    icon: "🖋️",
  },
  {
    title: "Leasing & asset management",
    body: "We find and manage the tenant, collect rent and maintain the asset, so it earns for you even while you're away.",
    icon: "🏢",
  },
];

/**
 * "Invest from abroad": an animated step path whose connecting line draws
 * itself as the section scrolls into view.
 */
export default function RemoteBuyingTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* animated vertical line (desktop) */}
      <motion.div
        style={{ scaleY: lineScale }}
        className="absolute left-[27px] top-4 hidden h-[calc(100%-2rem)] w-px origin-top bg-gold-sheen md:block"
      />

      <ol className="space-y-8">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex gap-5"
          >
            <div className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-full glass-strong text-2xl">
              {s.icon}
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-sheen text-[10px] font-bold text-charcoal-950">
                {i + 1}
              </span>
            </div>
            <div className="pt-1">
              <h4 className="font-serif text-xl text-ivory">{s.title}</h4>
              <p className="mt-1.5 max-w-md text-sm text-ivory/60">{s.body}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
