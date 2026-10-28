import { AlertTriangle, Check, Landmark, Package, ShieldCheck, Truck, Users, Wrench, Globe2 } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// shortcut: icons follow bullet order in content; extra bullets fall back to a plain check.
const ICONS = [Package, Users, Wrench, Truck, Landmark, Globe2];
// Restates the red flags named in the copy.
const RED_FLAGS = ["Legal disputes", "Financial instability", "Conflicting product lines"];

export function VettingChecklist({
  eyebrow,
  heading,
  gradientWords,
  body,
  bullets = [],
  bodyExtra,
  background = "bg",
}: {
  eyebrow: string;
  heading: string;
  gradientWords: string[];
  body: string;
  bullets?: string[];
  bodyExtra?: string;
  background?: "bg" | "alt";
}) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <MaskedHeading text={heading} as="h2" gradientWords={gradientWords} className="mb-4 text-2xl font-bold sm:text-4xl" />
            <p className="text-lg leading-relaxed text-[var(--color-body)]">{body}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-black/5 bg-[var(--color-card)] px-4 py-2 text-sm font-medium text-[var(--color-heading)] shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[var(--color-accent-solid)]" />
            <span>
              <span className="gradient-text tabular-nums font-bold">{bullets.length}</span>-point fit assessment
            </span>
          </span>
        </div>

        <StaggerReveal className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bullets.map((bullet, i) => {
            const Icon = ICONS[i] ?? Check;
            return (
              <StaggerItem key={bullet} index={i}>
                <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="flex-1 pt-1 text-[0.95rem] leading-relaxed text-[var(--color-heading)]">{bullet}</p>
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        {bodyExtra && (
          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-dark)] p-7 text-white sm:p-8">
            <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 lg:max-w-xl">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-solid)]/20 text-[var(--color-accent-to)]">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="mb-1 text-lg font-bold !text-white">Red flags we surface early</h3>
                  <p className="text-sm leading-relaxed text-white/65">{bodyExtra}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {RED_FLAGS.map((flag) => (
                  <li
                    key={flag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--color-accent-to)]"
                  >
                    <AlertTriangle className="h-3 w-3" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
