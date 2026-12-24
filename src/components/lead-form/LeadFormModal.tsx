"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useLeadForm } from "./LeadFormContext";
import { LeadForm } from "./LeadForm";
import { EASE_PREMIUM } from "@/lib/motion";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea';

export function LeadFormModal() {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { isOpen, closeLeadForm } = useLeadForm();
  const lenis = useLenis();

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
    if (!isOpen) return;
    const trigger = document.activeElement;
    // Focus the dialog, not a field, so phones don't pop up the keyboard.
    dialogRef.current?.focus({ preventScroll: true });
    return () => {
      // Triggers inside a menu are gone by now; fall back to the floating button that is always on the page.
      const target =
        trigger instanceof HTMLElement && trigger !== document.body && trigger.isConnected
          ? trigger
          : document.querySelector<HTMLElement>('[aria-controls="plan-entry-menu"]');
      target?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLeadForm();
      if (e.key !== "Tab" || !dialogRef.current) return;

      const items = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      // Focus can drop to <body> when the form is replaced by the success message.
      const outside = active === dialogRef.current || !dialogRef.current.contains(active);

      if (e.shiftKey && (outside || active === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeLeadForm]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_PREMIUM }}
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeLeadForm}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            aria-label="Talk to our team"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[var(--color-card)] p-6 shadow-2xl outline-none sm:p-8"
          >
            <button
              onClick={closeLeadForm}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-heading)] transition-colors hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="eyebrow mb-2">Book a Market Entry Consultation</p>
            <h2 className="mb-1 text-2xl font-semibold text-[var(--color-heading)]">Talk to Our Team</h2>
            <p className="mb-6 text-sm text-[var(--color-body)]">
              Tell us about your business — we&apos;ll map the right entry route for your category.
            </p>

            <LeadForm />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
