"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeRiseVariants, viewportOnce } from "@/lib/motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
};

export function StaggerReveal({ children, className = "" }: StaggerRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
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
