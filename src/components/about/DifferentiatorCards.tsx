import { Globe2, ShieldCheck, Sparkles, Target, Users, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

type DifferentiatorItem = {
  title: string;
  description: string;
};

// Keyed by item title: icon, plus the alternative each point is contrasted with in its own copy.
const EXTRAS: Record<string, { Icon: typeof Users; insteadOf: string }> = {
  "One team, not five vendors": { Icon: Users, insteadOf: "Hand-offs between disconnected firms" },
  "We do the hard part others skip": { Icon: Target, insteadOf: "Just paperwork and filings" },
  "We say what we don't know": { Icon: ShieldCheck, insteadOf: "Fabricated case studies & promised outcomes" },
  "Built for foreign entrants specifically": { Icon: Globe2, insteadOf: "An adapted domestic playbook" },
};

export function DifferentiatorCards({ heading, items }: { heading: string; items: DifferentiatorItem[] }) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Why IndiGTM</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, i) => {
            const extra = EXTRAS[item.title];
            const Icon = extra?.Icon ?? Sparkles;
            const dark = i === 0;
            return (
              <StaggerItem key={item.title} index={i}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                    dark
                      ? "bg-[var(--color-dark)] text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
                      : "border border-black/5 bg-[var(--color-card)] shadow-sm hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]"
                  }`}
                >
                  {dark && <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />}
                  <div className="relative mb-6 flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        dark ? "gradient-rule text-white shadow-lg" : "bg-[var(--color-alt)] text-[var(--color-accent-solid)] group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className={`tabular-nums text-sm font-semibold ${dark ? "text-white/30" : "text-black/20"}`}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className={`relative mb-3 text-xl font-bold leading-snug ${dark ? "!text-white" : ""}`}>{item.title}</h3>
                  <p className={`relative mb-6 leading-relaxed ${dark ? "text-white/70" : "text-[var(--color-body)]"}`}>{item.description}</p>
                  {extra && (
                    <p
                      className={`relative mt-auto inline-flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs ${
                        dark ? "border border-white/15 text-white/50" : "border border-black/10 text-[var(--color-body)]"
                      }`}
                    >
                      <X className="h-3 w-3 shrink-0" />
                      <span>
                        Instead of <span className="line-through">{extra.insteadOf}</span>
                      </span>
                    </p>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
