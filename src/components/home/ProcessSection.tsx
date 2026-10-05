import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { processSection } from "@/content/homepage";

export function ProcessSection() {
  const steps = processSection.steps;

  return (
    <section className="relative px-6 py-28">
      <div aria-hidden="true" className="absolute inset-0 blueprint-grid-light" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="eyebrow mb-4">{processSection.eyebrow}</p>
          <MaskedHeading
            text={processSection.heading}
            as="h2"
            className="mb-2 text-3xl font-bold sm:text-4xl"
            gradientWords={["Revenue"]}
          />
        </div>

        <StaggerReveal className="grid grid-cols-1 lg:grid-cols-5 lg:gap-8">
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            return (
              <StaggerItem key={step.title} index={i} className="relative flex gap-6 pb-10 last:pb-0 lg:block lg:pb-0">
                {/* Connector to the next step: vertical on mobile, horizontal on desktop */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[1.125rem] top-10 bottom-1 w-px bg-gradient-to-b from-[var(--color-accent-solid)]/40 to-black/10 lg:left-12 lg:right-[-1.5rem] lg:top-[1.125rem] lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r"
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.08em] ${
                    isLast
                      ? "bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_8px_20px_-8px_rgba(205,62,45,0.6)]"
                      : "border border-black/10 bg-[var(--color-card)] text-[var(--color-accent-solid)]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="pt-1.5 lg:pt-6">
                  <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{step.title}</h3>
                  <p className="text-[var(--color-body)]">{step.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
