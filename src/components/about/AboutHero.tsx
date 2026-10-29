"use client";

import { ArrowRight, Landmark, Rocket, Scale, Store, Unlink, UserRound } from "lucide-react";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

type AboutHeroProps = {
  eyebrow: string;
  h1: string;
  gradientWords: string[];
  intro: string[];
  ctaLabel: string;
};

// Diagram labels restate the hero copy: the two halves, who usually handles each, and who joins them.
export function AboutHero({ eyebrow, h1, gradientWords, intro, ctaLabel }: AboutHeroProps) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 lg:pb-28 lg:pt-24">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_15%,transparent)]" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--color-card)]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-body)] shadow-sm backdrop-blur">
            <span className="gradient-rule h-1.5 w-1.5 rounded-full" />
            {eyebrow}
          </span>
          <MaskedHeading text={h1} as="h1" className="mb-6 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.15]" gradientWords={gradientWords} />
          <div className="flex flex-col gap-4 text-[var(--color-body)]">
            {intro.map((paragraph, i) => (
              <p
                key={i}
                className={i === 0 ? "text-lg leading-relaxed" : "border-l-2 border-[var(--color-accent-solid)]/40 pl-4 text-[0.95rem] leading-relaxed"}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-9">
            <MagneticButton onClick={openLeadForm}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
          </div>
        </div>

        {/* The two halves, split vs joined */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
          <div className="gradient-rule absolute -inset-3 rotate-2 rounded-[2rem] opacity-15" />
          <div className="relative flex flex-col gap-4 rounded-[1.75rem] bg-[var(--color-card)] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/5 sm:p-7">
            {/* Typical vendor stack */}
            <div className="rounded-2xl border border-dashed border-black/15 bg-[var(--color-alt)] p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">The usual vendor stack</p>
              <div className="flex items-center gap-2">
                <div className="flex flex-1 flex-col items-center gap-2 rounded-xl bg-[var(--color-card)] p-3 text-center">
                  <Scale className="h-5 w-5 text-[var(--color-body)]" />
                  <span className="text-xs font-semibold text-[var(--color-heading)]">Law firm</span>
                </div>
                <span className="flex flex-col items-center gap-1 text-[var(--color-accent-solid)]">
                  <Unlink className="h-4 w-4" />
                  <span className="text-[10px] font-semibold uppercase tracking-wider">No link</span>
                </span>
                <div className="flex flex-1 flex-col items-center gap-2 rounded-xl bg-[var(--color-card)] p-3 text-center">
                  <Store className="h-5 w-5 text-[var(--color-body)]" />
                  <span className="text-xs font-semibold text-[var(--color-heading)]">Distributor broker</span>
                </div>
              </div>
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[var(--color-body)]">
                <UserRound className="h-3.5 w-3.5" /> You coordinate both, while running the business
              </p>
            </div>

            {/* IndiGTM */}
            <div className="relative overflow-hidden rounded-2xl bg-[var(--color-dark)] p-5 text-white">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} />
              <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">IndiGTM: one team</p>
              <div className="relative flex items-center gap-2">
                <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 text-center">
                  <Landmark className="h-5 w-5 text-[var(--color-accent-to)]" />
                  <span className="text-xs font-semibold">Legal &amp; regulatory foundation</span>
                </div>
                <span className="gradient-rule h-1 w-6 shrink-0 rounded-full" />
                <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 text-center">
                  <Rocket className="h-5 w-5 text-[var(--color-accent-to)]" />
                  <span className="text-xs font-semibold">Commercial engine that sells</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
