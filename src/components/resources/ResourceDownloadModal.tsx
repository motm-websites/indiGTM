"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, FileText } from "lucide-react";
import { useLenis } from "lenis/react";
import { ResourceDownloadForm } from "./ResourceDownloadForm";
import { EASE_PREMIUM } from "@/lib/motion";
import type { Resource } from "@/content/resources";

const subscribeNoop = () => () => {};

export function ResourceDownloadModal({
  resource,
  onClose,
}: {
  resource: Resource | null;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const isOpen = resource !== null;
  // Portal target only exists on the client; false during SSR/hydration.
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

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

  if (!isClient) return null;

  // Rendered into <body> so no ancestor stacking context (e.g. a z-10 page wrapper)
  // can place the popup beneath the fixed navbar.
  return createPortal(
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
            data-lenis-prevent
            aria-label={`Download ${resource.title}`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-[var(--color-card)] shadow-2xl"
          >
            {/* Outside the scroll area so it stays visible while the form scrolls */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-heading)] transition-colors hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-y-auto overscroll-contain p-6 sm:p-8">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                <FileText className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
              </span>
              <p className="eyebrow mb-2">{resource.format}</p>
              <h2 className="mb-2 text-2xl font-semibold text-[var(--color-heading)]">{resource.title}</h2>
              <p className="mb-6 text-sm text-[var(--color-body)]">{resource.description}</p>

              <ResourceDownloadForm valueStatement={resource.valueStatement} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
