"use client";

import { ArrowRight, BarChart3, Check, FileText, MapPinned, MessageSquareQuote, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

// Labels and icons follow bullet order in content; extra bullets fall back to a plain check.
const META = [
  { label: "Opportunity assessment", Icon: FileText },
  { label: "Where to start", Icon: MapPinned },
  { label: "Competitor & pricing", Icon: BarChart3 },
  { label: "Buyer feedback", Icon: MessageSquareQuote },
  { label: "Revenue potential", Icon: TrendingUp },
];

export function ResearchDeliverables({
  heading,
  bullets = [],
  background = "bg",
}: {
  heading: string;
  bullets?: string[];
  background?: "bg" | "alt";
}) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Deliverables</p>
            <MaskedHeading text={heading} as="h2" className="mb-3 text-2xl font-bold sm:text-3xl" />
            <p className="leading-relaxed text-[var(--color-body)]">
              {bullets.length} practical outputs you can take straight into your India decision.
            </p>
          </div>
          <button
            onClick={openLeadForm}
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)]"
          >
            Request a sample outline
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {bullets.map((bullet, i) => {
            const meta = META[i];
            const Icon = meta?.Icon ?? Check;
            return (
              <StaggerItem key={bullet} index={i} className={i === bullets.length - 1 && bullets.length % 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  {/* Folded corner so each card reads as a document */}
                  <span
                    className="absolute right-0 top-0 h-8 w-8 bg-[var(--color-bg)] transition-colors duration-300 [clip-path:polygon(0_0,100%_100%,0_100%)] group-hover:bg-[var(--color-accent-solid)]/15"
                    aria-hidden
                  />
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="tabular-nums mb-1 text-xs font-semibold text-black/30">{String(i + 1).padStart(2, "0")}</p>
                  {meta && <h3 className="mb-2 text-base font-semibold leading-snug">{meta.label}</h3>}
                  <p className="flex-1 text-sm leading-relaxed text-[var(--color-body)]">{bullet}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-[var(--color-accent-solid)]/10 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-[var(--color-accent-solid)]">
                    <Check className="h-3 w-3" strokeWidth={3} /> Included
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
