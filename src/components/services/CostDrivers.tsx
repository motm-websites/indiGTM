"use client";

import { ArrowRight, Check, Hourglass, Map, Route, ShieldCheck, Users, Handshake } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

// Icons follow bullet order in content; extra bullets fall back to a check.
const ICONS = [Route, Map, Users, ShieldCheck, Hourglass, Handshake];

export function CostDrivers({
  heading,
  body,
  bullets = [],
  background = "bg",
}: {
  heading: string;
  body: string[];
  bullets?: string[];
  background?: "bg" | "alt";
}) {
  const { openLeadForm } = useLeadForm();

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Cost drivers</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {p}
            </p>
          ))}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bullets.map((bullet, i) => {
            const Icon = ICONS[i] ?? Check;
            return (
              <StaggerItem key={bullet} index={i}>
                <div className="group flex h-full gap-4 rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="pt-1 text-[0.95rem] leading-relaxed text-[var(--color-heading)]">{bullet}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[var(--color-dark)] px-7 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-white/80">
            <span className="font-semibold text-white">Want a realistic number?</span> A short call is usually enough
            for a ballpark.
          </p>
          <button onClick={openLeadForm} className="btn-primary shrink-0 rounded-full px-6 py-3 text-sm font-semibold">
            Get a ballpark
            <ArrowRight className="h-4 w-4" />
            <span className="btn-shine" />
          </button>
        </div>
      </div>
    </section>
  );
}
