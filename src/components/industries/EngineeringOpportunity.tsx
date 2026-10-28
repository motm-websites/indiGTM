import { Award, Building, Check, Factory, HardHat, Sun, TrendingDown, Truck, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const DEMAND = [
  { label: "Infrastructure", Icon: Building },
  { label: "Energy & renewables", Icon: Sun },
  { label: "Industrial plant construction", Icon: HardHat },
  { label: "Manufacturing capacity expansion", Icon: Factory },
];
const WIN = ["Structural engineering", "Process engineering", "Precision engineering"];
const CHECKS = [
  { label: "Your discipline", Icon: Wrench },
  { label: "Your credentials", Icon: Award },
  { label: "Your delivery model", Icon: Truck },
];

export function EngineeringOpportunity({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraph 1 = demand + where to win, paragraph 2 = the practical question; recheck if the copy is rewritten.
  const [demand, question, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The opportunity</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Where demand comes from */}
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Where demand comes from</p>
        <StaggerReveal className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DEMAND.map(({ label, Icon }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[var(--color-heading)]">{label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        {/* Where foreign firms win */}
        <div className="mb-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Strongest openings</p>
            <h3 className="mb-5 text-xl font-bold">Specialized, higher-complexity work</h3>
            <ul className="mb-5 flex flex-wrap gap-2">
              {WIN.map((w) => (
                <li key={w} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  {w}
                </li>
              ))}
            </ul>
            {demand && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(demand)}</p>}
          </div>
          <div className="flex flex-col justify-center rounded-3xl border border-dashed border-black/15 bg-[var(--color-card)]/60 p-7 sm:p-9">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-black/5 text-[var(--color-body)]">
              <TrendingDown className="h-5 w-5" />
            </span>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Harder to win</p>
            <h3 className="text-lg font-bold text-[var(--color-body)]">Commoditized work with intense local price competition</h3>
          </div>
        </div>

        {/* The practical question */}
        {question && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">The practical question</p>
                <p className="text-lg font-medium leading-relaxed text-white">{withLinks(question)}</p>
              </div>
              <ul className="flex flex-col gap-3">
                {CHECKS.map(({ label, Icon }) => (
                  <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                    <span className="gradient-rule flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 font-semibold text-white">{label}</span>
                    <span className="text-xs text-white/50">solves a real gap?</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {extra.map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}
