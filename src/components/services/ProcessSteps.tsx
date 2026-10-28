"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, PackageCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { EASE_PREMIUM } from "@/lib/motion";
import type { ServiceCard } from "@/content/services";

export function ProcessSteps({
  heading,
  intro,
  steps,
  durationNote,
  background = "alt",
}: {
  heading: string;
  intro?: string;
  steps: ServiceCard[];
  durationNote?: string;
  background?: "bg" | "alt";
}) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  // Content writes deliverables as "... You get: ..."; show them in their own box.
  const [what, youGet] = (step.description ?? "").split(/\s*You get:\s*/);
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">How it works</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          {/* Step list: horizontal scroll on mobile, vertical on desktop */}
          <div role="tablist" aria-label={heading} className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {steps.map((s, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={s.title}
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="process-panel"
                  onClick={() => setActive(i)}
                  className={`group flex shrink-0 items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 lg:p-5 ${
                    isActive
                      ? "border-transparent bg-[var(--color-card)] shadow-[0_20px_50px_-20px_rgba(205,62,45,0.35)]"
                      : "border-black/5 bg-[var(--color-card)]/60 hover:bg-[var(--color-card)]"
                  }`}
                >
                  <span
                    className={`tabular-nums flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? "gradient-rule text-white"
                        : isDone
                          ? "bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]"
                          : "bg-[var(--color-bg)] text-[var(--color-body)]"
                    }`}
                  >
                    {pad(i)}
                  </span>
                  <span className={`whitespace-nowrap font-semibold lg:whitespace-normal ${isActive ? "text-[var(--color-heading)]" : "text-[var(--color-body)] group-hover:text-[var(--color-heading)]"}`}>
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active step detail */}
          <div
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active}`}
            className="relative overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-10"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-black/5">
              <div
                className="gradient-rule h-full transition-all duration-500"
                style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              />
            </div>
            <span
              className="tabular-nums pointer-events-none absolute -right-2 -top-6 text-[8rem] font-bold leading-none text-black/[0.04]"
              aria-hidden
            >
              {pad(active)}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                className="relative"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                  Step {active + 1} of {steps.length}
                </p>
                <h3 className="mb-4 text-2xl font-bold">{step.title}</h3>
                <p className="mb-7 leading-relaxed text-[var(--color-body)]">{what}</p>

                {youGet && (
                  <div className="flex gap-4 rounded-2xl bg-[var(--color-alt)] p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                      <PackageCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-[var(--color-heading)]">What you get</p>
                      <p className="text-sm leading-relaxed text-[var(--color-body)]">{youGet}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="relative mt-8 flex items-center justify-between">
              <button
                onClick={() => setActive(active - 1)}
                disabled={active === 0}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-body)] transition-colors hover:text-[var(--color-heading)] disabled:invisible"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
              <button
                onClick={() => setActive(active + 1)}
                disabled={active === steps.length - 1}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)] disabled:invisible"
              >
                Next: {steps[active + 1]?.title} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {durationNote && (
          <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-2xl border border-dashed border-black/10 bg-[var(--color-card)]/70 p-5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" />
            <p className="text-sm leading-relaxed text-[var(--color-body)]">{durationNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
