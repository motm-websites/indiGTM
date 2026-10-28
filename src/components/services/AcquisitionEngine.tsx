"use client";

import { ArrowRight, BarChart3, CalendarCheck, Check, MessageSquareText, Send, TrendingUp, Users, ListChecks } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import type { ServiceCard } from "@/content/services";

// shortcut: labels and icons follow item order in content; extra items fall back to a plain check.
const STEPS = [
  { label: "Target accounts", Icon: ListChecks },
  { label: "Buying committee", Icon: Users },
  { label: "Messaging", Icon: MessageSquareText },
  { label: "Multichannel outbound", Icon: Send },
  { label: "Qualified meetings", Icon: CalendarCheck },
  { label: "Pipeline development", Icon: TrendingUp },
  { label: "Commercial reporting", Icon: BarChart3 },
];

export function AcquisitionEngine({ heading, items, background = "alt" }: { heading: string; items: ServiceCard[]; background?: "bg" | "alt" }) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">The engine</p>
            <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-body)]">
            {items.length} connected parts, run as one motion from your ICP to measurable pipeline.
          </p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const step = STEPS[i];
            const Icon = step?.Icon ?? Check;
            return (
              <StaggerItem key={item.title} index={i}>
                <div className="group relative flex h-full flex-col rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums gradient-text text-2xl font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  {step && <h3 className="mb-2 text-base font-bold">{step.label}</h3>}
                  <p className="text-sm leading-relaxed text-[var(--color-body)]">{item.title}</p>
                  {/* Progress rail: shows how far along the engine this step sits */}
                  <div className="mt-auto pt-5" aria-hidden>
                    <div className="h-1 overflow-hidden rounded-full bg-black/5">
                      <div className="gradient-rule h-full" style={{ width: `${((i + 1) / items.length) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}

          <StaggerItem index={items.length}>
            <button
              onClick={openLeadForm}
              className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[var(--color-dark)] p-6 text-left text-white"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-60"
                style={{ backgroundImage: "var(--gradient-accent)" }}
                aria-hidden
              />
              <p className="relative mb-6 text-lg font-bold leading-snug">Start with your ICP. We&apos;ll build the rest.</p>
              <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-to)]">
                Talk to us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
