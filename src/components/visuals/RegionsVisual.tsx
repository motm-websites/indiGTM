"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const tiles = [
  { x: 20, y: 10, w: 90, h: 70, o: 0.9 },
  { x: 120, y: 0, w: 70, h: 50, o: 0.7 },
  { x: 200, y: 20, w: 60, h: 90, o: 0.85 },
  { x: 10, y: 95, w: 60, h: 60, o: 0.6 },
  { x: 85, y: 90, w: 100, h: 65, o: 0.95 },
  { x: 195, y: 120, w: 65, h: 55, o: 0.5 },
  { x: 40, y: 165, w: 75, h: 60, o: 0.75 },
  { x: 130, y: 165, w: 60, h: 60, o: 0.65 },
  { x: 200, y: 185, w: 60, h: 45, o: 0.9 },
];

type RegionsVisualProps = {
  ariaLabel?: string;
};

export function RegionsVisual({
  ariaLabel = "Visualising India's fragmented regional markets — Homepage — IndiGTM",
}: RegionsVisualProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--color-alt)]">
      <motion.svg
        viewBox="0 0 280 250"
        className="absolute inset-0 h-full w-full"
        style={{ y, rotate }}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <linearGradient id="tile-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="30%" stopColor="#CD3E2D" />
            <stop offset="70%" stopColor="#E26C49" />
          </linearGradient>
        </defs>
        {tiles.map((tile, i) => (
          <rect
            key={i}
            x={tile.x}
            y={tile.y}
            width={tile.w}
            height={tile.h}
            rx="10"
            fill={i % 3 === 0 ? "url(#tile-gradient)" : "#000000"}
            opacity={i % 3 === 0 ? tile.o : tile.o * 0.08}
          />
        ))}
      </motion.svg>
    </div>
  );
}
