import { ArrowRight } from "lucide-react";
import { DarkMomentBlock } from "@/components/ui/DarkMomentBlock";
import { whyIndiGTM } from "@/content/homepage";

const CONNECTOR = " connected to ";

export function WhyIndiGTMSection() {
  const pairs = whyIndiGTM.bullets.filter((bullet) => bullet.includes(CONNECTOR));
  const closing = whyIndiGTM.bullets.filter((bullet) => !bullet.includes(CONNECTOR));

  return (
    <DarkMomentBlock>
      <div className="text-left">
        <p className="eyebrow mb-5" style={{ color: "var(--color-accent-solid)" }}>
          {whyIndiGTM.eyebrow}
        </p>
        <h2 className="mb-6 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{whyIndiGTM.statement}</h2>
        <p className="mb-12 max-w-2xl text-white/70">{whyIndiGTM.supporting}</p>

        <ul className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
          {pairs.map((bullet) => {
            const [capability, outcome] = bullet.split(CONNECTOR);
            return (
              <li
                key={bullet}
                className="grid grid-cols-1 gap-2 border-b border-white/10 px-6 py-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6 sm:px-8"
              >
                <span className="font-medium text-white">{capability}</span>
                <span className="flex items-center gap-3 text-[var(--color-accent-solid)]">
                  <span aria-hidden="true" className="hidden h-px w-8 bg-gradient-to-r from-white/0 to-white/25 sm:block" />
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]">{CONNECTOR.trim()}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <span className="text-white/70">{outcome}</span>
              </li>
            );
          })}
          {closing.map((bullet) => (
            <li
              key={bullet}
              className="flex items-center gap-4 bg-gradient-to-r from-[rgba(205,62,45,0.18)] to-transparent px-6 py-5 sm:px-8"
            >
              <span aria-hidden="true" className="h-8 w-1 shrink-0 rounded-full gradient-rule" />
              <span className="font-semibold text-white">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </DarkMomentBlock>
  );
}
