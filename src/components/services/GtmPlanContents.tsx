import { Check, Crosshair, MessageSquareText, Rocket, Store } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

export type PlanGroup = { label: string; Icon: typeof Check };

// shortcut: items are grouped in content order, two per theme; regroup if the list changes. Defaults are the GTM page's.
const DEFAULT_GROUPS: PlanGroup[] = [
  { label: "Who to target", Icon: Crosshair },
  { label: "What to say", Icon: MessageSquareText },
  { label: "How to sell", Icon: Store },
  { label: "How to launch", Icon: Rocket },
];
const PER_GROUP = 2;

export function GtmPlanContents({
  heading,
  items,
  groups: groupDefs = DEFAULT_GROUPS,
  eyebrow = "What's in your plan",
  badgeText = "deliverables, one working plan",
  background = "alt",
}: {
  heading: string;
  items: ServiceCard[];
  groups?: PlanGroup[];
  eyebrow?: string;
  badgeText?: string;
  background?: "bg" | "alt";
}) {
  const groups = groupDefs.map((g, i) => ({ ...g, items: items.slice(i * PER_GROUP, (i + 1) * PER_GROUP) }));
  const leftover = items.slice(groupDefs.length * PER_GROUP);
  if (leftover.length) groups[groups.length - 1].items.push(...leftover);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-[var(--color-card)] px-4 py-2 text-sm font-medium text-[var(--color-heading)] shadow-sm">
            <span className="gradient-text tabular-nums font-bold">{items.length}</span> {badgeText}
          </span>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(({ label, Icon, items: groupItems }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="flex items-center gap-3 border-b border-black/5 bg-[var(--color-alt)] px-6 py-5">
                  <span className="gradient-rule flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="tabular-nums text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                      Part {i + 1}
                    </p>
                    <h3 className="text-base font-bold leading-tight">{label}</h3>
                  </div>
                </div>
                <ul className="flex flex-1 flex-col gap-4 p-6">
                  {groupItems.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-relaxed text-[var(--color-heading)]">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
