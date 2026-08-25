"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

export type TimelineStep = {
  title: string;
  description: string;
};

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative pl-10">
      <div className="absolute left-[7px] top-0 bottom-0 w-px bg-black/10" />
      <motion.div
        className="absolute left-[7px] top-0 w-px gradient-rule origin-top"
        style={{ height: lineHeight }}
      />
      <div className="flex flex-col gap-12">
        {steps.map((step, i) => (
          <TimelineNode key={step.title} step={step} index={i} total={steps.length} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function TimelineNode({
  step,
  index,
  total,
  progress,
}: {
  step: TimelineStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const threshold = index / total;
  const opacity = useTransform(progress, [threshold - 0.05, threshold + 0.05], [0.3, 1]);
  const scale = useTransform(progress, [threshold - 0.05, threshold + 0.05], [0.85, 1]);

  return (
    <div className="relative">
      <motion.div
        style={{ opacity, scale }}
        className="absolute -left-10 top-1 h-4 w-4 rounded-full gradient-rule shadow-[0_0_0_4px_rgba(205,62,45,0.15)]"
      />
      <motion.div style={{ opacity }}>
        <h3 className="text-lg font-semibold text-[var(--color-heading)] mb-1">{step.title}</h3>
        <p className="text-[var(--color-body)]">{step.description}</p>
      </motion.div>
    </div>
  );
}
