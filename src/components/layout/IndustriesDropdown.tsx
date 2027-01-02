"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { featuredIndustries } from "@/content/site";
import { EASE_PREMIUM } from "@/lib/motion";
import { useDropdown } from "@/lib/useDropdown";

export function IndustriesDropdown() {
  const { open, wrapperProps, buttonProps, panelProps } = useDropdown();

  return (
    <div className="relative" {...wrapperProps}>
      <button
        {...buttonProps}
        className="flex items-center gap-1 text-[13px] text-[var(--color-heading)]/80 transition-colors hover:text-[var(--color-accent-solid)]"
      >
        Industries
        <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            {...panelProps}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3"
          >
            <div className="rounded-2xl border border-black/5 bg-white/95 p-3 shadow-xl backdrop-blur-xl">
              <ul className="flex flex-col">
                {featuredIndustries.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm text-[var(--color-body)] transition-colors hover:bg-[var(--color-bg)] hover:text-[var(--color-accent-solid)]"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/industries"
                className="mt-1 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-accent-solid)] transition-colors hover:bg-[var(--color-bg)]"
              >
                View all industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
