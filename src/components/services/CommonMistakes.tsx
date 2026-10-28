import { AlertTriangle, Lightbulb } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

export function CommonMistakes({
  heading,
  body,
  bullets = [],
  bodyAfter = [],
  background = "bg",
}: {
  heading: string;
  body: string[];
  bullets?: string[];
  bodyAfter?: string[];
  background?: "bg" | "alt";
}) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Common pitfalls</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold leading-tight sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="mb-8 text-lg leading-relaxed text-[var(--color-body)]">
              {p}
            </p>
          ))}

          {bodyAfter.length > 0 && (
            <div className="relative overflow-hidden rounded-2xl bg-[var(--color-dark)] p-7 text-white">
              <div className="gradient-rule absolute inset-x-0 top-0 h-1" aria-hidden />
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">
                <Lightbulb className="h-4 w-4" /> The fix
              </span>
              {bodyAfter.map((p) => (
                <p key={p} className="text-lg font-medium leading-relaxed text-white">
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {bullets.map((bullet, i) => {
            // Bold the first sentence as the headline; the rest is supporting detail.
            const cut = bullet.indexOf(". ");
            const title = cut === -1 ? bullet : bullet.slice(0, cut + 1);
            const detail = cut === -1 ? "" : bullet.slice(cut + 2);
            return (
              <StaggerItem key={bullet} index={i}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <AlertTriangle className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums text-sm font-semibold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="font-semibold leading-snug text-[var(--color-heading)]">{title}</p>
                  {detail && <p className="mt-2 text-sm leading-relaxed text-[var(--color-body)]">{detail}</p>}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
