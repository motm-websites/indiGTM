import Link from "next/link";
import { ArrowRight, BarChart3, Compass, Handshake, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { pillarsOverview } from "@/content/homepage";

// Decorative, one per pillarsOverview item in order.
const icons = [BarChart3, Compass, Handshake, TrendingUp];

export function PillarsSection() {
  // shortcut: intro = one sentence, then short outcome fragments ("Market clarity. Right buyers. …"); one outcome per pillar, the last is the result. Recheck if the intro is rewritten.
  const [lead, ...fragments] = pillarsOverview.intro.split(/(?<=\.)\s+/);
  const outcomes = fragments.map((f) => f.replace(/\.$/, ""));
  const result = outcomes.length > pillarsOverview.items.length ? outcomes[outcomes.length - 1] : undefined;

  return (
    <section id="services" className="section-alt px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow mb-4">{pillarsOverview.eyebrow}</p>
            <MaskedHeading text={pillarsOverview.heading} as="h2" className="text-3xl font-bold sm:text-4xl" gradientWords={["India"]} />
          </div>
          <p className="text-lg leading-relaxed text-[var(--color-body)]">{lead}</p>
        </div>

        <div className="relative">
          {/* Journey line linking the four step markers on desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 rounded-full lg:block" style={{ backgroundImage: "var(--gradient-accent)", opacity: 0.35 }} aria-hidden />

          <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillarsOverview.items.map((item, i) => {
              const Icon = icons[i] ?? Compass;
              return (
                <StaggerItem key={item.title} index={i}>
                  <div className="flex h-full flex-col">
                    <span
                      aria-hidden="true"
                      className="tabular-nums relative z-10 mx-auto mb-5 hidden h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--color-alt)] bg-[var(--color-card)] text-sm font-bold text-[var(--color-accent-solid)] shadow-md lg:flex"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="group relative flex flex-1 flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-[var(--color-card)] p-7 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.25)] motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1 hover:bg-[var(--color-dark)] hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]">
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 gradient-rule" />
                      <div className="mb-6 flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_24px_-12px_var(--color-accent-solid)]"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <span aria-hidden="true" className="tabular-nums text-sm font-semibold text-black/20 motion-safe:transition-colors group-hover:text-white/30 lg:hidden">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      {outcomes[i] && (
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:text-[var(--color-accent-to)]">
                          {outcomes[i]}
                        </p>
                      )}
                      <h3 className="mb-3 text-lg font-bold leading-snug motion-safe:transition-colors group-hover:text-white!">{item.title}</h3>
                      <p className="mb-6 text-sm leading-relaxed text-[var(--color-body)] motion-safe:transition-colors group-hover:text-white/70">{item.description}</p>
                      <Link
                        href={item.href}
                        // after: stretches the click target over the whole card.
                        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)] outline-none after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:text-white"
                      >
                        <span aria-hidden="true">Explore</span>
                        <span className="sr-only">Learn more about {item.title}</span>
                        <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>

        {result && (
          <div className="relative mt-10 overflow-hidden rounded-3xl bg-[var(--color-dark)] px-7 py-6 text-white sm:px-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium text-white/70">
                {outcomes.slice(0, -1).map((o, i) => (
                  <li key={o} className="flex items-center gap-2">
                    {o}
                    {i < outcomes.length - 2 && <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent-to)]" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
              <p className="gradient-rule inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.7)] sm:self-auto">
                <TrendingUp className="h-4 w-4" aria-hidden="true" /> {result}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
