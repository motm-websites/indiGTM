"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeRiseVariants, viewportOnce } from "@/lib/motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  /** Share of the block that must be on screen to reveal it. Lower it for blocks taller than a phone screen. */
  amount?: number;
};

export function StaggerReveal({ children, className = "", amount = viewportOnce.amount }: StaggerRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewportOnce, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div className={className} custom={index} variants={fadeRiseVariants}>
      {children}
    </motion.div>
  );
}
