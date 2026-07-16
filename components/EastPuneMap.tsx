"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ZONES, type Zone } from "@/lib/zones";
import { getProperty } from "@/lib/properties";
import Price from "./Price";

interface Props {
  onZoneSelect?: (zoneId: string) => void;
}

/**
 * The signature: a stylised, interactive map of East Pune. Hovering a zone
 * lights it up and reveals a live glass card (listing count, avg price, a peek
 * property). Clicking "flies" into that area's residences.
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

  const peek = hovered ? getProperty(hovered.peekPropertyId) : null;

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

        {/* faint connective river line for context */}
        <path
          d="M120,150 C 300,240 520,210 700,300 S 900,420 960,360"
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

              {/* pulsing location pin */}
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
                <circle
                  r="4"
                  fill={isActive ? "#0a0a0c" : "#d4af37"}
                />
                <text
                  x="0"
                  y="-14"
                  textAnchor="middle"
                  className="font-sans"
                  fontSize="17"
                  fontWeight="600"
                  fill={isActive ? "#0a0a0c" : "#e8e6e1"}
                  style={{ pointerEvents: "none" }}
                >
                  {zone.name}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Floating glass peek card that follows the cursor */}
      <AnimatePresence>
        {hovered && peek && (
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
            <div className="relative h-28 w-full">
              <Image
                src={peek.images[0]}
                alt={peek.title}
                fill
                sizes="256px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 to-transparent" />
              <span className="absolute bottom-2 left-3 text-xs font-medium uppercase tracking-widest text-gold-200">
                {hovered.name}
              </span>
            </div>
            <div className="space-y-2 p-4">
              <p className="font-serif text-lg leading-tight text-ivory">
                {peek.title}
              </p>
              <p className="text-[11px] italic text-ivory/50">{hovered.vibe}</p>
              <div className="flex items-center justify-between pt-1 text-sm">
                <span className="text-ivory/50">
                  {hovered.count} space{hovered.count > 1 ? "s" : ""}
                </span>
                <span className="font-semibold text-gold-300">
                  <Price inr={hovered.avgRentInr} />
                  <span className="text-[11px] font-normal text-ivory/45"> /mo</span>
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ivory/10 pt-2 text-[11px]">
                <span className="text-ivory/45">Avg. gross yield</span>
                <span className="font-semibold text-gold-200">
                  {hovered.avgYieldPct}% p.a.
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
