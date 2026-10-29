"use client";

import { ArrowRight, Compass, MessageSquare } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

// The two steps restate the supporting line ("Tell us where you're starting from. We'll tell you honestly…").
const STEPS = [
  { who: "You", text: "Tell us where you're starting from", Icon: MessageSquare },
  { who: "We", text: "Tell you honestly what a real path into India looks like", Icon: Compass },
];

export function AboutClosingCta({ heading, supporting, label }: { heading: string; supporting: string; label: string }) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 py-24">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] px-7 py-12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-15 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
        <div className="gradient-rule absolute inset-x-0 top-0 h-1" aria-hidden />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="eyebrow mb-4">Let&apos;s talk</p>
            <MaskedHeading text={heading} as="h2" className="mb-5 text-3xl font-bold sm:text-4xl" gradientWords={["India"]} />
            <p className="mb-9 max-w-lg text-lg leading-relaxed text-[var(--color-body)]">{supporting}</p>
            <MagneticButton onClick={openLeadForm}>
              {label}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>

          <ol className="relative flex flex-col gap-4">
            <span className="absolute bottom-10 left-[1.6rem] top-10 w-px bg-gradient-to-b from-[var(--color-accent-solid)]/50 to-transparent" aria-hidden />
            {STEPS.map(({ who, text, Icon }, i) => (
              <li key={who} className="relative flex items-center gap-4 rounded-2xl border border-black/5 bg-[var(--color-alt)] p-5">
                <span
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    i === STEPS.length - 1
                      ? "gradient-rule text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.6)]"
                      : "bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                    Step {i + 1} · {who}
                  </p>
                  <p className="font-semibold leading-snug text-[var(--color-heading)]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
