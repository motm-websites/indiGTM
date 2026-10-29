import { Briefcase, Building2, Car, Cog, Cpu, Factory, Globe2, HardHat, Handshake, MessagesSquare, Network, Scale } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const TAILWINDS = [
  { label: "Established US & Canada–India commercial ties", Icon: Handshake },
  { label: "A growing base of North American businesses in India", Icon: Building2 },
  { label: "Fewer barriers to first conversations", Icon: MessagesSquare },
];
const COMPARED_WITH = [
  { label: "Established global suppliers", Icon: Globe2 },
  { label: "Capable Indian alternatives", Icon: Factory },
];

type Chip = { label: string; Icon: typeof Scale };
type Props = {
  heading: string;
  body: string[];
  background?: "bg" | "alt";
  tailwindsLabel?: string;
  tailwinds?: Chip[];
  compareLabel?: string;
  comparedWith?: Chip[];
};

export function NorthAmericaFamiliarity({
  heading,
  body,
  background = "bg",
  tailwindsLabel = "Works in your favour",
  tailwinds = TAILWINDS,
  compareLabel = "Buyers will compare you with",
  comparedWith = COMPARED_WITH,
}: Props) {
  // shortcut: paragraph 1 = the upside, paragraph 2 = the caveat; recheck if the copy is rewritten.
  const [upside, caveat, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">Trade ties</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">{tailwindsLabel}</p>
        <StaggerReveal className="mb-6 grid gap-4 sm:grid-cols-3">
          {tailwinds.map(({ label, Icon }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-black/5 bg-[var(--color-card)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[var(--color-heading)]">{label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
        {upside && <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[var(--color-body)]">{withLinks(upside)}</p>}

        {caveat && (
          <>
            <div className="my-10 flex items-center gap-4" aria-hidden>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--color-accent-solid)]/40" />
              <span className="gradient-rule rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg">However</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--color-accent-solid)]/40" />
            </div>

            <div className="grid gap-6 rounded-3xl border border-dashed border-black/15 bg-[var(--color-card)]/60 p-7 sm:p-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
              <div>
                <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">
                  <Scale className="h-4 w-4 text-[var(--color-accent-solid)]" /> {compareLabel}
                </p>
                <ul className="flex flex-col gap-3">
                  {comparedWith.map(({ label, Icon }) => (
                    <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                      <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                      <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="leading-relaxed text-[var(--color-body)]">{withLinks(caveat)}</p>
            </div>
          </>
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

/* Region page: europe "Trade & Existing Market Presence" — sectors and competitors named in that copy */
export function EuropeFamiliarity(props: Props) {
  return (
    <NorthAmericaFamiliarity
      {...props}
      tailwindsLabel="Europeans already operate in"
      tailwinds={[
        { label: "Automotive", Icon: Car },
        { label: "Engineering", Icon: HardHat },
        { label: "Industrial", Icon: Cog },
        { label: "Manufacturing", Icon: Factory },
        { label: "Technology", Icon: Cpu },
        { label: "Services", Icon: Briefcase },
      ]}
      compareLabel="Already in the market"
      comparedWith={[{ label: "Established European competitors with strong local networks", Icon: Network }]}
    />
  );
}
