"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircleQuestion, Minus, Plus } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { EASE_PREMIUM } from "@/lib/motion";
import { faqSection, homepageFaqs } from "@/content/homepage";

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openLeadForm } = useLeadForm();

  // "Ask us" card: beside the intro on desktop, after the questions on smaller screens.
  const askCard = (
    <div className="dark-moment-block relative overflow-hidden rounded-2xl bg-[var(--color-dark)] p-6">
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ backgroundImage: "var(--gradient-accent)" }}
        aria-hidden="true"
      />
      <h3 className="relative mb-4 text-lg font-semibold">{faqSection.footer}</h3>
      <button
        type="button"
        onClick={openLeadForm}
        className="btn-primary relative rounded-full px-6 py-3 text-sm font-semibold"
      >
        {faqSection.cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        <span className="btn-shine" />
      </button>
    </div>
  );

  return (
    <section className="section-alt px-6 py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        {/* Intro and "ask us" card; sticks beside the list on desktop. */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-solid)]/25 bg-[rgba(205,62,45,0.06)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
            <MessageCircleQuestion className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ
          </span>
          <MaskedHeading
            text={faqSection.heading}
            as="h2"
            className="mb-4 text-3xl font-bold leading-tight sm:text-4xl"
            gradientWords={["Questions"]}
          />
          <p className="mb-8 text-lg leading-relaxed text-[var(--color-body)]">{faqSection.intro}</p>

          <div className="hidden lg:block">{askCard}</div>
        </div>

        {/* Accordion: separate rounded items, the open one lifted with an accent edge. */}
        <div className="flex flex-col gap-3">
          {homepageFaqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const buttonId = `home-faq-button-${i}`;
            const panelId = `home-faq-panel-${i}`;
            return (
              <div
                key={faq.q}
                className={`relative overflow-hidden rounded-2xl border bg-[var(--color-card)] motion-safe:transition-all motion-safe:duration-300 ${
                  isOpen
                    ? "border-[var(--color-accent-solid)]/30 shadow-[0_24px_48px_-28px_rgba(205,62,45,0.45)]"
                    : "border-black/[0.07] hover:border-black/15"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 gradient-rule motion-safe:transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
                />
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center gap-3 px-5 py-5 text-left sm:gap-6 sm:px-7 sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-6 shrink-0 text-sm sm:w-7 font-semibold tabular-nums ${isOpen ? "text-[var(--color-accent-solid)]" : "text-[var(--color-body)]/40"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-base font-semibold leading-snug text-[var(--color-heading)] sm:text-lg">{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full motion-safe:transition-colors ${
                        isOpen
                          ? "gradient-rule text-white"
                          : "bg-[var(--color-alt)] text-[var(--color-accent-solid)] group-hover:bg-[rgba(205,62,45,0.1)]"
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-14 pr-6 leading-relaxed text-[var(--color-body)] sm:pl-20 sm:pr-16">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <div className="mt-5 lg:hidden">{askCard}</div>
        </div>
      </div>
    </section>
  );
}
