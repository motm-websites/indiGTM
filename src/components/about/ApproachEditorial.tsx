"use client";

import { motion } from "framer-motion";
import { fadeRiseVariants, viewportOnce } from "@/lib/motion";

export function ApproachEditorial({ eyebrow, body }: { eyebrow: string; body: string }) {
  return (
    <section className="section-alt relative overflow-hidden px-6 py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <span
          aria-hidden="true"
          className="gradient-text mb-2 block font-[family-name:var(--font-heading)] text-6xl font-bold leading-none"
        >
          “
        </span>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeRiseVariants}
          className="mx-auto text-[clamp(1.375rem,2.6vw,1.875rem)] font-medium leading-[1.5] text-[var(--color-heading)]"
        >
          {body}
        </motion.p>
        <span className="mx-auto mt-8 block h-1.5 w-16 rounded-full gradient-rule" />
      </div>
    </section>
  );
}
