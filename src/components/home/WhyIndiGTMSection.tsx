import { CheckCircle2 } from "lucide-react";
import { DarkMomentBlock } from "@/components/ui/DarkMomentBlock";
import { whyIndiGTM } from "@/content/homepage";

const CONNECTOR = " connected to ";
const PREFIX = "Not Just ";

export function WhyIndiGTMSection() {
  const pairs = whyIndiGTM.bullets.filter((bullet) => bullet.includes(CONNECTOR));
  const closing = whyIndiGTM.bullets.filter((bullet) => !bullet.includes(CONNECTOR));
  // "Not Just Advice. Not Just a Distributor. ..." -> one claim per line.
  const claims = whyIndiGTM.statement.split(/(?<=\.)\s+/);

  // 72rem content + px-6 padding = same width as the other homepage sections (max-w-6xl).
  return (
    <DarkMomentBlock width="max-w-[75rem]">
      <div className="grid grid-cols-1 gap-12 text-left lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-5" style={{ color: "var(--color-accent-solid)" }}>
            {whyIndiGTM.eyebrow}
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
            {claims.map((claim) =>
              claim.startsWith(PREFIX) ? (
                <span key={claim} className="block">
                  <span className="text-white/40">{PREFIX}</span>
                  <span className="gradient-text">{claim.slice(PREFIX.length)}</span>
                </span>
              ) : (
                <span key={claim} className="block">
                  {claim}
                </span>
              ),
            )}
          </h2>
          <p className="text-white/70">{whyIndiGTM.supporting}</p>
        </div>

        {/* Timeline: each capability flows into its outcome, ending at the one-partner promise. */}
        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.1875rem] top-5 w-px bg-gradient-to-b from-white/10 via-[var(--color-accent-solid)]/60 to-[var(--color-accent-solid)]"
          />
          {pairs.map((bullet, i) => {
            const [capability, outcome] = bullet.split(CONNECTOR);
            return (
              <li key={bullet} className="relative flex gap-5 pb-8">
                <span
                  aria-hidden="true"
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[var(--color-dark)] text-[0.7rem] font-semibold tracking-[0.14em] text-white/60"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm transition-colors hover:border-[var(--color-accent-solid)]/50">
                  <span className="block font-medium text-white">{capability}</span>
                  <span className="mt-1 block text-white/70">
                    <span className="mr-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                      {CONNECTOR.trim()}
                    </span>
                    {outcome}
                  </span>
                </div>
              </li>
            );
          })}
          {closing.map((bullet) => (
            <li key={bullet} className="relative flex items-center gap-5">
              <span
                aria-hidden="true"
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_0_24px_-4px_var(--color-accent-solid)]"
              >
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <span className="flex-1 rounded-2xl border border-[var(--color-accent-solid)]/40 bg-gradient-to-r from-[rgba(205,62,45,0.22)] to-transparent px-5 py-4 font-semibold text-white">
                {bullet}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </DarkMomentBlock>
  );
}
