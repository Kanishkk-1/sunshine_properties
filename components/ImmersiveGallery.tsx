"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

interface Props {
  images: string[];
  title: string;
}

/**
 * Fullscreen-feel gallery with parallax on the active frame, smooth swipe
 * between images, and a thumbnail rail. Cursor morphs to "Drag" over it.
 */
export default function ImmersiveGallery({ images, title }: Props) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const go = (next: number) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + images.length) % images.length);
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        className="relative h-[70svh] min-h-[420px] w-full overflow-hidden rounded-b-[2.5rem]"
        data-cursor="drag"
        data-cursor-label="Drag"
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(index + 1);
              else if (info.offset.x > 80) go(index - 1);
            }}
          >
            <motion.div style={{ y }} className="absolute inset-0 scale-110">
              <Image
                src={images[index]}
                alt={`${title}, view ${index + 1}`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-charcoal-950/40" />
          </motion.div>
        </AnimatePresence>

        {/* arrows */}
        <button
          onClick={() => go(index - 1)}
          aria-label="Previous image"
          data-cursor="link"
          className="absolute left-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass-strong text-ivory transition-transform hover:scale-110"
        >
          ‹
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Next image"
          data-cursor="link"
          className="absolute right-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass-strong text-ivory transition-transform hover:scale-110"
        >
          ›
        </button>

        {/* counter + 360 badge */}
        <div className="absolute bottom-5 left-6 z-10 flex items-center gap-3">
          <span className="rounded-full glass px-3 py-1 text-xs text-ivory/80">
            {index + 1} / {images.length}
          </span>
          <span className="flex items-center gap-1.5 rounded-full glass px-3 py-1 text-xs text-gold-200">
            <span className="animate-float-slow">◑</span> 360° tour available
          </span>
        </div>
      </div>

      {/* thumbnail rail */}
      <div className="mx-auto -mt-10 flex max-w-2xl justify-center gap-3 px-6">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => go(i)}
            data-cursor="view"
            data-cursor-label="View"
            className={`relative h-16 w-24 flex-none overflow-hidden rounded-xl transition-all duration-300 ${
              i === index
                ? "ring-2 ring-gold-400 ring-offset-2 ring-offset-charcoal-950"
                : "opacity-55 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
