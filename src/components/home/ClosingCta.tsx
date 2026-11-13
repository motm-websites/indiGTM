"use client";

import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { closingCta } from "@/content/homepage";

export function ClosingCtaSection() {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 py-28">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <MaskedHeading
          text={closingCta.heading}
          as="h2"
          className="mb-6 text-3xl font-bold sm:text-4xl"
          gradientWords={["India"]}
        />
        <p className="mx-auto mb-10 max-w-xl text-lg text-[var(--color-body)]">{closingCta.supporting}</p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton onClick={openLeadForm}>
            {closingCta.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <SecondaryButton onClick={openLeadForm}>{closingCta.secondaryCta}</SecondaryButton>
        </div>
        <p className="mt-4 text-sm text-[var(--color-body)]">{closingCta.smallPrint}</p>
      </div>
    </section>
  );
}
