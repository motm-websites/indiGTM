import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { Marquee } from "@/components/ui/Marquee";
import { trustStatements, marqueeChips } from "@/content/homepage";

export function TrustStrip() {
  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {trustStatements.map((statement, i) => (
            <StaggerItem key={statement.title} index={i}>
              <div className="premium-card h-full p-7">
                <span className="mb-4 inline-block h-1.5 w-8 rounded-full gradient-rule" />
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{statement.title}</h3>
                <p className="text-sm text-[var(--color-body)]">{statement.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>

      <div className="mt-14 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <Marquee
          items={marqueeChips.map((chip) => (
            <span key={chip} className="chip marquee-chip">
              {chip}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
