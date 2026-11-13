"use client";

import { ArrowRight, ClipboardCheck, Compass, Network, Target, TrendingUp, Sparkles } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { assessment } from "@/content/homepage";

// Decorative, one per assessment.categories item in order.
const icons = [Target, Compass, Network, TrendingUp];
const barWidths = ["w-4/5", "w-3/5", "w-2/3", "w-1/2"];

export function AssessmentSection() {
  const { openLeadForm } = useLeadForm();

  return (
    <section id="assessment" className="section-alt scroll-mt-28 px-6 py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <span className="mx-auto mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)] lg:mx-0">
            <ClipboardCheck className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
          </span>
          <p className="eyebrow mb-4">{assessment.eyebrow}</p>
          <MaskedHeading
            text={assessment.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["India"]}
          />
          <p className="mb-9 text-lg text-[var(--color-body)]">{assessment.intro}</p>

          <div className="flex justify-center lg:justify-start">
            <MagneticButton onClick={openLeadForm}>
              {assessment.cta}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Preview of what the report covers; bars are illustrative only. */}
        <div className="premium-card p-6 sm:p-8">
          <ul className="space-y-5">
            {assessment.categories.map((category, i) => {
              const Icon = icons[i] ?? Target;
              return (
                <li key={category.title} className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="flex-1">
                    <span className="block text-sm font-medium text-[var(--color-heading)]">{category.title}</span>
                    <span className="mb-2 block text-sm text-[var(--color-body)]">{category.question}</span>
                    <span aria-hidden="true" className="block h-2 overflow-hidden rounded-full bg-black/[0.06]">
                      <span className={`block h-full rounded-full gradient-rule ${barWidths[i] ?? "w-1/2"}`} />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-7 flex items-start gap-3 rounded-xl border border-[var(--color-accent-solid)]/25 bg-[rgba(205,62,45,0.06)] p-4 text-sm text-[var(--color-body)]">
            <Sparkles aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
            {assessment.note}
          </p>
        </div>
      </div>
    </section>
  );
}
