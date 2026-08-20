"use client";

import { useRef, useState, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** How strongly the element is pulled toward the cursor (px at edge). */
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
  onClick?: () => void;
  cursor?: "link" | "view" | "drag";
  ariaLabel?: string;
}

/**
 * Magnetic wrapper: the child drifts toward the cursor while hovered and
 * springs back on leave. Honors prefers-reduced-motion.
 */
export default function Magnetic({
  children,
  className = "",
  strength = 22,
  as = "button",
  href,
  onClick,
  cursor = "link",
  ariaLabel,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const nx = (relX / (rect.width / 2)) * strength;
    const ny = (relY / (rect.height / 2)) * strength;
    setPos({ x: nx, y: ny });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const MotionTag = motion[as] as typeof motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="inline-flex"
      data-cursor={cursor}
      style={{ willChange: "transform" }}
    >
      <MotionTag
        // @ts-expect-error href is valid when rendered as an anchor
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={className}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 260, damping: 15, mass: 0.4 }}
      >
        <motion.span
          className="inline-flex"
          animate={{ x: pos.x * 0.35, y: pos.y * 0.35 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        >
          {children}
        </motion.span>
      </MotionTag>
    </motion.div>
  );
}
