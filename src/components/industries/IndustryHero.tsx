"use client";

import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

type IndustryHeroProps = {
  eyebrow: string;
  h1: string;
  gradientWords?: string[];
  intro: string[];
  ctaLabel: string;
};

export function IndustryHero({ eyebrow, h1, gradientWords = [], intro, ctaLabel }: IndustryHeroProps) {
  const { openLeadForm } = useLeadForm();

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
        <div className="mt-9 flex justify-center">
          <MagneticButton onClick={openLeadForm}>
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
