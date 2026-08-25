"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, FileText } from "lucide-react";
import { useLenis } from "lenis/react";
import { ResourceDownloadForm } from "./ResourceDownloadForm";
import { EASE_PREMIUM } from "@/lib/motion";
import type { Resource } from "@/content/resources";

export function ResourceDownloadModal({
  resource,
  onClose,
}: {
  resource: Resource | null;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const isOpen = resource !== null;

  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {resource && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_PREMIUM }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Download ${resource.title}`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[var(--color-card)] p-6 shadow-2xl sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-heading)] transition-colors hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
              <FileText className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
            </span>
            <p className="eyebrow mb-2">{resource.format}</p>
            <h2 className="mb-2 text-2xl font-semibold text-[var(--color-heading)]">{resource.title}</h2>
            <p className="mb-6 text-sm text-[var(--color-body)]">{resource.description}</p>

            <ResourceDownloadForm valueStatement={resource.valueStatement} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
