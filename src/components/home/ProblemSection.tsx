import Link from "next/link";
import { ArrowRight, Check, Compass, Minus } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { problemSection, questionsSection } from "@/content/homepage";

// Two stacked sections: the problem (dark band), then the questions we answer (card grid).
export function ProblemSection() {
  const [lead, ...rest] = problemSection.body;
  const closing = rest[rest.length - 1];
  const middle = rest.slice(0, -1);
  const { presence, customers } = problemSection.contrast;
  const { cta } = questionsSection;

  return (
    <>
      <section id="real-problem" className="dark-moment-block relative scroll-mt-24 overflow-hidden bg-[var(--color-dark)] px-6 py-24 md:py-32">
        <div className="absolute inset-0 blueprint-grid" aria-hidden="true" />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle at 50% 0%, rgba(226,108,73,0.18) 0%, rgba(14,14,14,0) 60%)" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow mb-4">{problemSection.eyebrow}</p>
            <MaskedHeading
              text={problemSection.heading}
              as="h2"
              className="mb-6 text-3xl font-bold sm:text-4xl"
              gradientWords={["Winning"]}
            />
            <p className="text-lg leading-relaxed sm:text-xl">{lead}</p>
          </div>

          {/* Presence vs customers, restating the lead paragraph. */}
          <div className="mb-14 grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] !text-white/50">{presence.label}</h3>
              <ul className="space-y-3">
                {presence.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-lg text-white/60">
                    <Minus className="h-5 w-5 shrink-0 text-white/30" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <span
              className="mx-auto flex h-12 w-12 items-center justify-center self-center rounded-full border border-white/15 bg-[var(--color-dark)] text-[var(--color-accent-to)]"
              aria-hidden="true"
            >
              <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
            </span>
            <div className="rounded-3xl border border-[var(--color-accent-solid)]/40 bg-gradient-to-br from-[rgba(205,62,45,0.25)] to-transparent p-7 shadow-[0_0_48px_-16px_var(--color-accent-solid)]">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] !text-[var(--color-accent-to)]">{customers.label}</h3>
              <ul className="space-y-3">
                {customers.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-lg font-medium text-white">
                    <Check className="h-5 w-5 shrink-0 text-[var(--color-accent-to)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            {middle.map((para) => (
              <p key={para} className="mb-8 text-lg leading-relaxed">
                {para}
              </p>
            ))}
            <p className="inline-block rounded-2xl border border-[var(--color-accent-solid)]/40 bg-white/[0.04] px-6 py-4 text-lg font-semibold leading-relaxed !text-white">
              {closing}
            </p>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <MaskedHeading
              text={questionsSection.heading}
              as="h2"
              className="mb-5 text-3xl font-bold sm:text-4xl"
              gradientWords={["Questions"]}
            />
            <p className="text-lg leading-relaxed text-[var(--color-body)]">{questionsSection.intro}</p>
          </div>

          <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {questionsSection.items.map((item, i) => (
              <StaggerItem key={item.question} index={i}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-[var(--color-card)] shadow-[0_12px_32px_-24px_rgba(0,0,0,0.3)] motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1 hover:border-[var(--color-accent-solid)]/30 hover:shadow-[0_24px_48px_-24px_rgba(205,62,45,0.35)]">
                  {/* Accent bar that sweeps in on hover. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 gradient-rule motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-x-100"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-5 flex items-center gap-3" aria-hidden="true">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(205,62,45,0.08)] font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                        Q
                      </span>
                      <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-[var(--color-body)]/45">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mb-4 text-base font-semibold leading-snug text-[var(--color-heading)] sm:text-lg">{item.question}</h3>
                    <p className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-body)]">
                      <span aria-hidden="true" className="font-[family-name:var(--font-heading)] font-bold text-[var(--color-accent-solid)]">
                        A
                      </span>
                      {item.answer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] bg-[var(--color-alt)]/60 px-6 py-4">
                    <Link
                      href={item.link.href}
                      // after: stretches the click target over the whole card.
                      className="text-sm font-semibold leading-snug text-[var(--color-heading)] outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-accent-solid)] group-hover:text-[var(--color-accent-solid)]"
                    >
                      {item.link.label}
                    </Link>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent-solid)]/30 text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:border-transparent group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}

            {/* Eighth tile completes the 4-column grid and routes undecided visitors to the assessment. */}
            <StaggerItem index={questionsSection.items.length}>
              <div className="dark-moment-block group relative flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--color-dark)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-1">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                  aria-hidden="true"
                />
                <div className="relative flex flex-1 flex-col p-6">
                  <span
                    aria-hidden="true"
                    className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white"
                  >
                    <Compass className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-4 text-base font-semibold leading-snug sm:text-lg">{cta.title}</h3>
                  <p className="text-sm leading-relaxed">{cta.text}</p>
                </div>
                <div className="relative flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
                  <Link
                    href={cta.href}
                    className="text-sm font-semibold leading-snug text-[var(--color-accent-to)] outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-accent-to)]"
                  >
                    {cta.label}
                  </Link>
                  <span aria-hidden="true" className="gradient-rule flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
