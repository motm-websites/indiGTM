import { ArrowRight, Award, BadgeIndianRupee, Briefcase, Car, Clock, Cog, Factory, Handshake, Landmark, MapPin, Network, Scale, Smartphone, Sun, Truck, Users, Workflow, Wrench, Zap } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const DRIVERS = [
  { label: "Manufacturing expansion", Icon: Factory },
  { label: "Machinery demand", Icon: Cog },
  { label: "Automotive ecosystem", Icon: Car },
  { label: "Infrastructure investment", Icon: Landmark },
  { label: "Renewable-energy development", Icon: Sun },
  { label: "Professional-services economy", Icon: Briefcase },
];
const EVALUATE = [
  { label: "Commercial value", Icon: BadgeIndianRupee },
  { label: "Technical support", Icon: Wrench },
  { label: "Service coverage", Icon: MapPin },
  { label: "Lead times", Icon: Clock },
  { label: "Local responsiveness", Icon: Zap },
];

type Chip = { label: string; Icon: typeof Award };
type Props = {
  heading: string;
  body: string[];
  background?: "bg" | "alt";
  driversTitle?: string;
  drivers?: Chip[];
  headStart?: string;
  evaluateLabel?: string;
  evaluate?: Chip[];
};

export function EuropeWhyIndia({
  heading,
  body,
  background = "bg",
  driversTitle = "Growth that lines up with European capability",
  drivers: driverList = DRIVERS,
  headStart = "Reputation for engineering quality & reliability",
  evaluateLabel = "Buyers still evaluate",
  evaluate: evaluateList = EVALUATE,
}: Props) {
  // shortcut: paragraph 1 = demand drivers, paragraph 2 = reputation vs what buyers still check; recheck if the copy is rewritten.
  const [drivers, evaluate, ...extra] = body;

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
          <StaggerReveal className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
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

        {/* Reputation helps, but… */}
        {evaluate && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative mb-8 grid gap-4 lg:grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] lg:items-center">
              <div className="gradient-rule flex items-center gap-4 rounded-2xl p-5 shadow-[0_12px_30px_-8px_rgba(205,62,45,0.7)]">
                <Award className="h-7 w-7 shrink-0 text-white" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">Your head start</p>
                  <p className="font-bold leading-snug text-white">{headStart}</p>
                </div>
              </div>
              <span className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/50" aria-hidden>
                but <ArrowRight className="h-4 w-4 text-[var(--color-accent-to)]" />
              </span>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">{evaluateLabel}</p>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {evaluateList.map(({ label, Icon }) => (
                    <li key={label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90">
                      <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="relative max-w-3xl text-sm leading-relaxed text-white/65">{withLinks(evaluate)}</p>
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

/* Region page: middle-east "Why India, Why Now" */
export function MiddleEastWhyIndia(props: Props) {
  return (
    <EuropeWhyIndia
      {...props}
      driversTitle="Opportunities for Middle East companies & investors"
      drivers={[
        { label: "Infrastructure development", Icon: Landmark },
        { label: "Renewable-energy ambitions", Icon: Sun },
        { label: "Digital economy", Icon: Smartphone },
        { label: "Manufacturing growth", Icon: Factory },
        { label: "Expanding logistics network", Icon: Truck },
        { label: "Indian business community across the Gulf", Icon: Users },
      ]}
      headStart="Trade, investment & transport connectivity"
      evaluateLabel="Large deals can still depend on"
      evaluate={[
        { label: "Counterparties", Icon: Network },
        { label: "Structuring", Icon: Workflow },
        { label: "Regulation", Icon: Scale },
        { label: "Partnerships", Icon: Handshake },
        { label: "Local execution", Icon: MapPin },
      ]}
    />
  );
}
