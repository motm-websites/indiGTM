import { DarkMomentBlock } from "@/components/ui/DarkMomentBlock";
import { whyIndiGTM } from "@/content/homepage";

export function WhyIndiGTMSection() {
  return (
    <DarkMomentBlock>
      <p className="eyebrow mb-5" style={{ color: "var(--color-accent-solid)" }}>
        {whyIndiGTM.eyebrow}
      </p>
      <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">{whyIndiGTM.statement}</h2>
      <p className="mx-auto mb-8 max-w-2xl text-white/70">{whyIndiGTM.supporting}</p>
      <ul className="mx-auto flex max-w-xl flex-col gap-2 text-left">
        {whyIndiGTM.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3 text-sm text-white/70">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-solid)]" />
            {bullet}
          </li>
        ))}
      </ul>
    </DarkMomentBlock>
  );
}
