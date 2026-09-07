"use client";

import { ArrowRight, ClipboardCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { assessment } from "@/content/homepage";

export function AssessmentSection() {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="section-alt px-6 py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
          <ClipboardCheck className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
        </span>
        <p className="eyebrow mb-4">{assessment.eyebrow}</p>
        <MaskedHeading text={assessment.heading} as="h2" className="mb-6 text-3xl font-bold sm:text-4xl" />
        <p className="mb-8 text-lg text-[var(--color-body)]">{assessment.intro}</p>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {assessment.categories.map((category) => (
            <span key={category} className="chip">
              {category}
            </span>
          ))}
        </div>

        <p className="mb-9 text-sm text-[var(--color-body)]/80">{assessment.note}</p>

        <div className="flex justify-center">
          <MagneticButton onClick={openLeadForm}>
            {assessment.cta}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
