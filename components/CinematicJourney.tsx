"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface Chapter {
  zone: string;
  title: string;
  line: string;
  image: string;
}

const CHAPTERS: Chapter[] = [
  {
    zone: "Kharadi",
    title: "Pune's Grade A+ core",
    line: "EON Free Zone, the World Trade Center and the addresses global banks fight for. This is where the highest rents and the strongest tenants live.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80",
  },
  {
    zone: "Viman Nagar",
    title: "Where the footfall is",
    line: "Airport-close high-streets and a mall catchment that never sleeps. Retail frontage here converts every passing car into a customer.",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=2000&q=80",
  },
  {
    zone: "Magarpatta",
    title: "The campus corridor",
    line: "IT / SEZ campuses and commercial towers — Capita, Marvel Fuego, Destination Centre and more. Where scaling teams put down roots.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=2000&q=80",
  },
];

function ChapterLayer({
  chapter,
  index,
  total,
  progress,
}: {
  chapter: Chapter;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const mid = start + seg / 2;
  const end = start + seg;

  // Fade each chapter in and out across its segment (with overlap at edges).
  const opacity = useTransform(
    progress,
    [
      Math.max(0, start - seg * 0.15),
      start + seg * 0.18,
      end - seg * 0.18,
      Math.min(1, end + seg * 0.15),
    ],
    index === 0
      ? [1, 1, 1, 0]
      : index === total - 1
      ? [0, 1, 1, 1]
      : [0, 1, 1, 0]
  );

  const scale = useTransform(progress, [start, end], [1.14, 1.02]);
  const textY = useTransform(progress, [start, mid, end], [50, 0, -50]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={chapter.image}
          alt={chapter.zone}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/50 to-charcoal-950/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="absolute inset-0 flex items-center"
      >
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest2 text-gold-300">
              {String(index + 1).padStart(2, "0")} | {chapter.zone}
            </span>
            <h3 className="mt-4 font-serif text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl">
              {chapter.title}
            </h3>
            <p className="mt-5 text-base text-ivory/70 sm:text-lg">
              {chapter.line}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CinematicJourney() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const barWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {CHAPTERS.map((c, i) => (
          <ChapterLayer
            key={c.zone}
            chapter={c}
            index={i}
            total={CHAPTERS.length}
            progress={scrollYProgress}
          />
        ))}

        {/* progress rail */}
        <div className="absolute bottom-10 left-1/2 z-20 w-48 -translate-x-1/2">
          <div className="mb-3 text-center text-[10px] uppercase tracking-widest2 text-ivory/50">
            A journey through East Pune&apos;s business belt
          </div>
          <div className="h-px w-full bg-ivory/15">
            <motion.div
              style={{ width: barWidth }}
              className="h-full bg-gold-sheen"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
