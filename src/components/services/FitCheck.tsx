import { Check, Clock, FlaskConical, Handshake, Users, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Restates the fit / not-fit cases named in the copy.
const GOOD_FIT = [
  { label: "You want to test India before building a team", Icon: FlaskConical },
  { label: "You need help bridging time-zone, language and business-culture gaps", Icon: Clock },
  { label: "Your distributors need closer day-to-day support", Icon: Handshake },
];
const NOT_FIT = { label: "You already have a large, active India team", Icon: Users };

export function FitCheck({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Is it right for you?</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {p}
            </p>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-heading)]">
              <span className="gradient-rule flex h-6 w-6 items-center justify-center rounded-full text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              A good fit if
            </p>
            <StaggerReveal className="grid gap-4 sm:grid-cols-3">
              {GOOD_FIT.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex h-full flex-col gap-4 rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="font-semibold leading-snug text-[var(--color-heading)]">{label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-heading)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/10 text-[var(--color-body)]">
                <X className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              Less suited if
            </p>
            <div className="flex h-[calc(100%-2.5rem)] flex-col gap-4 rounded-2xl border border-dashed border-black/15 bg-[var(--color-card)]/60 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/5 text-[var(--color-body)]">
                <NOT_FIT.Icon className="h-5 w-5" />
              </span>
              <p className="font-semibold leading-snug text-[var(--color-body)]">{NOT_FIT.label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
