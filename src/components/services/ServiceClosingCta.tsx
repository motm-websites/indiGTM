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
  closingNote?: string;
};

export function ServiceClosingCta({ heading, supporting, label, closingNote }: ServiceClosingCtaProps) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative overflow-hidden px-6 py-24">
      <DriftingOrbs />
      <div className="absolute inset-0 blueprint-grid-light" />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        {closingNote && <p className="mx-auto mb-8 max-w-xl text-sm text-[var(--color-body)]/80">{closingNote}</p>}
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
