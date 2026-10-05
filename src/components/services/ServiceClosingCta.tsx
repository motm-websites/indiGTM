"use client";

import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

type ServiceClosingCtaProps = {
  heading: string;
  supporting: string;
  label: string;
};

export function ServiceClosingCta({ heading, supporting, label }: ServiceClosingCtaProps) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 py-24">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light" />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
        <p className="mx-auto mb-9 max-w-lg text-[var(--color-body)]">{supporting}</p>
        <div className="flex justify-center">
          <MagneticButton onClick={openLeadForm}>
            {label}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
