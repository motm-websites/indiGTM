"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
};

// "!" is needed: .btn-primary / .btn-secondary are unlayered and beat plain utilities.
// Labels wrap only on phones, where the buttons go full width. From md the row never wraps, and the
// left column's min-content width (see grid below) grows so both buttons fit side by side.
const buttonSize = "w-full px-6! text-[0.9rem]! text-center sm:w-auto sm:whitespace-nowrap";

// Market-entry page only; other service pages keep ServiceHero.
export function MarketEntryHero({ eyebrow, h1, gradientWords, intro, ctaLabel, secondaryCtaLabel, image }: MarketEntryHeroProps) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="px-6 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(min-content,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading
            text={h1}
            as="h1"
            className="mb-6 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.15]"
            gradientWords={gradientWords}
          />
          <div className="flex flex-col gap-4 text-lg text-[var(--color-body)]">
            {intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:flex-nowrap">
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
        </div>

        {image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[var(--color-alt)] ring-1 ring-black/5 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.35)]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
