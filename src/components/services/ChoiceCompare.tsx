"use client";

import Link from "next/link";
import { ArrowRight, Compass, MapPin, Rocket } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import type { ComparisonRow } from "@/components/services/ComparisonTable";

const ICONS = [Compass, Rocket];

// Turns a comparison table (columns = options, rows = attributes) into side-by-side choice cards.
export function ChoiceCompare({
  heading,
  intro,
  columns,
  rows,
  current,
  hrefs = [],
  background = "bg",
}: {
  heading: string;
  intro?: string;
  columns: string[];
  rows: ComparisonRow[];
  /** Index (0-based, among options) of the option this page sells. */
  current?: number;
  hrefs?: (string | undefined)[];
  background?: "bg" | "alt";
}) {
  const { openLeadForm } = useLeadForm();
  const options = columns.slice(1);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Choose your starting point</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="relative">
          {options.length === 2 && (
            <span className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-[var(--color-card)] text-xs font-bold uppercase tracking-wider text-[var(--color-body)] shadow-lg md:flex">
              or
            </span>
          )}

          <StaggerReveal className={`grid grid-cols-1 gap-6 ${options.length === 2 ? "md:grid-cols-2 md:gap-10" : "md:grid-cols-3"}`}>
            {options.map((option, i) => {
              const isCurrent = i === current;
              const Icon = ICONS[i] ?? Compass;
              const href = hrefs[i];
              return (
                <StaggerItem key={option} index={i}>
                  <div
                    className={`relative flex h-full flex-col rounded-3xl p-[1.5px] ${
                      isCurrent ? "gradient-rule shadow-[0_30px_70px_-30px_rgba(205,62,45,0.55)]" : "bg-black/5"
                    }`}
                  >
                    <div className="flex h-full flex-col rounded-[calc(1.5rem-1.5px)] bg-[var(--color-card)] p-7 sm:p-8">
                      <div className="mb-7 flex items-start justify-between gap-4">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                            isCurrent ? "gradient-rule text-white" : "bg-[var(--color-bg)] text-[var(--color-accent-solid)]"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent-solid)]">
                            <MapPin className="h-3 w-3" /> You are here
                          </span>
                        )}
                      </div>
                      <h3 className="mb-6 text-xl font-bold">{option}</h3>

                      <dl className="flex flex-1 flex-col gap-5">
                        {rows.map((row) => (
                          <div key={row.label} className="border-t border-black/5 pt-5">
                            <dt className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-solid)]">
                              {row.label}
                            </dt>
                            <dd className="leading-relaxed text-[var(--color-heading)]">{row.values[i]}</dd>
                          </div>
                        ))}
                      </dl>

                      {href && !isCurrent && (
                        <Link
                          href={href}
                          className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)]"
                        >
                          Explore {option}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <p className="text-[var(--color-body)]">Not sure which one fits?</p>
          <button
            onClick={openLeadForm}
            className="group inline-flex items-center gap-2 font-semibold text-[var(--color-accent-solid)]"
          >
            Ask us, we&apos;ll tell you honestly
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
