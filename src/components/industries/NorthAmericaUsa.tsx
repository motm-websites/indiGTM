import { Building2, Calculator, Check, Handshake, MapPin, Monitor, Puzzle, Swords, Users, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";
import { SECTORS } from "@/components/industries/NorthAmericaCanada";

// Labels restate what the copy already names.
const SEGMENT_CRITERIA = [
  { label: "Product-market fit", Icon: Puzzle },
  { label: "Competition", Icon: Swords },
  { label: "Buyer access", Icon: Users },
  { label: "Commercial economics", Icon: Calculator },
  { label: "Local support needs", Icon: MapPin },
];
const CHALLENGE = ["Pricing & packaging for Indian buying conditions", "Local relationship-building", "Sustained follow-up"];
const COVERAGE = [
  { model: "Remote-only", fit: "Selected lower-complexity opportunities", Icon: Monitor },
  { model: "Local commercial coverage", fit: "Strategic accounts", Icon: Building2 },
];

export function NorthAmericaUsa({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraphs in content order = segment choice, strengths, challenge, coverage; recheck if the copy is rewritten.
  const [segment, strengths, challenge, coverage, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">USA → India</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Choosing the segment */}
        <div className="mb-6 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Pick the segment on</p>
              <h3 className="text-xl font-bold">Fit, not market size</h3>
            </div>
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-black/10 px-3 py-1 text-xs text-[var(--color-body)] md:self-auto">
              <X className="h-3 w-3" /> <span className="line-through">Market size alone</span>
            </p>
          </div>
          <StaggerReveal className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SEGMENT_CRITERIA.map(({ label, Icon }, i) => (
              <StaggerItem key={label} index={i} className={i === SEGMENT_CRITERIA.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                  <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
          {segment && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(segment)}</p>}
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          {/* Strengths */}
          <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Well positioned in</p>
            <h3 className="mb-6 text-xl font-bold">Specialized B2B categories</h3>
            <ul className="mb-6 grid grid-cols-2 gap-3">
              {SECTORS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                  <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </li>
              ))}
            </ul>
            {strengths && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(strengths)}</p>}
          </div>

          {/* The challenge */}
          <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">The challenge</p>
            <h3 className="mb-6 text-xl font-bold">Familiarity → an India proposition</h3>
            <ul className="mb-6 flex flex-col gap-2">
              {CHALLENGE.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-heading)]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            {challenge && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(challenge)}</p>}
          </div>
        </div>

        {/* Sales coverage */}
        {coverage && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
              <div className="grid gap-3 sm:grid-cols-2">
                {COVERAGE.map(({ model, fit, Icon }, i) => (
                  <div
                    key={model}
                    className={`rounded-2xl p-5 ${i === COVERAGE.length - 1 ? "border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/15" : "border border-white/10 bg-white/[0.05]"}`}
                  >
                    <Icon className="mb-3 h-5 w-5 text-[var(--color-accent-to)]" />
                    <p className="mb-1 font-bold text-white">{model}</p>
                    <p className="flex items-center gap-1.5 text-sm text-white/65">
                      <Handshake className="h-3.5 w-3.5 shrink-0" aria-hidden /> {fit}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Sales coverage</p>
                <p className="text-lg font-medium leading-relaxed text-white">{withLinks(coverage)}</p>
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
