import { Search, Stethoscope, PencilRuler, Rocket, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { processSection } from "@/content/homepage";

// Decorative, one per processSection step in order.
const icons = [Search, Stethoscope, PencilRuler, Rocket, TrendingUp];

export function ProcessSection() {
  const steps = processSection.steps;

  return (
    <section className="relative px-6 py-28">
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{processSection.eyebrow}</p>
          <MaskedHeading
            text={processSection.heading}
            as="h2"
            className="mb-2 text-3xl font-bold sm:text-4xl"
            gradientWords={["Revenue"]}
          />
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-5">
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            const Icon = icons[i] ?? Search;
            const number = String(i + 1).padStart(2, "0");
            return (
              <StaggerItem key={step.title} index={i} className="relative flex gap-5 lg:flex-col lg:gap-6">
                {/* Line to the next step: down on mobile, across on desktop. */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-8 left-6 top-12 w-px bg-gradient-to-b from-[var(--color-accent-solid)]/50 to-[var(--color-accent-solid)]/15 lg:-right-5 lg:bottom-auto lg:left-12 lg:top-6 lg:h-px lg:w-auto lg:bg-gradient-to-r"
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                    isLast
                      ? "bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_24px_-10px_var(--color-accent-solid)]"
                      : "border border-black/10 bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>

                <div
                  className={`flex-1 rounded-[1.25rem] p-6 motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-1 ${
                    isLast
                      ? "border border-white/10 bg-[var(--color-dark)] text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]"
                      : "premium-card"
                  }`}
                >
                  <span className={`mb-1 block text-xs font-semibold tracking-[0.2em] ${isLast ? "text-[var(--color-accent-to)]" : "text-[var(--color-accent-solid)]"}`}>
                    STEP {number}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold" style={{ color: isLast ? "#ffffff" : "var(--color-heading)" }}>
                    {step.title}
                  </h3>
                  <p className={isLast ? "text-white/75" : "text-[var(--color-body)]"}>{step.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
