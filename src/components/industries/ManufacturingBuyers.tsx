import { BadgeIndianRupee, Calculator, ChevronRight, ClipboardList, Cog, Headphones, MapPin, ShieldCheck, Wallet } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the buyer traits, criteria and stakeholders named in the copy.
const CRITERIA = [
  { label: "Total cost of ownership", Icon: Calculator },
  { label: "Reliability", Icon: ShieldCheck },
  { label: "After-sales support", Icon: Headphones },
  { label: "Local service availability", Icon: MapPin },
];
const STAKEHOLDERS = [
  { label: "Technical teams", Icon: Cog },
  { label: "Procurement", Icon: ClipboardList },
  { label: "Finance", Icon: Wallet },
];

export function ManufacturingBuyers({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = buyer profile, 2 = criteria, 3+ = stakeholders; recheck if the copy is rewritten.
  const [profile, criteria, ...committee] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow mb-4">The buying process</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {profile && <p className="text-lg leading-relaxed text-[var(--color-body)]">{withLinks(profile)}</p>}
        </div>

        {/* Price-conscious, not price-driven */}
        <div className="mb-6 grid items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-black/15 bg-[var(--color-card)]/60 p-7 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/5 text-[var(--color-body)]">
              <BadgeIndianRupee className="h-6 w-6" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Price matters</p>
            <p className="font-semibold text-[var(--color-body)]">…but it&apos;s not the only thing</p>
          </div>
          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-8">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What also decides it</p>
            <h3 className="mb-5 text-lg font-bold">Especially for capital equipment</h3>
            <StaggerReveal className="mb-5 grid grid-cols-2 gap-3">
              {CRITERIA.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3.5 transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold leading-tight text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
            {criteria && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(criteria)}</p>}
          </div>
        </div>

        {/* Multi-stage, multi-stakeholder */}
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Who signs off</p>
              <h3 className="mb-3 text-xl font-bold !text-white">A multi-stage process</h3>
              {committee.length > 0 && <p className="text-sm leading-relaxed text-white/60">{withLinks(committee.join(" "))}</p>}
            </div>
            <ol className="flex flex-wrap items-center gap-2">
              {STAKEHOLDERS.map(({ label, Icon }, i) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 font-semibold text-white">
                    <span className="gradient-rule flex h-8 w-8 items-center justify-center rounded-lg text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    {label}
                  </span>
                  {i < STAKEHOLDERS.length - 1 && <ChevronRight className="h-4 w-4 text-white/30" aria-hidden />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
