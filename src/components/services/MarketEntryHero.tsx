"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessagesSquare } from "lucide-react";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import type { ServiceHeroImage } from "@/components/services/ServiceHero";

type MarketEntryHeroProps = {
  eyebrow: string;
  h1: string;
  gradientWords: string[];
  intro: ReactNode[];
  ctaLabel: string;
  secondaryCtaLabel?: string;
  image?: ServiceHeroImage;
  trustPoints?: string[];
  badge?: { title: string; sub: string };
  stagesLabel?: string;
  stages?: string[];
};

// "!" is needed: .btn-primary / .btn-secondary are unlayered and beat plain utilities.
// Labels wrap only on phones, where the buttons go full width. From md the row never wraps, and the
// left column's min-content width (see grid below) grows so both buttons fit side by side.
const buttonSize = "w-full px-6! text-[0.9rem]! text-center sm:w-auto sm:whitespace-nowrap";

// Defaults are the market-entry page's copy; other pages pass their own.
export function MarketEntryHero({
  eyebrow,
  h1,
  gradientWords,
  intro,
  ctaLabel,
  secondaryCtaLabel,
  image,
  trustPoints = ["B2B & industrial focus", "Validated with real buyers", "We stay for execution"],
  badge = { title: "Buyer conversations", sub: "not just a slide deck" },
  stagesLabel = "5-stage process",
  stages = ["Assess", "Choose model", "Validate", "Plan", "Execute"],
}: MarketEntryHeroProps) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 lg:pb-28 lg:pt-24">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_15%,transparent)]" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(min-content,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--color-card)]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-body)] shadow-sm backdrop-blur">
            <span className="gradient-rule h-1.5 w-1.5 rounded-full" />
            {eyebrow}
          </span>
          <MaskedHeading
            text={h1}
            as="h1"
            className="mb-6 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.15]"
            gradientWords={gradientWords}
          />
          <div className="flex flex-col gap-4 text-[var(--color-body)]">
            {intro.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-lg leading-relaxed"
                    : "border-l-2 border-[var(--color-accent-solid)]/40 pl-4 text-[0.95rem] leading-relaxed"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:flex-nowrap">
            <MagneticButton onClick={openLeadForm} className={buttonSize}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </MagneticButton>
            {secondaryCtaLabel && (
              <SecondaryButton onClick={openLeadForm} className={buttonSize}>
                {secondaryCtaLabel}
              </SecondaryButton>
            )}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-[var(--color-heading)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-accent-solid)]" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {image && (
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="gradient-rule absolute -inset-3 rotate-2 rounded-[2rem] opacity-15" aria-hidden />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-[var(--color-alt)] ring-1 ring-black/5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden />
            </div>

            <div className="absolute left-3 top-6 flex items-center gap-3 rounded-2xl bg-[var(--color-card)]/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
              <span className="gradient-rule flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <MessagesSquare className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[var(--color-heading)]">{badge.title}</p>
                <p className="text-xs text-[var(--color-body)]">{badge.sub}</p>
              </div>
            </div>

            <div className="absolute bottom-5 right-3 w-[15.5rem] rounded-2xl bg-[var(--color-card)]/95 p-4 shadow-xl backdrop-blur sm:-right-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-solid)]">
                {stagesLabel}
              </p>
              <div className="mb-2 flex gap-1" aria-hidden>
                {stages.map((stage) => (
                  <span key={stage} className="gradient-rule h-1.5 flex-1 rounded-full" />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-body)]">{stages.join(" → ")}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
