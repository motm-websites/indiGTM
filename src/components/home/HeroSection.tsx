"use client";

import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { hero } from "@/content/homepage";

export function HeroSection() {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative -mt-24 flex min-h-[600px] items-center overflow-hidden bg-white px-6 pt-24 pb-16">
      <Image
        src="/images/hero/global-flags-hero.png"
        alt="National flags of the countries IndiGTM helps foreign brands sell into, including the UK, Australia, Germany, Canada, and India"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/20" />
      <DriftingOrbs />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="eyebrow mb-5">{hero.eyebrow}</p>
          <MaskedHeading
            text={hero.heading}
            as="h1"
            className="mb-6 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.1]"
            gradientWords={["Real", "Buyers"]}
          />
          <p className="mx-auto mb-9 max-w-xl text-lg text-[var(--color-body)] lg:mx-0">{hero.subhead}</p>
          {/* lg:w-max lets the row run past the max-w-2xl text column so both buttons stay one line side by side */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:w-max lg:flex-nowrap lg:justify-start">
            <MagneticButton onClick={openLeadForm} className="!px-8 text-center sm:whitespace-nowrap">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <SecondaryButton onClick={openLeadForm} className="!px-8 text-center sm:whitespace-nowrap">
              <Compass className="h-4 w-4" />
              {hero.secondaryCta}
            </SecondaryButton>
          </div>
          <p className="mt-4 text-sm text-[var(--color-body)]">{hero.smallPrint}</p>
        </div>
      </div>
    </section>
  );
}
