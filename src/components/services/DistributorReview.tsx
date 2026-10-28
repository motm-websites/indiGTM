"use client";

import { ArrowRight, Activity, GraduationCap, Map, RefreshCw, Shuffle, UserPlus, Users } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

// Labels restate what the copy already names.
const CHECKS = [
  { label: "Coverage", Icon: Map },
  { label: "Activity", Icon: Activity },
  { label: "Customer overlap", Icon: Users },
  { label: "Product conflicts", Icon: Shuffle },
];
const OUTCOMES = [
  { label: "Coach", sub: "Fix what is holding the current partner back", Icon: GraduationCap },
  { label: "Add a second partner", sub: "Cover the regions or segments they miss", Icon: UserPlus },
  { label: "Make a change", sub: "Move to a better-fit alternative", Icon: RefreshCw },
];

export function DistributorReview({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  const { openLeadForm } = useLeadForm();
  // shortcut: first sentence = what we review, the rest = the decision it supports; recheck if copy is rewritten.
  const [review, ...decision] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.3)] lg:grid-cols-2">
        <div className="p-8 sm:p-10 lg:p-12">
          <p className="eyebrow mb-4">Distributor health check</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold leading-tight sm:text-3xl" />
          <p className="mb-7 leading-relaxed text-[var(--color-body)]">{review}</p>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heading)]">What we review</p>
          <ul className="mb-9 grid grid-cols-2 gap-3">
            {CHECKS.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
              </li>
            ))}
          </ul>

          <button onClick={openLeadForm} className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
            Review my distributor
            <ArrowRight className="h-4 w-4" />
            <span className="btn-shine" />
          </button>
        </div>

        <div className="relative flex flex-col justify-center overflow-hidden bg-[var(--color-dark)] p-8 text-white sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ backgroundImage: "var(--gradient-accent)" }}
            aria-hidden
          />
          <p className="relative mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Then decide</p>
          {decision.length > 0 && <p className="relative mb-8 leading-relaxed text-white/70">{decision.join(" ")}</p>}

          <ol className="relative flex flex-col gap-4">
            {OUTCOMES.map(({ label, sub, Icon }, i) => (
              <li
                key={label}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.09]"
              >
                <span className="gradient-rule flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-white">{label}</p>
                  <p className="text-sm text-white/55">{sub}</p>
                </div>
                <span className="tabular-nums text-sm font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
