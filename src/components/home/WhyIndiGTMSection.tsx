import { DarkMomentBlock } from "@/components/ui/DarkMomentBlock";
import { whyIndiGTM } from "@/content/homepage";

export function WhyIndiGTMSection() {
  return (
    <DarkMomentBlock>
      <p className="eyebrow mb-5" style={{ color: "var(--color-accent-solid)" }}>
        {whyIndiGTM.eyebrow}
      </p>
      <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">{whyIndiGTM.statement}</h2>
      <p className="mx-auto max-w-2xl text-white/70">{whyIndiGTM.supporting}</p>
    </DarkMomentBlock>
  );
}
