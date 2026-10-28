import { ArrowRight, Network, Rocket, Workflow, Check } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// One card per sentence, in content order; tags restate options already named in the copy.
const PILLARS = [
  { title: "Channel mix", Icon: Network, tags: ["Direct", "Distributors", "Sales representation", "Hybrid"] },
  { title: "Sales motion", Icon: Workflow, tags: ["Inside sales", "Field sales", "Distributor-led", "Hybrid"] },
  { title: "90-day launch plan", Icon: Rocket, tags: ["Priority accounts", "First campaigns", "Channel activation", "Milestones"] },
];

export function GtmLaunchPlan({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: splits copy on sentence ends; if the copy is rewritten, check the cards still line up.
  const sentences = body.flatMap((p) => p.split(/(?<=\.)\s+(?=[A-Z])/));
  const bridge = sentences.length > PILLARS.length ? sentences[sentences.length - 1] : undefined;
  const cards = bridge ? sentences.slice(0, -1) : sentences;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">From plan to market</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="relative">
          {/* Connector line behind the step badges on desktop */}
          <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-accent-solid)]/40 to-transparent lg:block" aria-hidden />

          <StaggerReveal className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {cards.map((text, i) => {
              const pillar = PILLARS[i];
              const Icon = pillar?.Icon ?? Check;
              return (
                <StaggerItem key={i} index={i}>
                  <div className="flex h-full flex-col items-center text-center lg:items-stretch lg:text-left">
                    <span className="gradient-rule relative z-10 mb-6 flex h-14 w-14 items-center justify-center self-center rounded-2xl text-white shadow-[0_12px_30px_-10px_rgba(205,62,45,0.6)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="group flex flex-1 flex-col rounded-2xl border border-black/5 bg-[var(--color-card)] p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                        Step {i + 1}
                      </p>
                      {pillar && <h3 className="mb-4 text-xl font-bold">{pillar.title}</h3>}
                      {pillar && (
                        <ul className="mb-5 flex flex-wrap gap-2">
                          {pillar.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-black/5 bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-heading)]"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="text-sm leading-relaxed text-[var(--color-body)]">{text}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>

        {bridge && (
          <div className="relative mt-10 flex flex-col items-center gap-4 overflow-hidden rounded-2xl bg-[var(--color-dark)] px-7 py-6 text-center sm:flex-row sm:text-left">
            <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
              <ArrowRight className="h-5 w-5 text-[var(--color-accent-to)]" />
            </span>
            <p className="font-medium leading-relaxed text-white">{bridge}</p>
          </div>
        )}
      </div>
    </section>
  );
}
