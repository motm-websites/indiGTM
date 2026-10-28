import { ArrowRight, BadgeCheck, BookOpen, Building, ClipboardCheck, FileBadge, Handshake, HardHat, Landmark, Network } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the requirements named in the copy.
const REQUIREMENTS = [
  { label: "Indian technical codes", Icon: BookOpen },
  { label: "Safety standards", Icon: HardHat },
  { label: "Licensing", Icon: FileBadge },
  { label: "Professional registration", Icon: BadgeCheck },
];
const PUBLIC_PROJECTS = [
  { label: "Local-content requirements", Icon: Building },
  { label: "Joint-venture considerations", Icon: Handshake },
];

export function EngineeringRegulations({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Compliance check</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {withLinks(p)}
            </p>
          ))}
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)]">
                <ClipboardCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Construction, plants &amp; infrastructure</p>
                <h3 className="text-lg font-bold">Requirements to check</h3>
              </div>
            </div>
            <StaggerReveal className="grid grid-cols-2 gap-3">
              {REQUIREMENTS.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-4 transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)]">
                <Landmark className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Government- or infra-funded</p>
                <h3 className="text-lg font-bold">May also include</h3>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {PUBLIC_PROJECTS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-4">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                  <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-[var(--color-dark)] px-7 py-6 text-white">
          <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
          <div className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Assess early</p>
              <p className="font-semibold text-white">These requirements can shape the right entry structure for you.</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm font-semibold">
              <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2">Requirements</span>
              <ArrowRight className="h-4 w-4 text-[var(--color-accent-to)]" />
              <span className="gradient-rule flex items-center gap-1.5 rounded-xl px-3 py-2 text-white">
                <Network className="h-4 w-4" /> Entry structure
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
