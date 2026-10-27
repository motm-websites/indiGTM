import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { whoWeHelp } from "@/content/homepage";

export function WhoWeHelpSection() {
  return (
    <section className="dark-moment-block relative overflow-hidden bg-[var(--color-dark)] px-6 py-24 md:py-32">
      <div className="absolute inset-0 blueprint-grid" aria-hidden="true" />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: "radial-gradient(circle at 15% 0%, rgba(226,108,73,0.18) 0%, rgba(14,14,14,0) 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <MaskedHeading
            text={whoWeHelp.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["India"]}
          />
          <p className="text-lg leading-relaxed">{whoWeHelp.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {whoWeHelp.items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="group flex h-full items-start gap-6 border-t border-white/10 py-7 motion-safe:transition-colors hover:border-[var(--color-accent-solid)]">
                <span
                  className="gradient-text w-12 shrink-0 text-3xl font-bold leading-none tabular-nums motion-safe:transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* div, not p: .dark-moment-block p would dim this to the body-copy grey. */}
                <div className="pt-1 text-lg font-medium leading-relaxed text-white/90">{item.title}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
