"use client";

import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { useLenis } from "lenis/react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { hero } from "@/content/homepage";

export function HeroSection() {
  const { openLeadForm } = useLeadForm();
  const lenis = useLenis();

  const scrollToServices = () => {
    const target = document.getElementById("services");
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -96, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative -mt-24 flex min-h-[600px] items-center overflow-hidden px-6 pt-24 pb-16">
      <Image
        src="/images/hero/global-flags-hero.png"
        alt="National flags of the countries IndiGTM helps foreign brands sell into, including the UK, Australia, Germany, Canada, and India"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)] via-[var(--color-bg)]/85 to-[var(--color-bg)]/20" />
      <DriftingOrbs />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="eyebrow mb-5">{hero.eyebrow}</p>
          <MaskedHeading
            text={hero.heading}
            as="h1"
            className="mb-6 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.1]"
            gradientWords={["Clear", "Revenue"]}
          />
          <p className="mx-auto mb-9 max-w-xl text-lg text-[var(--color-body)] lg:mx-0">{hero.subhead}</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <MagneticButton onClick={openLeadForm}>
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <SecondaryButton onClick={scrollToServices}>
              <Compass className="h-4 w-4" />
              {hero.secondaryCta}
            </SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
