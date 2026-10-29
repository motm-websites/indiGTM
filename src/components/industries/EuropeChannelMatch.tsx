import { ArrowRight, Briefcase, Building2, Factory, GitBranch, Handshake, Layers, MapPin, ShieldCheck, Users, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const MATCHES = [
  { business: "Industrial manufacturers", BizIcon: Factory, channel: "Distributors or partners with technical-service capability", ChIcon: Handshake },
  { business: "Professional services & some technology", BizIcon: Briefcase, channel: "Direct sales supported by local representation", ChIcon: Building2 },
];
const FACTORS = [
  { label: "Customer type", Icon: Users },
  { label: "Geography", Icon: MapPin },
  { label: "Deal complexity", Icon: Layers },
  { label: "Service requirements", Icon: Wrench },
  { label: "Level of control", Icon: ShieldCheck },
];

export function EuropeChannelMatch({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraph 1 = business-to-channel matches, paragraph 2 = deciding factors; recheck if the copy is rewritten.
  const [matches, factors, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Channel model</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Often a good match</p>
        <StaggerReveal className="mb-6 flex flex-col gap-4">
          {MATCHES.map(({ business, BizIcon, channel, ChIcon }, i) => (
            <StaggerItem key={business} index={i}>
              <div className="grid items-center gap-4 rounded-3xl border border-black/5 bg-[var(--color-card)] p-5 shadow-sm sm:p-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.3fr)]">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-alt)] text-[var(--color-accent-solid)]">
                    <BizIcon className="h-6 w-6" />
                  </span>
                  <span className="font-bold leading-snug text-[var(--color-heading)]">{business}</span>
                </div>
                <span className="gradient-rule mx-auto hidden h-9 w-9 items-center justify-center rounded-full text-white shadow-md md:flex" aria-hidden>
                  <ArrowRight className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-accent-solid)]/20 bg-[var(--color-accent-solid)]/[0.06] p-4">
                  <ChIcon className="h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" />
                  <span className="text-sm font-semibold leading-snug text-[var(--color-heading)]">{channel}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
        {matches && <p className="mx-auto mb-10 max-w-3xl text-center text-sm leading-relaxed text-[var(--color-body)]">{withLinks(matches)}</p>}

        {factors && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <p className="relative mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">
              <GitBranch className="h-4 w-4" /> Before you choose
            </p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">Evaluate these first</h3>
            <ul className="relative mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {FACTORS.map(({ label, Icon }, i) => (
                <li key={label} className={`flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90 ${i === FACTORS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                  {label}
                </li>
              ))}
            </ul>
            <p className="relative max-w-3xl text-sm leading-relaxed text-white/65">{withLinks(factors)}</p>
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
