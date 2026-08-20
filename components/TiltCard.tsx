"use client";

import { useRef, useState, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  max?: number;
  glare?: boolean;
}

/**
 * 3D tilt-on-hover card with an optional moving glare highlight and
 * soft depth shadow. Disabled under prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className = "",
  max = 10,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * max * 2, ry: (px - 0.5) * max * 2 });
    setGlarePos({ x: px * 100, y: py * 100 });
  };

  const reset = () => {
    setTilt({ rx: 0, ry: 0 });
    setHovered(false);
  };

  return (
    <div className="tilt-parent" style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={reset}
        className={`relative ${className}`}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          boxShadow: hovered
            ? "0 40px 80px -30px rgba(0,0,0,0.75), 0 0 0 1px rgba(212,175,55,0.18)"
            : "0 20px 45px -30px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.08)",
        }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      >
        {children}
        {glare && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(600px circle at ${glarePos.x}% ${glarePos.y}%, rgba(244,239,230,0.12), transparent 45%)`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
