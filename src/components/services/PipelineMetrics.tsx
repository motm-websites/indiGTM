import { FileSignature, MessageCircleReply, Repeat, ShieldQuestion, Database, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Labels restate what the copy already lists. Funnel widths are decorative, not data.
const ACTIVITIES = [
  { label: "Follow-up", Icon: Repeat },
  { label: "Objection handling", Icon: ShieldQuestion },
  { label: "Proposal support", Icon: FileSignature },
  { label: "CRM tracking", Icon: Database },
];
const FUNNEL = ["Accounts contacted", "Response rates", "Qualified meetings", "Opportunities created", "Pipeline value"];
const VANITY = ["Emails sent", "Impressions"];

export function PipelineMetrics({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraph 1 = pipeline work (first sentence is the pull quote), paragraph 2 = reporting text under the funnel; recheck if copy is rewritten.
  const split = (p = "") => p.split(/(?<=\.)\s+(?=[A-Z])/);
  const [quote, ...pipelineRest] = split(body[0]);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">From meeting to revenue</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pipeline development */}
          <div className="flex flex-col justify-center rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Pipeline development</p>
            <blockquote className="mb-6 text-2xl font-bold leading-snug text-[var(--color-heading)]">
              <span className="gradient-text">“</span>
              {quote}
              <span className="gradient-text">”</span>
            </blockquote>
            <StaggerReveal className="mb-6 grid grid-cols-2 gap-3">
              {ACTIVITIES.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
            <p className="leading-relaxed text-[var(--color-body)]">{pipelineRest.join(" ")}</p>
          </div>

          {/* What good looks like */}
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ backgroundImage: "var(--gradient-accent)" }}
              aria-hidden
            />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">What good looks like</p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">Metrics that connect activity to revenue</h3>

            <ol className="relative mb-6 flex flex-col items-center gap-2">
              {FUNNEL.map((metric, i) => (
                <li
                  key={metric}
                  style={{ width: `${100 - i * 9}%` }}
                  className={`flex items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-sm font-medium ${
                    i === FUNNEL.length - 1 ? "gradient-rule text-white shadow-lg" : "border border-white/10 bg-white/[0.06] text-white/85"
                  }`}
                >
                  <span>{metric}</span>
                  <span className="tabular-nums text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                </li>
              ))}
            </ol>

            <div className="relative mb-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">Not vanity metrics:</span>
              {VANITY.map((v) => (
                <span key={v} className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/50 line-through">
                  <X className="h-3 w-3" /> {v}
                </span>
              ))}
            </div>

            <p className="relative text-sm leading-relaxed text-white/60">{body[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
