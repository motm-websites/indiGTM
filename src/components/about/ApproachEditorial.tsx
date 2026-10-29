import { Check, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

export function ApproachEditorial({ eyebrow, wont, promise }: { eyebrow: string; wont: string[]; promise: string }) {
  return (
    <section className="section-alt px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[var(--color-dark)] px-7 py-12 text-white sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
        <div className="absolute inset-0 blueprint-grid opacity-40" aria-hidden />

        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-14">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-white/60">Our ground rules</p>
            <MaskedHeading text={eyebrow} as="h2" className="mb-4 text-3xl font-bold !text-white sm:text-4xl" />
            <span className="block h-1.5 w-16 rounded-full gradient-rule" />
          </div>

          <StaggerReveal className="flex flex-col gap-3">
            {wont.map((line, i) => (
              <StaggerItem key={line} index={i}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--color-accent-to)]">
                    <X className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <p className="leading-relaxed text-white/85">
                    <span className="font-semibold text-white">We won&apos;t</span> {line.charAt(0).toLowerCase() + line.slice(1)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>

        <div className="relative mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/15 p-6 sm:flex-row sm:items-center sm:p-7">
          <span className="gradient-rule flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg">
            <Check className="h-5 w-5" strokeWidth={3} />
          </span>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">What we will do</p>
            <p className="text-lg font-semibold leading-snug text-white">{promise}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
