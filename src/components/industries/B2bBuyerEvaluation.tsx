import {
  Landmark,
  Cpu,
  Network,
  Scale,
  HardHat,
  BadgeIndianRupee,
  Briefcase,
  Calculator,
  ClipboardList,
  Cog,
  Crown,
  Headphones,
  MapPin,
  ShieldCheck,
  Users,
  Award,
  Handshake,
  Wallet,
  Wrench,
  Building2,
  FileText,
  LifeBuoy,
} from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate the roles, criteria and confidence areas already named in the copy.
const COMMITTEE = [
  { label: "End users", Icon: Users },
  { label: "Technical evaluators", Icon: Wrench },
  { label: "Procurement", Icon: ClipboardList },
  { label: "Finance", Icon: Wallet },
  { label: "Senior decision-makers", Icon: Crown },
];
const CRITERIA = [
  { label: "Price negotiation", Icon: BadgeIndianRupee },
  { label: "Total cost of ownership", Icon: Calculator },
  { label: "Supplier reliability", Icon: ShieldCheck },
  { label: "Technical capability", Icon: Cog },
  { label: "After-sales support", Icon: Headphones },
  { label: "Local support", Icon: MapPin },
];
const CONFIDENCE = [
  { label: "The company", Icon: Building2 },
  { label: "The commercial model", Icon: FileText },
  { label: "Implementation capability", Icon: Briefcase },
  { label: "Ongoing support", Icon: LifeBuoy },
];

type Chip = { label: string; Icon: typeof Users };
type Props = { heading: string; body: string[]; background?: "bg" | "alt"; committee?: Chip[]; committeeTitle?: string; criteria?: Chip[]; footer?: React.ReactNode };

export function B2bBuyerEvaluation({ heading, body, background = "bg", committee: committeeList = COMMITTEE, committeeTitle = "More than one person decides", criteria: criteriaList = CRITERIA, footer }: Props) {
  // shortcut: paragraphs in content order = committee, criteria, confidence; recheck if the copy is rewritten.
  const [committee, criteria, confidence, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The buying process</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Buying committee */}
        <div className="mb-6 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <div className="mb-7 flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Who&apos;s involved</p>
              <h3 className="text-xl font-bold">{committeeTitle}</h3>
            </div>
          </div>
          <div className="relative mb-7">
            <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-accent-solid)]/40 to-transparent sm:block" aria-hidden />
            <StaggerReveal className={`grid grid-cols-2 gap-4 ${committeeList.length === 6 ? "sm:grid-cols-3 lg:grid-cols-6" : "sm:grid-cols-5"}`}>
              {committeeList.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i} className={i === committeeList.length - 1 && committeeList.length % 2 ? "col-span-2 sm:col-span-1" : ""}>
                  <div className="flex flex-col items-center gap-3 text-center">
                    <span
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[var(--color-card)] shadow-md ${
                        i === committeeList.length - 1 ? "gradient-rule text-white" : "bg-[var(--color-alt)] text-[var(--color-accent-solid)]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
          {committee && <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[var(--color-body)]">{withLinks(committee)}</p>}
        </div>

        <div className={`grid gap-6 ${confidence ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""}`}>
          {/* What they weigh */}
          <div className="flex flex-col justify-center rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What they weigh</p>
            <h3 className="mb-6 text-xl font-bold">Price is only part of it</h3>
            <ul className={`mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 ${!confidence && criteriaList.length % 4 === 0 ? "lg:grid-cols-4" : ""}`}>
              {criteriaList.map(({ label, Icon }) => (
                <li key={label} className="group flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 transition-colors hover:border-[var(--color-accent-solid)]/30">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </li>
              ))}
            </ul>
            {criteria && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(criteria)}</p>}
          </div>

          {/* Confidence (only when the copy has a third paragraph) */}
          {confidence && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
              style={{ backgroundImage: "var(--gradient-accent)" }}
              aria-hidden
            />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">For international suppliers</p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">A strong product alone may not be enough</h3>
            <p className="relative mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">Buyers need confidence in</p>
            <ul className="relative mb-6 grid grid-cols-2 gap-2">
              {CONFIDENCE.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                  {label}
                </li>
              ))}
            </ul>
            <p className="relative text-sm leading-relaxed text-white/60">{withLinks(confidence)}</p>
          </div>
          )}
        </div>

        {extra.map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
        {footer}
      </div>
    </section>
  );
}

/* Region page: north-america. Copy order is criteria then committee, and there is no confidence paragraph. */
export function NorthAmericaBuyerEvaluation({ heading, body, background, footer }: Props) {
  const [criteria, committee, ...extra] = body;
  return (
    <B2bBuyerEvaluation
      footer={footer}
      heading={heading}
      body={[committee, criteria, ...extra]}
      background={background}
      committee={[
        { label: "Technical evaluators", Icon: Wrench },
        { label: "Business / economic buyers", Icon: Briefcase },
        { label: "Procurement", Icon: ClipboardList },
        { label: "Finance", Icon: Wallet },
        { label: "Senior management", Icon: Crown },
      ]}
      criteria={[
        { label: "Product quality", Icon: Award },
        { label: "Technical capability", Icon: Cog },
        { label: "Price", Icon: BadgeIndianRupee },
        { label: "Total cost of ownership", Icon: Calculator },
        { label: "Commercial terms", Icon: FileText },
        { label: "Implementation support", Icon: Handshake },
        { label: "After-sales service", Icon: Headphones },
        { label: "Local account support", Icon: MapPin },
      ]}
    />
  );
}

/* Region page: middle-east "India Entry Can Involve More Than a Traditional Buyer" */
export function MiddleEastCounterparties(props: Props) {
  return (
    <B2bBuyerEvaluation
      {...props}
      committeeTitle="Counterparties beyond the buyer"
      committee={[
        { label: "Developers", Icon: HardHat },
        { label: "Government-linked entities", Icon: Landmark },
        { label: "Institutional investors", Icon: BadgeIndianRupee },
        { label: "Technology partners", Icon: Cpu },
        { label: "Consortium members", Icon: Network },
        { label: "Commercial buyers", Icon: Building2 },
      ]}
      criteria={[
        { label: "Commercial terms", Icon: FileText },
        { label: "Regulatory understanding", Icon: Scale },
        { label: "Local relationships", Icon: Users },
        { label: "Project structure", Icon: ClipboardList },
        { label: "Technical credibility", Icon: Cog },
        { label: "Confidence you can execute in India", Icon: ShieldCheck },
      ]}
    />
  );
}
