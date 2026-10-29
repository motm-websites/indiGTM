"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

export type IndustryHeroImage = { src: string; alt: string };
export type IndustryHeroChip = { label: string; value: string };

type IndustryHeroProps = {
  eyebrow: string;
  h1: string;
  gradientWords?: string[];
  intro: string[];
  ctaLabel: string;
  /** Optional hero image. When omitted, the hero renders exactly as before (centered, no image column). */
  image?: IndustryHeroImage;
  /** Optional chips floated over the image (image layout only). */
  chips?: IndustryHeroChip[];
};

export function IndustryHero({ eyebrow, h1, gradientWords = [], intro, ctaLabel, image, chips = [] }: IndustryHeroProps) {
  const { openLeadForm } = useLeadForm();

  // Unchanged path: no image supplied — original centered, single-column hero (used by Region pages and
  // any industry page that doesn't pass an image).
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
          <div className="mt-9 flex justify-center lg:justify-start">
            <MagneticButton onClick={openLeadForm}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--color-alt)]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          {chips.length > 0 && (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-5 sm:bottom-5">
                {chips.map((chip) => (
                  <li
                    key={chip.value}
                    className="rounded-xl border border-white/20 bg-white/15 px-3.5 py-2 text-white backdrop-blur-md"
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/70">
                      {chip.label}
                    </span>
                    <span className="block text-sm font-semibold">{chip.value}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
