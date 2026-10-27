import { CalendarCheck, Handshake, Lightbulb, MessagesSquare, Target, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { proofSection } from "@/content/homepage";

// Decorative, one per proofSection item in order.
const icons = [Target, MessagesSquare, CalendarCheck, Handshake, Lightbulb, TrendingUp];

export function ProofSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{proofSection.eyebrow}</p>
          <MaskedHeading
            text={proofSection.heading}
            as="h2"
            className="mb-4 text-3xl font-bold sm:text-4xl"
            gradientWords={["Commercial", "Outcomes"]}
          />
          <p className="text-[var(--color-body)]">{proofSection.intro}</p>
        </div>

        <div className="relative">
          {/* Connector line through the icons, desktop only. */}
          <span
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-7 hidden h-px bg-gradient-to-r from-[var(--color-accent-from)]/10 via-[var(--color-accent-solid)]/50 to-[var(--color-accent-to)] lg:block"
          />
          <StaggerReveal className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
            {proofSection.items.map((item, i) => {
              const Icon = icons[i] ?? Target;
              const last = i === proofSection.items.length - 1;
              return (
                <StaggerItem key={item.title} index={i} className="flex flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className={`relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${
                      last
                        ? "bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_24px_-12px_var(--color-accent-solid)]"
                        : "border border-black/10 bg-[var(--color-card)] text-[var(--color-accent-solid)]"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <span className="mb-2 text-xs font-semibold tracking-[0.2em] text-[var(--color-body)]/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--color-heading)]">{item.title}</h3>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
