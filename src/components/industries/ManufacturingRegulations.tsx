import { ArrowRight, BadgeCheck, Factory, Gift, Handshake, Search, Ship } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the cost factors and models named in the copy.
const FACTORS = [
  { label: "Import duties", Icon: Ship },
  { label: "Product certification", sub: "incl. BIS for many categories", Icon: BadgeCheck },
  { label: "Localization incentives", Icon: Gift },
];

export function ManufacturingRegulations({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = cost factors, 2 = import vs local, 3+ = assess per category; recheck if rewritten.
  const [factorsText, modelText, ...assess] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">Compliance &amp; economics</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Cost factors */}
        <div className="mb-6 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What affects the economics</p>
          <h3 className="mb-6 text-xl font-bold">Three factors shape what imports really cost</h3>
          <StaggerReveal className="mb-6 grid gap-3 sm:grid-cols-3">
            {FACTORS.map(({ label, sub, Icon }, i) => (
              <StaggerItem key={label} index={i}>
                <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-4 transition-colors hover:border-[var(--color-accent-solid)]/30">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold leading-tight text-[var(--color-heading)]">{label}</p>
                    {sub && <p className="mt-0.5 text-xs text-[var(--color-body)]">{sub}</p>}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
          {factorsText && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(factorsText)}</p>}
        </div>

        {/* Import vs local */}
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Which model fits</p>
          <div className="relative mb-6 grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white/80">
                <Ship className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">Default</p>
                <p className="font-semibold text-white">Pure import</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="gradient-rule flex h-10 w-10 rotate-90 items-center justify-center rounded-full text-white shadow-lg md:rotate-0" aria-hidden>
                <ArrowRight className="h-5 w-5" />
              </span>
              <span className="text-[0.7rem] font-medium text-white/50">for some categories</span>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/15 p-5">
              <span className="gradient-rule flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                <Factory className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-to)]">May be more attractive</p>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  Local assembly <span className="text-white/40">or</span> <Handshake className="h-4 w-4 text-[var(--color-accent-to)]" /> partnership
                </p>
              </div>
            </div>
          </div>
          {modelText && <p className="relative mb-5 text-sm leading-relaxed text-white/60">{withLinks(modelText)}</p>}
          {assess.length > 0 && (
            <p className="relative flex items-center gap-3 border-t border-white/10 pt-5 text-sm font-semibold text-white">
              <Search className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
              {withLinks(assess.join(" "))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
