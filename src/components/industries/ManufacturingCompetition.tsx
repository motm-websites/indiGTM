import { Award, BadgeIndianRupee, Factory, Globe2, HelpCircle, RefreshCw } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the three competitive forces named in the copy.
const FORCES = [
  { label: "Established domestic manufacturers", Icon: Factory },
  { label: "International suppliers with India operations", Icon: Globe2 },
  { label: "Lower-priced competitors", Icon: BadgeIndianRupee },
];

export function ManufacturingCompetition({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = the three forces, the rest = the brand caveat; recheck if the copy is rewritten.
  const [forces, ...caveat] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow mb-4">Who you&apos;re up against</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {forces && <p className="leading-relaxed text-[var(--color-body)]">{withLinks(forces)}</p>}
        </div>

        <StaggerReveal className="mb-6 grid gap-5 md:grid-cols-3">
          {FORCES.map(({ label, Icon }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="group flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-bg)] text-[var(--color-body)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-black/20">Force {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-lg font-bold leading-snug">{label}</h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        {caveat.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--color-accent-to)]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">A global brand helps, but…</p>
                  <p className="leading-relaxed text-white/75">{withLinks(caveat.join(" "))}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/15 p-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">
                  <HelpCircle className="h-4 w-4" /> The question to answer
                </div>
                <p className="flex items-start gap-3 text-lg font-bold leading-snug text-white">
                  <RefreshCw className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent-to)]" />
                  Why should a buyer switch from their established supplier?
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
