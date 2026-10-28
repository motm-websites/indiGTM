"use client";

import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import type { IndustryBlockItem } from "@/content/industries";

export function B2bFitQuestions({
  heading,
  intro,
  items,
  background = "bg",
}: {
  heading: string;
  intro?: string;
  items: IndustryBlockItem[];
  background?: "bg" | "alt";
}) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Sound familiar?</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
          {items.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <StaggerItem key={item.title} index={i} className={right ? "md:mt-8" : ""}>
                {/* Speech bubble; the tail sits on the outer side so the grid reads like a conversation */}
                <div
                  className={`group relative rounded-2xl border border-black/5 bg-[var(--color-card)] p-5 pr-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent-solid)]/30 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)] ${
                    right ? "rounded-br-md" : "rounded-bl-md"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <MessageCircleQuestion className="h-5 w-5" />
                    </span>
                    <p className="pt-1.5 text-[1.02rem] font-semibold leading-snug text-[var(--color-heading)]">“{item.title}”</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-[var(--color-dark)] px-7 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-lg font-semibold text-white">Asking any of these?</p>
            <p className="text-sm text-white/60">That&apos;s exactly where we can help. Let&apos;s talk it through.</p>
          </div>
          <button onClick={openLeadForm} className="btn-primary shrink-0 rounded-full px-6 py-3 text-sm font-semibold">
            Talk to us
            <ArrowRight className="h-4 w-4" />
            <span className="btn-shine" />
          </button>
        </div>
      </div>
    </section>
  );
}
