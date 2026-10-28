import { BarChart3, BookOpen, Briefcase, Check, ClipboardList, Handshake, ListChecks, MapPinned, PhoneCall, RefreshCw, ShieldCheck, Target } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

// Matched by step title so reordering content keeps the right icon.
const ICONS: Record<string, typeof Check> = {
  Brief: ClipboardList,
  Map: MapPinned,
  Qualify: PhoneCall,
  Shortlist: ListChecks,
  Meet: Handshake,
  "Verify and onboard": ShieldCheck,
  "Scope and targets": Target,
  Onboarding: BookOpen,
  "In-market activity": Briefcase,
  Reporting: BarChart3,
  Review: RefreshCw,
};
// Static class names so Tailwind can see them.
const LG_COLS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

export function JourneySteps({
  heading,
  intro,
  steps,
  background = "alt",
}: {
  heading: string;
  intro?: string;
  steps: ServiceCard[];
  background?: "bg" | "alt";
}) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">The process</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="relative">
          {/* Connecting line: horizontal on desktop, vertical on mobile */}
          <div
            className="absolute left-7 top-0 h-full w-px bg-gradient-to-b from-[var(--color-accent-solid)]/50 to-[var(--color-accent-solid)]/10 lg:left-[var(--half-col)] lg:right-[var(--half-col)] lg:top-7 lg:h-px lg:w-auto lg:bg-gradient-to-r"
            style={{ "--half-col": `${50 / steps.length}%` } as React.CSSProperties}
            aria-hidden
          />

          <StaggerReveal className={`grid grid-cols-1 gap-8 lg:gap-4 ${LG_COLS[steps.length] ?? "lg:grid-cols-6"}`}>
              {steps.map((step, i) => {
                const Icon = ICONS[step.title] ?? Check;
                const isLast = i === steps.length - 1;
                return (
                  <StaggerItem key={step.title} index={i}>
                    <div className="group relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                      <span
                        className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-4 border-[var(--color-alt)] transition-transform duration-300 group-hover:-translate-y-1 ${
                          isLast ? "gradient-rule text-white shadow-[0_12px_30px_-10px_rgba(205,62,45,0.6)]" : "bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-md"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="pt-1 lg:pt-5">
                        <p className="tabular-nums mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                          Step {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                        {step.description && <p className="text-sm leading-relaxed text-[var(--color-body)]">{step.description}</p>}
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
