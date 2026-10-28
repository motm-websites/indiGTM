import { ArrowRight, Building2, Clock, Crosshair, Factory, Gauge, MapPin, Swords, Trophy } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

export type IcpPanel = {
  step: string;
  title: string;
  noteLabel?: string;
  criteria: { label: string; Icon: typeof Building2 }[];
};

// One panel per paragraph; criteria restate what the copy already lists. Defaults are the GTM page's.
const DEFAULT_PANELS: IcpPanel[] = [
  {
    step: "Define",
    title: "Your India ICP",
    criteria: [
      { label: "Company size", Icon: Building2 },
      { label: "Regional concentration", Icon: MapPin },
      { label: "Industry sub-segment", Icon: Factory },
      { label: "Buying maturity", Icon: Gauge },
    ],
  },
  {
    step: "Prioritise",
    title: "The right segments",
    criteria: [
      { label: "Reachability", Icon: Crosshair },
      { label: "Deal size", Icon: Trophy },
      { label: "Competitive intensity", Icon: Swords },
      { label: "Sales-cycle length", Icon: Clock },
    ],
  },
];

export function IcpSegmentation({
  heading,
  body,
  eyebrow = "Who to sell to first",
  panels = DEFAULT_PANELS,
  background = "bg",
}: {
  heading: string;
  body: string[];
  eyebrow?: string;
  panels?: IcpPanel[];
  background?: "bg" | "alt";
}) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal className="relative grid gap-6 lg:grid-cols-2 lg:gap-10">
          {body.map((paragraph, i) => {
            const panel = panels[i];
            // First sentence = what we do; the rest goes in the note.
            const [what, ...why] = paragraph.split(/(?<=\.)\s+(?=[A-Z])/);
            return (
              <StaggerItem key={i} index={i} className="relative">
                {i === 1 && (
                  <span
                    className="gradient-rule absolute -left-[2.15rem] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg lg:flex"
                    aria-hidden
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
                <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="tabular-nums gradient-text text-4xl font-bold leading-none">{String(i + 1).padStart(2, "0")}</span>
                    {panel && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">{panel.step}</p>
                        <h3 className="text-xl font-bold">{panel.title}</h3>
                      </div>
                    )}
                  </div>

                  {panel && (
                    <ul className="mb-6 grid grid-cols-2 gap-3">
                      {panel.criteria.map(({ label, Icon }) => (
                        <li
                          key={label}
                          className="group flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 transition-colors hover:border-[var(--color-accent-solid)]/30"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mb-6 leading-relaxed text-[var(--color-body)]">{what}</p>

                  {why.length > 0 && (
                    <div className="mt-auto border-l-2 border-[var(--color-accent-solid)] pl-4">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heading)]">{panel?.noteLabel ?? "Why it matters"}</p>
                      <p className="text-sm leading-relaxed text-[var(--color-body)]">{why.join(" ")}</p>
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
