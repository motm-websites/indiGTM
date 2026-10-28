import { Award, BookCheck, Building2, ChevronRight, FileCheck2, HardHat, Landmark, MapPin, Scale, Trophy, Wallet } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const BUYERS = [
  { label: "EPC contractors", Icon: HardHat },
  { label: "Industrial developers", Icon: Building2 },
  { label: "Government agencies", Icon: Landmark },
];
const WEIGHT = [
  { label: "Technical credentials", Icon: Award },
  { label: "Project track record", Icon: Trophy },
];
const STAGES = [
  { label: "Technical", Icon: FileCheck2 },
  { label: "Financial", Icon: Wallet },
  { label: "Legal", Icon: Scale },
];
const SHORTLIST_FACTORS = [
  { label: "Local execution capability", Icon: MapPin },
  { label: "Familiarity with applicable standards", Icon: BookCheck },
];

export function EngineeringBuyers({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">The buying process</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {withLinks(p)}
            </p>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Who&apos;s buying</p>
              <StaggerReveal className="flex flex-col gap-3">
                {BUYERS.map(({ label, Icon }, i) => (
                  <StaggerItem key={label} index={i}>
                    <div className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-[var(--color-heading)]">{label}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </div>

            <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What they weigh most</p>
              <div className="grid grid-cols-2 gap-3">
                {WEIGHT.map(({ label, Icon }) => (
                  <div key={label} className="flex flex-col items-center gap-2 rounded-xl bg-[var(--color-accent-solid)]/[0.06] p-4 text-center">
                    <Icon className="h-6 w-6 text-[var(--color-accent-solid)]" />
                    <span className="text-sm font-semibold text-[var(--color-heading)]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Tenders &amp; RFPs</p>
            <h3 className="relative mb-8 text-xl font-bold !text-white">How a bid gets evaluated</h3>

            <ol className="relative mb-8 flex flex-wrap items-center gap-2">
              {STAGES.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-sm font-semibold text-white">
                    <Icon className="h-4 w-4 text-[var(--color-accent-to)]" />
                    {label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-white/30" aria-hidden />
                </li>
              ))}
              <li>
                <span className="gradient-rule flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-white shadow-lg">
                  <Trophy className="h-4 w-4" /> Shortlisted
                </span>
              </li>
            </ol>

            <p className="relative mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">What can tip the shortlist</p>
            <ul className="relative grid gap-3 sm:grid-cols-2">
              {SHORTLIST_FACTORS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-[var(--color-accent-to)]/30 bg-[var(--color-accent-solid)]/10 p-4">
                  <Icon className="h-5 w-5 shrink-0 text-[var(--color-accent-to)]" />
                  <span className="text-sm font-semibold text-white">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
