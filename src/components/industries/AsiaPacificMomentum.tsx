import { AlertTriangle, Check, Clock, FileText, MailCheck, Stamp, Timer, UserCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const PACE = [
  { label: "Your internal decision-making", width: "w-[38%]", slow: true },
  { label: "Indian buyers & competitors", width: "w-[92%]", slow: false },
];
const STALLS = [
  { label: "Decisions", Icon: UserCheck },
  { label: "Quotations", Icon: FileText },
  { label: "Approvals", Icon: Stamp },
  { label: "Follow-up", Icon: MailCheck },
];
const DEFINE = ["Decision ownership", "Response times", "Customer follow-up", "Local commercial responsibilities"];

export function AsiaPacificMomentum({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraph 1 = the pace mismatch, paragraph 2 = what to define; recheck if the copy is rewritten.
  const [risk, fix, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Execution risk</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="mb-6 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* The mismatch */}
          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
              <Timer className="h-4 w-4" /> The mismatch
            </p>
            <h3 className="mb-6 text-xl font-bold">Two different speeds</h3>
            <div className="mb-6 flex flex-col gap-4" aria-hidden>
              {PACE.map(({ label, width, slow }) => (
                <div key={label}>
                  <p className="mb-1.5 text-sm font-medium text-[var(--color-heading)]">{label}</p>
                  <div className="h-3 overflow-hidden rounded-full bg-black/5">
                    <div className={`h-full rounded-full ${width} ${slow ? "bg-black/25" : "gradient-rule"}`} />
                  </div>
                </div>
              ))}
            </div>
            {risk && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(risk)}</p>}
          </div>

          {/* Where deals stall */}
          <div className="flex flex-col rounded-3xl border border-dashed border-black/15 bg-[var(--color-card)]/60 p-7 sm:p-9">
            <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">
              <AlertTriangle className="h-4 w-4 text-[var(--color-accent-solid)]" /> Where deals are lost
            </p>
            <h3 className="mb-6 text-xl font-bold">When these take too long</h3>
            <StaggerReveal className="grid grid-cols-2 gap-3">
              {STALLS.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                    <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
                    <Clock className="ml-auto h-3.5 w-3.5 shrink-0 text-black/25" aria-hidden />
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </div>

        {/* The fix */}
        {fix && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Before the pipeline is active</p>
                <p className="text-lg font-medium leading-relaxed text-white">{withLinks(fix)}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {DEFINE.map((d) => (
                  <li key={d} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4 text-sm font-semibold text-white/90">
                    <span className="gradient-rule flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {extra.map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}
