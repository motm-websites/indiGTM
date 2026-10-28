import { ChevronRight, ListFilter, PhoneCall, Trophy } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Restates the questions named in the copy. Dot counts are decorative, not data.
const QUESTIONS = ["What they already sell", "Who their customers are", "How big the sales team is"];

function Dots({ count, highlight = 0, large = false }: { count: number; highlight?: number; large?: boolean }) {
  return (
    <div className={`flex flex-wrap ${large ? "gap-2.5" : "gap-1.5"}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`rounded-full ${large ? "h-4 w-4" : "h-2.5 w-2.5"} ${i < highlight ? "gradient-rule" : "bg-black/10"}`} />
      ))}
    </div>
  );
}

export function ShortlistFunnel({ heading, body, background = "alt" }: { heading: string; body: string; background?: "bg" | "alt" }) {
  // shortcut: sentences 1–2 = intro contrast, 3 = how we qualify, 4 = the shortlist size; recheck if the copy is rewritten.
  const [easy, hard, how, ...result] = body.split(/(?<=\.)\s+(?=[A-Z])/);
  const resultText = result.join(" ");
  const range = resultText.match(/\d+\s*[–-]\s*\d+/)?.[0];

  const stages = [
    {
      step: "Long list",
      Icon: ListFilter,
      visual: (
        <>
          <Dots count={60} large />
          <p className="mt-5 text-sm font-medium text-[var(--color-body)]">Every partner that could plausibly fit, before anyone is contacted.</p>
        </>
      ),
      text: easy,
    },
    {
      step: "Contact & qualify",
      Icon: PhoneCall,
      visual: (
        <ul className="flex flex-col gap-2">
          {QUESTIONS.map((q) => (
            <li key={q} className="rounded-lg bg-[var(--color-alt)] px-3 py-2 text-sm font-medium text-[var(--color-heading)]">
              “{q}?”
            </li>
          ))}
        </ul>
      ),
      text: how,
    },
  ];

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Partner search</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {hard && (
            <p className="text-lg text-[var(--color-body)]">
              {easy} <span className="font-semibold text-[var(--color-heading)]">{hard}</span>
            </p>
          )}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {stages.map(({ step, Icon, visual, text }, i) => (
            <StaggerItem key={step} index={i} className="relative">
              {i > 0 && <Arrow />}
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
                <StageHeader n={i + 1} step={step} Icon={Icon} />
                <div className="mb-5">{visual}</div>
                {i > 0 && text && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{text}</p>}
              </div>
            </StaggerItem>
          ))}

          <StaggerItem index={2} className="relative">
            <Arrow />
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white shadow-[0_30px_70px_-30px_rgba(205,62,45,0.55)]">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-3xl"
                style={{ backgroundImage: "var(--gradient-accent)" }}
                aria-hidden
              />
              <div className="relative">
                <StageHeader n={3} step="Shortlist" Icon={Trophy} dark />
                {range && (
                  <p className="mb-1 text-5xl font-bold leading-none">
                    <span className="gradient-text">{range}</span>
                  </p>
                )}
                <p className="mb-5 font-semibold text-white">qualified candidates per priority region</p>
                <div className="mb-5">
                  <Dots count={10} highlight={10} />
                </div>
                <p className="text-sm leading-relaxed text-white/60">{resultText}</p>
              </div>
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}

function StageHeader({ n, step, Icon, dark = false }: { n: number; step: string; Icon: typeof Trophy; dark?: boolean }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
          dark ? "gradient-rule text-white" : "bg-[var(--color-bg)] text-[var(--color-accent-solid)]"
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-[var(--color-accent-to)]" : "text-[var(--color-accent-solid)]"}`}>
          Stage {String(n).padStart(2, "0")}
        </p>
        <h3 className={`text-lg font-bold ${dark ? "!text-white" : ""}`}>{step}</h3>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <span
      className="absolute -left-[1.5rem] top-10 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-md lg:flex"
      aria-hidden
    >
      <ChevronRight className="h-4 w-4" />
    </span>
  );
}
