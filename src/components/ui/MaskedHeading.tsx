"use client";

import { ElementType } from "react";
import { motion } from "framer-motion";
import { maskWordVariants, viewportOnce } from "@/lib/motion";

type MaskedHeadingProps = {
  text: string;
  as?: ElementType;
  className?: string;
  gradientWords?: string[];
};

export function MaskedHeading({
  text,
  as: Tag = "h2",
  className = "",
  gradientWords = [],
}: MaskedHeadingProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, i) => {
        const isGradient = gradientWords.includes(word.replace(/[.,!?]/g, ""));
        return (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-top pb-[0.15em] mr-[0.28em]"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.span
              className={`inline-block ${isGradient ? "gradient-text" : ""}`}
              variants={maskWordVariants}
            >
              {word}
            </motion.span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
