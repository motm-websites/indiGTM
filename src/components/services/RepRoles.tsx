import { BarChart3, CalendarCheck, Check, Handshake, Route, Sprout, UserRound } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

// shortcut: item 1 is the role statement, the rest are responsibilities in content order; icons/fallback labels follow that order.
const ROLES = [
  { label: "Sales development", Icon: Sprout },
  { label: "Customer meetings", Icon: CalendarCheck },
  { label: "Partner management", Icon: Handshake },
  { label: "Opportunity tracking", Icon: Route },
  { label: "Reporting", Icon: BarChart3 },
];

// "Label: detail" items use their own label; others fall back to ROLES.
function splitItem(title: string, fallback?: string) {
  const cut = title.indexOf(": ");
  if (cut === -1) return { label: fallback, text: title };
  const text = title.slice(cut + 2);
  return { label: title.slice(0, cut), text: text.charAt(0).toUpperCase() + text.slice(1) };
}

export function RepRoles({ heading, items, background = "alt" }: { heading: string; items: ServiceCard[]; background?: "bg" | "alt" }) {
  const [role, ...duties] = items;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">What&apos;s included</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {role && (
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--color-dark)] p-8 text-white">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
                style={{ backgroundImage: "var(--gradient-accent)" }}
                aria-hidden
              />
              <div className="relative">
                <span className="gradient-rule mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg">
                  <UserRound className="h-8 w-8" />
                </span>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Your India representative</p>
                <p className="text-xl font-semibold leading-snug text-white">{role.title}</p>
              </div>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {duties.map((d, i) => {
                  const { label } = splitItem(d.title, ROLES[i]?.label);
                  return label ? (
                    <li key={d.title} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                      {label}
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          )}

          <StaggerReveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {duties.map((d, i) => {
              const { label, text } = splitItem(d.title, ROLES[i]?.label);
              const Icon = ROLES[i]?.Icon ?? Check;
              return (
                <StaggerItem key={d.title} index={i} className={i === duties.length - 1 && duties.length % 2 ? "sm:col-span-2" : ""}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      {label && <h3 className="mb-1 text-base font-bold">{label}</h3>}
                      <p className="text-sm leading-relaxed text-[var(--color-body)]">{text}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
