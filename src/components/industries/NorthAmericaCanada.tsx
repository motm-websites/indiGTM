import { Sun, Ship, Shirt, Hourglass, Scale, Fuel, Briefcase, Globe2, Cpu, Landmark, UserCheck, FileText, MailCheck, HeartHandshake, Award, Car, ClipboardCheck, Headphones, Contact, ArrowRight, BadgeIndianRupee, Cog, Crosshair, Link2, MessagesSquare, Search, Factory, FileCheck, Flag, Gem, Handshake, HardHat, Layers, Plane, Target, Users, Wrench, X, Zap } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
export const SECTORS = [
  { label: "Industrial automation", Icon: Cog },
  { label: "Manufacturing", Icon: Factory },
  { label: "Engineering", Icon: HardHat },
  { label: "Specialized B2B", Icon: Layers },
];
const CREDIBILITY = [
  { label: "Relevant case evidence", Icon: FileCheck },
  { label: "Local references", Icon: Users },
  { label: "Partnerships", Icon: Handshake },
  { label: "A clear India commitment", Icon: Flag },
];

type Chip = { label: string; Icon: typeof Cog };
type Props = {
  heading: string;
  body: string[];
  background?: "bg" | "alt";
  eyebrow?: string;
  sectorsLabel?: string;
  sectorsTitle?: string;
  sectors?: Chip[];
  credLabel?: string;
  credTitle?: string;
  credibility?: Chip[];
  avoid?: string;
  flowFrom?: string;
  flowTo?: string;
};

export function NorthAmericaCanada({
  heading,
  body,
  background = "bg",
  eyebrow = "Canada → India",
  sectorsLabel = "Where to look",
  sectorsTitle = "Specialized B2B categories",
  sectors: sectorList = SECTORS,
  credLabel = "Lower brand familiarity?",
  credTitle = "Build credibility with",
  credibility: credList = CREDIBILITY,
  avoid = "Country-of-origin positioning",
  flowFrom = "Canadian expertise",
  flowTo = "A specific Indian buyer problem",
}: Props) {
  // shortcut: paragraphs in content order = sectors, credibility, goal; recheck if the copy is rewritten.
  const [sectors, credibility, goal, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">{sectorsLabel}</p>
            <h3 className="mb-6 text-xl font-bold">{sectorsTitle}</h3>
            <ul className="mb-6 grid grid-cols-2 gap-3">
              {sectorList.map(({ label, Icon }, i) => (
                <li key={label} className={`flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 ${i === sectorList.length - 1 && sectorList.length % 2 ? "col-span-2" : ""}`}>
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                  <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </li>
              ))}
            </ul>
            {sectors && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(sectors)}</p>}
          </div>

          <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">{credLabel}</p>
            <h3 className="mb-6 text-xl font-bold">{credTitle}</h3>
            <StaggerReveal className="mb-6 grid grid-cols-2 gap-3">
              {credList.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i} className={i === credList.length - 1 && credList.length % 2 ? "col-span-2" : ""}>
                  <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
            {credibility && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(credibility)}</p>}
          </div>
        </div>

        {goal && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
              <div className="flex flex-col gap-3">
                <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-3 py-1 text-xs text-white/50">
                  <X className="h-3 w-3" /> <span className="line-through">{avoid}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <span className="gradient-rule rounded-lg px-3 py-1.5 text-white">{flowFrom}</span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-accent-to)]" />
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-white">
                    <Target className="h-4 w-4 text-[var(--color-accent-to)]" /> {flowTo}
                  </span>
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">The goal</p>
                <p className="text-lg font-medium leading-relaxed text-white">{withLinks(goal)}</p>
              </div>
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

/* Region page: europe "France & Italy → India". Paragraph 2 holds both the expectations and the goal, so split it. */
export function EuropeFranceItaly({ body, ...props }: Props) {
  const [sectors, rest = "", ...extra] = body;
  const [expect, ...goal] = rest.split(/(?<=\.)\s+(?=[A-Z])/);
  return (
    <NorthAmericaCanada
      {...props}
      body={[sectors, expect, goal.join(" "), ...extra]}
      eyebrow="France & Italy → India"
      sectors={[
        { label: "Precision engineering", Icon: Cog },
        { label: "Design-led manufacturing", Icon: Gem },
        { label: "Aerospace-adjacent components", Icon: Plane },
        { label: "Energy infrastructure", Icon: Zap },
        { label: "Selected premium categories", Icon: Layers },
      ]}
      credLabel="Indian buyers still expect"
      credTitle="Credentials plus commercial fit"
      credibility={[
        { label: "Competitive commercial terms", Icon: BadgeIndianRupee },
        { label: "Local service support", Icon: Wrench },
      ]}
      avoid="Credentials on their own"
      flowFrom="Technical or design credentials"
      flowTo="A clear buyer problem & measurable value"
    />
  );
}

/* Region page: europe "UK → India" */
export function EuropeUk(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="UK → India"
      sectorsLabel="Your head start"
      sectorsTitle="Familiarity that eases first contact"
      sectors={[
        { label: "Shared business language", Icon: MessagesSquare },
        { label: "Established commercial links", Icon: Link2 },
        { label: "Manufacturing & industrial familiarity", Icon: Factory },
      ]}
      credLabel="Still required"
      credTitle="India-specific groundwork"
      credibility={[
        { label: "India-specific research", Icon: Search },
        { label: "Target-account selection", Icon: Crosshair },
        { label: "Pricing", Icon: BadgeIndianRupee },
        { label: "Relationship development", Icon: Handshake },
      ]}
      avoid="Cultural or language comfort"
      flowFrom="Familiarity"
      flowTo="A repeatable sales process"
    />
  );
}

/* Region page: europe "Germany → India" */
export function EuropeGermany(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="Germany → India"
      sectorsLabel="Established presence in"
      sectorsTitle="Credibility with technical buyers"
      sectors={[
        { label: "Automotive", Icon: Car },
        { label: "Engineering", Icon: HardHat },
        { label: "Industrial", Icon: Cog },
        { label: "Manufacturing-related", Icon: Factory },
      ]}
      credLabel="Strengthen it with"
      credTitle="Proof buyers can check"
      credibility={[
        { label: "Complete technical documentation", Icon: ClipboardCheck },
        { label: "Relevant certifications", Icon: Award },
        { label: "Reliable after-sales service", Icon: Headphones },
        { label: "A clear local contact structure", Icon: Contact },
      ]}
      avoid="Reputation as a substitute for local execution"
      flowFrom="German engineering reputation"
      flowTo="An entry advantage, backed by local execution"
    />
  );
}

/* Region page: asia-pacific "Australia & Singapore → India" (two paragraphs, so no goal banner) */
export function AsiaPacificAusSg(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="Australia & Singapore → India"
      sectorsLabel="Where to look"
      sectorsTitle="Australian sectors & Singapore strengths"
      sectors={[
        { label: "Manufacturing", Icon: Factory },
        { label: "Engineering", Icon: HardHat },
        { label: "Automotive", Icon: Car },
        { label: "B2B (Singapore)", Icon: Briefcase },
        { label: "Regional business operations (Singapore)", Icon: Globe2 },
      ]}
      credLabel="Time-zone overlap & practical travel"
      credTitle="Hands-on help most in"
      credibility={[
        { label: "Customer validation", Icon: Users },
        { label: "Partner development", Icon: Handshake },
        { label: "Early sales execution", Icon: Target },
      ]}
    />
  );
}

/* Region page: asia-pacific "South Korea → India" (two paragraphs, so no goal banner) */
export function AsiaPacificKorea(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="South Korea → India"
      sectorsLabel="Established positions in"
      sectorsTitle="Electronics, automotive & beyond"
      sectors={[
        { label: "Electronics", Icon: Cpu },
        { label: "Automotive", Icon: Car },
        { label: "Industrial automation", Icon: Cog },
        { label: "Infrastructure", Icon: Landmark },
      ]}
      credLabel="Speed helps, but buyers still expect"
      credTitle="Strong local support"
      credibility={[
        { label: "Reliable local service", Icon: Wrench },
        { label: "Technical support", Icon: Headphones },
        { label: "After-sales responsiveness", Icon: Zap },
      ]}
    />
  );
}

/* Region page: asia-pacific "Japan → India" */
export function AsiaPacificJapan(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="Japan → India"
      sectorsLabel="Established presence in"
      sectorsTitle="Known for quality, reliability & durability"
      sectors={[
        { label: "Infrastructure", Icon: Landmark },
        { label: "Automotive manufacturing", Icon: Car },
        { label: "Other industrial sectors", Icon: Factory },
      ]}
      credLabel="The commercial challenge"
      credTitle="Keep these moving at India's pace"
      credibility={[
        { label: "Internal decision-making", Icon: UserCheck },
        { label: "Relationship development", Icon: HeartHandshake },
        { label: "Quoting", Icon: FileText },
        { label: "Follow-up", Icon: MailCheck },
      ]}
      avoid="A slow local commercial process"
      flowFrom="Relationship-led selling"
      flowTo="A faster, more responsive local process"
    />
  );
}

/* Region page: middle-east "Saudi Arabia → India". One paragraph: sentence 1 = themes, sentence 2 = what to plan around. */
export function MiddleEastSaudi({ body, ...props }: Props) {
  const [themes, ...plan] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);
  return (
    <NorthAmericaCanada
      {...props}
      body={[themes, plan.join(" ")]}
      eyebrow="Saudi Arabia → India"
      sectorsLabel="Particularly relevant to"
      sectorsTitle="Large-scale investment themes"
      sectors={[
        { label: "Energy", Icon: Fuel },
        { label: "Manufacturing", Icon: Factory },
        { label: "Textile", Icon: Shirt },
        { label: "Other large-scale investment", Icon: Landmark },
      ]}
      credLabel="Plan around"
      credTitle="Longer, relationship-led deals"
      credibility={[
        { label: "Longer project cycles", Icon: Hourglass },
        { label: "Strategic counterparties", Icon: Users },
        { label: "Regulatory requirements", Icon: Scale },
        { label: "Strong local relationships", Icon: Handshake },
      ]}
    />
  );
}

/* Region page: middle-east "UAE → India" (two paragraphs, so no goal banner) */
export function MiddleEastUae(props: Props) {
  return (
    <NorthAmericaCanada
      {...props}
      eyebrow="UAE → India"
      sectorsLabel="Your head start"
      sectorsTitle="Strong links, clear openings"
      sectors={[
        { label: "Strong commercial links", Icon: Link2 },
        { label: "Large Indian business community", Icon: Users },
        { label: "Infrastructure", Icon: Landmark },
        { label: "Renewable energy", Icon: Sun },
      ]}
      credLabel="Start with your role"
      credTitle="Which one are you?"
      credibility={[
        { label: "Investor", Icon: BadgeIndianRupee },
        { label: "Technology provider", Icon: Cpu },
        { label: "Service company", Icon: Briefcase },
        { label: "Trading business", Icon: Ship },
        { label: "Developer", Icon: HardHat },
        { label: "Strategic partner", Icon: Handshake },
      ]}
    />
  );
}
