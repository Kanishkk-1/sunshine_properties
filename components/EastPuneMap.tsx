"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ZONES, getZoneCount, getZonePeekName, type Zone } from "@/lib/zones";

interface Props {
  onZoneSelect?: (zoneId: string) => void;
}

/**
 * Interactive map of Sunshine's working commercial corridors.
 */
export default function EastPuneMap({ onZoneSelect }: Props) {
  const [hovered, setHovered] = useState<Zone | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const count = hovered ? getZoneCount(hovered.id) : 0;
  const peekName = hovered ? getZonePeekName(hovered.id) : undefined;

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      className="relative mx-auto w-full max-w-5xl"
    >
      <svg
        viewBox="0 0 1000 640"
        className="h-auto w-full select-none overflow-visible"
        role="img"
        aria-label="Interactive map of East Pune commercial hubs"
      >
        <defs>
          <linearGradient id="zoneIdle" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a1a1f" />
            <stop offset="100%" stopColor="#24242b" />
          </linearGradient>
          <linearGradient id="zoneActive" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e3c25f" />
            <stop offset="55%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#a67c22" />
          </linearGradient>
          <filter id="zoneGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M80,280 C 220,200 400,160 580,200 S 820,320 940,280"
          fill="none"
          stroke="rgba(212,175,55,0.18)"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />

        {ZONES.map((zone) => {
          const isActive = hovered?.id === zone.id;
          return (
            <g
              key={zone.id}
              onMouseEnter={() => setHovered(zone)}
              onMouseLeave={() => setHovered((h) => (h?.id === zone.id ? null : h))}
              onClick={() => onZoneSelect?.(zone.id)}
              data-cursor="view"
              data-cursor-label="Explore"
              className="cursor-pointer"
            >
              <motion.polygon
                points={zone.points}
                fill={isActive ? "url(#zoneActive)" : "url(#zoneIdle)"}
                stroke={isActive ? "#f5e9c6" : "rgba(212,175,55,0.25)"}
                strokeWidth={isActive ? 2.5 : 1.25}
                filter={isActive ? "url(#zoneGlow)" : undefined}
                initial={false}
                animate={{
                  opacity: hovered && !isActive ? 0.4 : 1,
                  scale: isActive && !reduce ? 1.015 : 1,
                }}
                style={{ transformOrigin: "center", transformBox: "fill-box" }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              />

              <g transform={`translate(${zone.labelX}, ${zone.labelY})`}>
                {!reduce && (
                  <circle
                    r="6"
                    className="animate-pulse-ring"
                    fill="none"
                    stroke={isActive ? "#0a0a0c" : "#d4af37"}
                    strokeWidth="1.5"
                  />
                )}
                <circle r="4" fill={isActive ? "#0a0a0c" : "#d4af37"} />
                <text
                  x="0"
                  y="-14"
                  textAnchor="middle"
                  className="font-sans"
                  fontSize="15"
                  fontWeight="700"
                  fill={isActive ? "#0a0a0c" : "#e8e6e1"}
                  style={{ pointerEvents: "none" }}
                >
                  {zone.shortName ?? zone.name}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute z-30 w-64 overflow-hidden rounded-2xl glass-strong shadow-2xl"
            style={{
              left: Math.min(cursor.x + 24, (wrapRef.current?.clientWidth ?? 800) - 270),
              top: Math.max(cursor.y - 40, 8),
            }}
          >
            <div className="space-y-2 p-4">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                {hovered.name}
              </span>
              <p className="font-serif text-lg font-bold leading-tight text-ivory">
                {count} building{count === 1 ? "" : "s"}
              </p>
              <p className="text-[11px] italic text-ivory/50">{hovered.vibe}</p>
              {peekName && (
                <p className="border-t border-ivory/10 pt-2 text-xs text-ivory/60">
                  Incl. {peekName}
                  {count > 1 ? " & more" : ""}
                </p>
              )}
              <p className="pt-1 text-[11px] font-semibold text-gold-200">
                Tap for listings → contact for insights
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
