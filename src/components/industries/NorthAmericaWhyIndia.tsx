import { Building2, Factory, Gem, Headphones, Plus, Equal, BadgeIndianRupee, TrendingUp, Sparkles, Zap, Layers, MapPin, Plane, Users, Rocket } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const DRIVERS = [
  { label: "Expanding enterprise base", Icon: Building2 },
  { label: "Manufacturing ecosystem", Icon: Factory },
  { label: "Industry growth", Icon: TrendingUp },
  { label: "Demand for specialized products & services", Icon: Sparkles },
];
const FORMULA = [
  { label: "Differentiated product or capability", Icon: Gem },
  { label: "India-appropriate pricing", Icon: BadgeIndianRupee },
  { label: "Local responsiveness", Icon: Zap },
  { label: "Credible customer-support plan", Icon: Headphones },
];

type Chip = { label: string; Icon: typeof Gem };
type Props = {
  heading: string;
  body: string[];
  background?: "bg" | "alt";
  driversTitle?: string;
  drivers?: Chip[];
  formulaLabel?: string;
  formulaTitle?: string;
  formula?: Chip[];
  result?: string;
};

export function NorthAmericaWhyIndia({
  heading,
  body,
  background = "bg",
  driversTitle = "Openings for US and Canadian companies",
  drivers: driverList = DRIVERS,
  formulaLabel = "Where it's strongest",
  formulaTitle = "The combination that wins",
  formula: formulaList = FORMULA,
  result = "India opportunity",
}: Props) {
  // shortcut: paragraph 1 = demand drivers, paragraph 2 = what makes it work; recheck if the copy is rewritten.
  const [drivers, formula, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The opportunity</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* What's driving demand */}
        <div className="mb-6 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What&apos;s driving demand</p>
          <h3 className="mb-6 text-xl font-bold">{driversTitle}</h3>
          <StaggerReveal className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {driverList.map(({ label, Icon }, i) => (
              <StaggerItem key={label} index={i}>
                <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 transition-colors hover:border-[var(--color-accent-solid)]/30">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
          {drivers && <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-body)]">{withLinks(drivers)}</p>}
        </div>

        {/* What makes it work */}
        {formula && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">{formulaLabel}</p>
            <h3 className="relative mb-8 text-xl font-bold !text-white">{formulaTitle}</h3>

            <div className="relative mb-8 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
              {formulaList.map(({ label, Icon }, i) => (
                <div key={label} className="contents">
                  <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 lg:flex-col lg:text-center">
                    <Icon className="h-5 w-5 shrink-0 text-[var(--color-accent-to)]" />
                    <span className="text-sm font-semibold leading-tight text-white/90">{label}</span>
                  </div>
                  <span className="flex justify-center text-white/40" aria-hidden>
                    {i < formulaList.length - 1 ? <Plus className="h-4 w-4" /> : <Equal className="h-5 w-5 text-[var(--color-accent-to)]" />}
                  </span>
                </div>
              ))}
              <div className="gradient-rule flex items-center justify-center rounded-2xl px-5 py-4 text-center text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.7)] lg:self-stretch">
                {result}
              </div>
            </div>

            <p className="relative max-w-3xl text-sm leading-relaxed text-white/65">{withLinks(formula)}</p>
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

/* Region page: asia-pacific "Why India for Asia Pacific Companies?" */
export function AsiaPacificWhyIndia(props: Props) {
  return (
    <NorthAmericaWhyIndia
      {...props}
      driversTitle="Scale, close to home"
      drivers={[
        { label: "Market scale", Icon: TrendingUp },
        { label: "Manufacturing expansion", Icon: Factory },
        { label: "Specialized B2B categories", Icon: Layers },
        { label: "Easier visits & partner management", Icon: Plane },
      ]}
      formulaLabel="Proximity only counts if"
      formulaTitle="It turns into commercial results"
      formula={[
        { label: "Geographic proximity", Icon: MapPin },
        { label: "Customer access", Icon: Users },
        { label: "Credible local support", Icon: Headphones },
        { label: "Commercial momentum", Icon: Rocket },
      ]}
      result="India advantage"
    />
  );
}
