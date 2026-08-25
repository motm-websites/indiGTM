"use client";

import { Construction } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

export function IndustryStub({ name, note }: { name: string; note: string }) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-28">
      <DriftingOrbs />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="eyebrow mb-4">Industries</p>
        <MaskedHeading text={name} as="h1" className="mb-6 text-4xl font-bold sm:text-5xl" />
        <p className="mb-8 text-lg text-[var(--color-body)]">{note}</p>

        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-dashed border-black/15 bg-white/60 px-4 py-2 text-sm text-[var(--color-body)]">
          <Construction className="h-4 w-4 text-[var(--color-accent-solid)]" />
          Guide coming — talk to us in the meantime
        </div>

        <div className="flex justify-center">
          <MagneticButton onClick={openLeadForm}>Talk to Our Team</MagneticButton>
        </div>
      </div>
    </section>
  );
}
