"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

export type ServiceHeroImage = { src: string; alt: string };

type ServiceHeroProps = {
  eyebrow: string;
  h1: string;
  gradientWords: string[];
  intro: ReactNode[];
  ctaLabel: string;
  secondaryCtaLabel?: string;
  /** Optional hero image. When omitted, the hero renders exactly as before (centered, no image column). */
  image?: ServiceHeroImage;
};

export function ServiceHero({ eyebrow, h1, gradientWords, intro, ctaLabel, secondaryCtaLabel, image }: ServiceHeroProps) {
  const { openLeadForm } = useLeadForm();
  const secondaryCta = secondaryCtaLabel && (
    <SecondaryButton onClick={openLeadForm}>{secondaryCtaLabel}</SecondaryButton>
  );

  // Unchanged path: no image supplied — original centered, single-column hero (used by About and any
  // service/industry page that doesn't pass an image).
  if (!image) {
    return (
      <section className="relative overflow-hidden px-6 pb-20 pt-16">
        <DriftingOrbs />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <MaskedHeading
            text={h1}
            as="h1"
            className="mb-8 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15]"
            gradientWords={gradientWords}
          />
          <div className="mx-auto flex max-w-2xl flex-col gap-4 text-left text-lg text-[var(--color-body)]">
            {intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton onClick={openLeadForm}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            {secondaryCta}
          </div>
        </div>
      </section>
    );
  }

  // Two-column path: content left, image right on desktop; image follows content on mobile.
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16">
      <DriftingOrbs />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <MaskedHeading
            text={h1}
            as="h1"
            className="mb-8 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15]"
            gradientWords={gradientWords}
          />
          <div className="mx-auto flex flex-col gap-4 text-left text-lg text-[var(--color-body)] lg:mx-0">
            {intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <MagneticButton onClick={openLeadForm}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            {secondaryCta}
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--color-alt)]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
