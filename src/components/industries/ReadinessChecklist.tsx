"use client";

import { useState } from "react";
import { ArrowRight, Check, ListChecks } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import type { IndustryBlockItem } from "@/content/industries";

export function ReadinessChecklist({
  heading,
  intro,
  items,
  background = "alt",
}: {
  heading: string;
  intro?: string;
  items: IndustryBlockItem[];
  background?: "bg" | "alt";
}) {
  const { openLeadForm } = useLeadForm();
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const done = checked.filter(Boolean).length;
  const allDone = done === items.length;
  const toggle = (i: number) => setChecked((c) => c.map((v, j) => (j === i ? !v : v)));

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Readiness check</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold leading-tight sm:text-3xl" />
          <p className="mb-8 leading-relaxed text-[var(--color-body)]">
            {intro ?? "Tick off what you already have. Anything left unticked is where to focus before you commit budget."}
          </p>

          <div className="rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[var(--color-heading)]">Your readiness</span>
              <span className="tabular-nums text-sm font-bold" aria-live="polite">
                <span className="gradient-text text-2xl">{done}</span>
                <span className="text-[var(--color-body)]"> / {items.length}</span>
              </span>
            </div>
            <div className="mb-5 h-2 overflow-hidden rounded-full bg-black/5">
              <div className="gradient-rule h-full rounded-full transition-all duration-500" style={{ width: `${(done / items.length) * 100}%` }} />
            </div>
            <button onClick={openLeadForm} className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)]">
              {allDone ? "You're ready. Let's plan your entry" : "Need help closing the gaps?"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {items.map((item, i) => {
            const on = checked[i];
            return (
              <li key={item.title}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(i)}
                  className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    on
                      ? "border-transparent bg-[var(--color-card)] shadow-[0_20px_50px_-20px_rgba(205,62,45,0.35)]"
                      : "border-black/5 bg-[var(--color-card)] shadow-sm hover:-translate-y-0.5 hover:border-black/10"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300 ${
                      on ? "gradient-rule border-transparent text-white" : "border-black/15 text-transparent group-hover:border-[var(--color-accent-solid)]/50"
                    }`}
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className={`flex-1 leading-relaxed transition-colors ${on ? "text-[var(--color-heading)]" : "text-[var(--color-body)]"}`}>
                    {item.title}
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                </button>
              </li>
            );
          })}
          <li className="mt-2 flex items-center gap-2 text-xs text-[var(--color-body)]">
            <ListChecks className="h-4 w-4 text-[var(--color-accent-solid)]" /> Click any item to mark it as done.
          </li>
        </ul>
      </div>
    </section>
  );
}
