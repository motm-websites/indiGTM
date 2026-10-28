import { AlertTriangle, BadgeIndianRupee, Factory, Globe2, Headphones, Plane, Sparkles, Target, Truck, Warehouse } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the three supplier positions and their strengths/weakness named in the copy.
const POSITIONS = [
  {
    tag: "Competitor",
    title: "Domestic suppliers",
    Icon: Factory,
    points: [
      { label: "Price", Icon: BadgeIndianRupee },
      { label: "Delivery speed", Icon: Truck },
    ],
    tone: "plain" as const,
  },
  {
    tag: "Aim here",
    title: "International, with local stock & service",
    Icon: Globe2,
    points: [
      { label: "Technical quality", Icon: Sparkles },
      { label: "Local availability", Icon: Warehouse },
    ],
    tone: "best" as const,
  },
  {
    tag: "Disadvantage",
    title: "Remote export only",
    Icon: Plane,
    points: [{ label: "No local stock or service", Icon: AlertTriangle }],
    tone: "weak" as const,
  },
];

export function IndustrialCompetition({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Who you&apos;re up against</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {withLinks(p)}
            </p>
          ))}
        </div>

        <StaggerReveal className="mb-6 grid items-stretch gap-6 lg:grid-cols-3">
          {POSITIONS.map(({ tag, title, Icon, points, tone }, i) => (
            <StaggerItem key={title} index={i}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-[1.5px] ${
                  tone === "best" ? "gradient-rule shadow-[0_30px_70px_-30px_rgba(205,62,45,0.55)] lg:-translate-y-3" : "bg-black/5"
                }`}
              >
                <div
                  className={`flex h-full flex-col rounded-[calc(1.5rem-1.5px)] p-7 ${
                    tone === "weak" ? "bg-[var(--color-card)]/70" : "bg-[var(--color-card)]"
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        tone === "best"
                          ? "gradient-rule text-white"
                          : tone === "weak"
                            ? "bg-black/5 text-[var(--color-body)]"
                            : "bg-[var(--color-bg)] text-[var(--color-accent-solid)]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        tone === "best"
                          ? "bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]"
                          : tone === "weak"
                            ? "border border-black/10 text-[var(--color-body)]"
                            : "bg-[var(--color-bg)] text-[var(--color-body)]"
                      }`}
                    >
                      {tone === "best" && <Target className="mr-1 inline h-3 w-3" />}
                      {tag}
                    </span>
                  </div>
                  <h3 className={`mb-5 text-lg font-bold leading-snug ${tone === "weak" ? "text-[var(--color-body)]" : ""}`}>{title}</h3>
                  <ul className="mt-auto flex flex-col gap-2">
                    {points.map(({ label, Icon: PIcon }) => (
                      <li
                        key={label}
                        className={`flex items-center gap-3 rounded-xl p-3 text-sm font-medium ${
                          tone === "weak" ? "border border-dashed border-black/15 text-[var(--color-body)]" : "border border-black/5 bg-[var(--color-alt)] text-[var(--color-heading)]"
                        }`}
                      >
                        <PIcon className={`h-4 w-4 ${tone === "weak" ? "text-[var(--color-body)]" : "text-[var(--color-accent-solid)]"}`} />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <div className="relative overflow-hidden rounded-2xl bg-[var(--color-dark)] px-7 py-6 text-white">
          <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--color-accent-to)]">
              <Headphones className="h-5 w-5" />
            </span>
            <p className="font-semibold text-white">
              Newcomers need a <span className="gradient-text">credible local support proposition</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
