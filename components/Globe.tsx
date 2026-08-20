"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * A slow-rotating wireframe globe with pulsing pins for the cities where
 * Sunshine's NRI families live. Pure SVG + CSS transforms (cheap, GPU-friendly).
 */
export default function Globe() {
  const reduce = useReducedMotion();

  // Client "pins" placed on the flat projection ring for a subtle orbit feel.
  const pins = [
    { label: "Dubai", angle: 20 },
    { label: "London", angle: 95 },
    { label: "New York", angle: 160 },
    { label: "Singapore", angle: 235 },
    { label: "Sydney", angle: 300 },
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      {/* glow */}
      <div className="absolute inset-0 rounded-full bg-radial-glow blur-2xl" />

      <motion.svg
        viewBox="0 0 200 200"
        className="relative h-full w-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <radialGradient id="sphere" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#24242b" />
            <stop offset="100%" stopColor="#0a0a0c" />
          </radialGradient>
        </defs>

        <circle cx="100" cy="100" r="80" fill="url(#sphere)" stroke="rgba(212,175,55,0.25)" strokeWidth="0.75" />

        {/* longitude ellipses */}
        {[20, 40, 60, 80].map((rx) => (
          <ellipse
            key={rx}
            cx="100"
            cy="100"
            rx={rx}
            ry="80"
            fill="none"
            stroke="rgba(212,175,55,0.14)"
            strokeWidth="0.5"
          />
        ))}
        {/* latitude lines */}
        {[-50, -25, 0, 25, 50].map((off) => (
          <line
            key={off}
            x1="20"
            y1={100 + off}
            x2="180"
            y2={100 + off}
            stroke="rgba(212,175,55,0.1)"
            strokeWidth="0.5"
          />
        ))}
      </motion.svg>

      {/* Counter-rotating pins so labels stay upright-ish */}
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        {pins.map((p, i) => {
          const rad = (p.angle * Math.PI) / 180;
          const r = 40; // percent radius
          const x = 50 + Math.cos(rad) * r;
          const y = 50 + Math.sin(rad) * r * 0.9;
          return (
            <div
              key={p.label}
              className="absolute"
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}
            >
              <span className="relative flex h-2.5 w-2.5">
                {!reduce && (
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-gold-300 opacity-60"
                    style={{ animation: `ping 2.4s ${i * 0.4}s cubic-bezier(0,0,0.2,1) infinite` }}
                  />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-sheen" />
              </span>
            </div>
          );
        })}
      </motion.div>

      <style jsx>{`
        @keyframes ping {
          75%,
          100% {
            transform: scale(2.6);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
