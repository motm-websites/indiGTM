import { BarChart3, MapPin, Route, Target, TrendingUp } from "lucide-react";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { Marquee } from "@/components/ui/Marquee";
import { trustStatements, marqueeChips } from "@/content/homepage";

// Decorative, one per trustStatements item in order.
const icons = [BarChart3, Target, Route, MapPin, TrendingUp];

// Tablet: three cards on the first row, two wider ones on the second. Desktop: five in a row.
const spans = ["sm:col-span-2", "sm:col-span-2", "sm:col-span-2", "sm:col-span-3", "sm:col-span-3"];

export function TrustStrip() {
  const last = trustStatements.length - 1;

  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-6 lg:grid-cols-5 lg:gap-6">
          {trustStatements.map((statement, i) => {
            const Icon = icons[i] ?? Target;
            const isLast = i === last;
            return (
              <StaggerItem key={statement.title} index={i} className={`${spans[i] ?? "sm:col-span-2"} lg:col-span-1`}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1.5 ${
                    isLast
                      ? "dark-moment-block bg-[var(--color-dark)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]"
                      : "border border-black/[0.07] bg-[var(--color-card)] shadow-[0_14px_36px_-24px_rgba(0,0,0,0.3)] hover:border-[var(--color-accent-solid)]/30 hover:shadow-[0_24px_48px_-24px_rgba(205,62,45,0.35)]"
                  }`}
                >
                  {/* Large step number as a watermark in the corner. */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-5 top-5 text-5xl font-bold tabular-nums leading-none ${
                      isLast ? "text-white/[0.08]" : "text-black/[0.05]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`relative mb-6 flex h-12 w-12 items-center justify-center rounded-full ${
                      isLast
                        ? "bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_0_24px_-4px_var(--color-accent-solid)]"
                        : "border border-[var(--color-accent-solid)]/20 bg-[rgba(205,62,45,0.06)] text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>

                  <h3 className={`relative mb-2 text-lg font-semibold leading-snug ${isLast ? "!text-white" : "text-[var(--color-heading)]"}`}>
                    {statement.title}
                  </h3>
                  <p className={`relative text-sm leading-relaxed ${isLast ? "!text-white/70" : "text-[var(--color-body)]"}`}>{statement.description}</p>

                  {/* Accent bar that grows on hover (always full on the outcome card). */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-1 gradient-rule motion-safe:transition-all motion-safe:duration-500 ${
                      isLast ? "w-full" : "w-10 group-hover:w-full"
                    }`}
                  />
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>

      <div className="mt-14 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <Marquee
          items={marqueeChips.map((chip) => (
            <span key={chip} className="chip marquee-chip">
              {chip}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
