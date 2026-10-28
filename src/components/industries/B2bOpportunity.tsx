import { Building2, Factory, Landmark, Lightbulb, Store, Target, Zap } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Tags restate what the copy already names.
const BUYERS = [
  { label: "Large enterprises", Icon: Building2 },
  { label: "Mid-market manufacturers", Icon: Factory },
  { label: "Growing SMEs", Icon: Store },
];
const SPEND = ["Software", "Industrial inputs", "Professional services", "Capital equipment"];
const GAPS = ["Capability", "Compliance", "Performance", "Cost-efficiency"];
const EDGE = ["Specialization", "Technology", "Technical expertise", "Service quality"];

function Tags({ items, accent = false }: { items: string[]; accent?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            accent
              ? "bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]"
              : "border border-black/5 bg-[var(--color-bg)] text-[var(--color-heading)]"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function B2bOpportunity({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraphs in content order = market, where to win, GeM, takeaway; recheck if the copy is rewritten.
  const [market, win, gem, takeaway] = body;
  const takeawayText = takeaway?.replace(/^user takeaway:\s*/i, "");

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The opportunity</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal className="grid gap-6 lg:grid-cols-2">
          <StaggerItem index={0}>
            <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Who&apos;s buying</p>
              <h3 className="mb-5 text-xl font-bold">A broad, growing customer base</h3>
              <div className="mb-5 grid grid-cols-3 gap-2">
                {BUYERS.map(({ label, Icon }) => (
                  <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 text-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                  </div>
                ))}
              </div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-body)]">Spending more on</p>
              <div className="mb-5">
                <Tags items={SPEND} />
              </div>
              {market && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(market)}</p>}
            </div>
          </StaggerItem>

          <StaggerItem index={1}>
            <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Where you can win</p>
              <h3 className="mb-5 text-xl font-bold">Solve a gap local suppliers don&apos;t</h3>
              <div className="mb-4 flex items-start gap-3">
                <Target className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-body)]">Buyer gaps</p>
                  <Tags items={GAPS} />
                </div>
              </div>
              <div className="mb-5 flex items-start gap-3">
                <Zap className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-body)]">Your edge</p>
                  <Tags items={EDGE} accent />
                </div>
              </div>
              {win && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(win)}</p>}
            </div>
          </StaggerItem>

          {gem && (
            <StaggerItem index={2}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-bg)] text-[var(--color-accent-solid)]">
                  <Landmark className="h-6 w-6" />
                </span>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Also consider</p>
                  <h3 className="mb-2 text-lg font-bold">Government procurement (GeM)</h3>
                  <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(gem)}</p>
                </div>
              </div>
            </StaggerItem>
          )}

          {takeawayText && (
            <StaggerItem index={3}>
              <div className="relative flex h-full items-start gap-4 overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-8">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-3xl"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                  aria-hidden
                />
                <span className="gradient-rule relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg">
                  <Lightbulb className="h-6 w-6" />
                </span>
                <div className="relative">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Key takeaway</p>
                  <p className="text-lg font-semibold leading-snug text-white">{withLinks(takeawayText)}</p>
                </div>
              </div>
            </StaggerItem>
          )}
        </StaggerReveal>

        {/* Keep any extra paragraphs added to the content later */}
        {body.slice(4).map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}
