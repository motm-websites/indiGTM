import { Award, BadgeIndianRupee, BookCheck, Building2, Factory, Globe2, HelpCircle, MapPin, Trophy, UserCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the competitor types, strengths and questions named in the copy.
const RIVALS = [
  {
    label: "Domestic engineering firms & EPC contractors",
    Icon: Factory,
    strengths: [
      { label: "Cost", Icon: BadgeIndianRupee },
      { label: "Local familiarity", Icon: MapPin },
    ],
  },
  {
    label: "International firms with India offices",
    Icon: Globe2,
    strengths: [
      { label: "Technical reputation", Icon: Award },
      { label: "Project track record", Icon: Trophy },
    ],
  },
];
const QUESTIONS = [
  { label: "Who will deliver the work locally?", Icon: UserCheck },
  { label: "How will Indian standards and project requirements be handled?", Icon: BookCheck },
];

export function EngineeringCompetition({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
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

        <StaggerReveal className="grid gap-6 lg:grid-cols-3">
          {RIVALS.map(({ label, Icon, strengths }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-bg)] text-[var(--color-body)]">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Competitor {i + 1}</p>
                <h3 className="mb-6 text-lg font-bold leading-snug">{label}</h3>
                <p className="mb-3 mt-auto text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-body)]">Competes on</p>
                <ul className="flex flex-col gap-2">
                  {strengths.map(({ label: s, Icon: SIcon }) => (
                    <li key={s} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 text-sm font-medium text-[var(--color-heading)]">
                      <SIcon className="h-4 w-4 text-[var(--color-accent-solid)]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}

          <StaggerItem index={2}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white shadow-[0_30px_70px_-30px_rgba(205,62,45,0.55)]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
              <span className="gradient-rule relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg">
                <Building2 className="h-6 w-6" />
              </span>
              <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">You, as a new entrant</p>
              <h3 className="relative mb-6 text-lg font-bold leading-snug !text-white">Need a credible answer to</h3>
              <ul className="relative flex flex-col gap-2">
                {QUESTIONS.map(({ label, Icon }) => (
                  <li key={label} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 text-sm font-medium text-white">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                    {label}
                  </li>
                ))}
              </ul>
              <HelpCircle className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-white/[0.04]" aria-hidden />
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
