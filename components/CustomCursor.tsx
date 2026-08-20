"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";

/**
 * A bespoke cursor that trails with a soft spring and morphs when it enters
 * elements marked with `data-cursor`. Values:
 *   data-cursor="view"   -> large ring + "View" label (property images)
 *   data-cursor="link"   -> small solid dot grows
 *   data-cursor="drag"   -> "Drag" gallery hint
 * Falls back to the native cursor on touch devices and reduced-motion.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "view" | "link" | "drag">(
    "default"
  );
  const [label, setLabel] = useState("View");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    // Only enable on fine-pointer, motion-friendly devices.
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-none-desktop");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const target = (e.target as HTMLElement)?.closest?.(
        "[data-cursor]"
      ) as HTMLElement | null;

      if (target) {
        const kind = target.getAttribute("data-cursor") as
          | "view"
          | "link"
          | "drag";
        setVariant(kind ?? "default");
        setLabel(target.getAttribute("data-cursor-label") ?? "View");
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const size =
    variant === "view" ? 88 : variant === "drag" ? 76 : variant === "link" ? 44 : 20;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor:
            variant === "default" ? "#f4efe6" : "rgba(244,239,230,0.12)",
          border:
            variant === "default"
              ? "0px solid transparent"
              : "1.5px solid #f4efe6",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
      >
        <AnimatePresence>
          {(variant === "view" || variant === "drag") && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-[11px] font-semibold uppercase tracking-widest text-ivory"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
