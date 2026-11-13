"use client";

import { ElementType, Fragment } from "react";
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
        // A real space between words keeps textContent readable for search engines and screen readers.
        return (
          <Fragment key={`${word}-${i}`}>
          {i > 0 && " "}
          <motion.span
            className="inline-block overflow-hidden align-top pb-[0.15em]"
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
          </Fragment>
        );
      })}
    </Tag>
  );
}
