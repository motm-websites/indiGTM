import { ArrowDown, Search, Stethoscope, PencilRuler, Rocket, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { processSection } from "@/content/homepage";

// Decorative, one per processSection step in order.
const icons = [Search, Stethoscope, PencilRuler, Rocket, TrendingUp];

export function ProcessSection() {
  const steps = processSection.steps;

  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Left: sticky intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">{processSection.eyebrow}</p>
          <MaskedHeading text={processSection.heading} as="h2" className="mb-6 text-3xl font-bold leading-tight sm:text-4xl" gradientWords={["Revenue"]} />
          <p className="mb-8 text-lg leading-relaxed text-[var(--color-body)]">{processSection.intro}</p>

          {/* From → To, restating the heading */}
          <div className="rounded-2xl border border-black/5 bg-[var(--color-card)] p-5 shadow-sm" aria-hidden>
            <div className="flex items-center gap-3 text-sm">
              <span className="rounded-lg bg-[var(--color-alt)] px-3 py-1.5 font-medium text-[var(--color-body)]">Not sure about India</span>
              <span className="h-px flex-1 bg-gradient-to-r from-black/10 to-[var(--color-accent-solid)]/60" />
              <span className="gradient-rule rounded-lg px-3 py-1.5 font-semibold text-white">Real revenue</span>
            </div>
            <p className="mt-4 text-sm text-[var(--color-body)]">
              <span className="tabular-nums font-bold text-[var(--color-heading)]">{steps.length} steps</span> · {steps.map((s) => s.title).join(" → ")}
            </p>
          </div>
        </div>

        {/* Right: vertical timeline */}
        <StaggerReveal className="relative flex flex-col">
          <span className="absolute bottom-8 left-[1.4rem] top-8 w-0.5 rounded-full sm:left-[1.9rem]" style={{ backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.08), var(--color-accent-solid))" }} aria-hidden />
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            const Icon = icons[i] ?? Search;
            const number = String(i + 1).padStart(2, "0");
            return (
              <StaggerItem key={step.title} index={i} className="relative flex gap-5 pb-6 last:pb-0 sm:gap-7">
                <span
                  aria-hidden="true"
                  className={`tabular-nums relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-[var(--color-bg)] text-sm font-bold sm:h-16 sm:w-16 sm:text-base ${
                    isLast ? "gradient-rule text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.6)]" : "bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-md"
                  }`}
                >
                  {number}
                </span>

                <div
                  className={`group flex-1 rounded-2xl p-6 motion-safe:transition-all motion-safe:duration-300 hover:translate-x-1 ${
                    isLast
                      ? "bg-[var(--color-dark)] text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
                      : "border border-black/5 bg-[var(--color-card)] shadow-sm hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.35)]"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-3">
                    <Icon className={`h-5 w-5 shrink-0 ${isLast ? "text-[var(--color-accent-to)]" : "text-[var(--color-accent-solid)]"}`} strokeWidth={1.75} aria-hidden="true" />
                    <h3 className={`text-lg font-bold ${isLast ? "!text-white" : ""}`}>{step.title}</h3>
                  </div>
                  <p className={`leading-relaxed ${isLast ? "text-white/75" : "text-[var(--color-body)]"}`}>{step.description}</p>
                </div>

                {!isLast && (
                  <ArrowDown className="absolute -bottom-0.5 left-[1.1rem] z-10 hidden h-3.5 w-3.5 text-[var(--color-accent-solid)]/50 sm:left-[1.6rem] sm:block" aria-hidden="true" />
                )}
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
