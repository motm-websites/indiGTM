"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { EASE_PREMIUM } from "@/lib/motion";
import type { Faq } from "@/content/services";

export function FaqSection({
  faqs,
  intro,
  heading = "Common Questions",
  variant = "stacked",
}: {
  faqs: Faq[];
  intro?: string;
  heading?: string;
  variant?: "stacked" | "dark";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openLeadForm } = useLeadForm();

  if (variant === "dark") {
    return (
      <section className="relative overflow-hidden bg-[var(--color-dark)] px-6 py-24 text-white md:py-32">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ backgroundImage: "var(--gradient-accent)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
              <MessageCircleQuestion className="h-3.5 w-3.5 text-[var(--color-accent-to)]" />
              FAQ
            </span>
            <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold leading-tight !text-white sm:text-3xl" />
            <p className="mx-auto max-w-xl text-white/60">
              {intro ?? "Straight answers to what founders and sales leaders ask us most before entering India."}
            </p>
          </div>

          <div className="border-t border-white/10">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={faq.q} className="group border-b border-white/10">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center gap-5 py-7 text-left sm:gap-8"
                  >
                    <span
                      className={`tabular-nums w-8 shrink-0 text-sm font-semibold transition-colors ${
                        isOpen ? "gradient-text" : "text-white/30 group-hover:text-white/60"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-base font-semibold leading-snug transition-colors ${
                        isOpen ? "text-white" : "text-white/75 group-hover:text-white"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? "gradient-rule border-transparent" : "border-white/15 group-hover:border-white/40"
                      }`}
                    >
                      <Plus className={`h-4 w-4 text-white transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 pl-[3.25rem] pr-14 leading-relaxed text-white/65 sm:pl-16 sm:pr-20">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center backdrop-blur sm:flex-row sm:text-left">
            <div>
              <h3 className="mb-1 text-lg font-semibold !text-white">Still have a question?</h3>
              <p className="text-sm text-white/60">Every India plan is different. Tell us about yours.</p>
            </div>
            <button
              onClick={openLeadForm}
              className="btn-primary shrink-0 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Talk to us
              <ArrowRight className="h-4 w-4" />
              <span className="btn-shine" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">FAQ</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.q} className="premium-card overflow-hidden">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="text-base font-semibold text-[var(--color-heading)]">{faq.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)]">
                    <Plus
                      className={`h-4 w-4 text-[var(--color-accent-solid)] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-[var(--color-body)]">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
