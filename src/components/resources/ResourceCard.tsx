import { ArrowDown, ClipboardCheck, FileText, ListChecks } from "lucide-react";
import type { Resource } from "@/content/resources";

const formatIcons: Record<Resource["format"], typeof FileText> = {
  "PDF Checklist": ListChecks,
  "PDF Guide": FileText,
  "Editable Template": ClipboardCheck,
};

export function ResourceCard({ resource, index, featured = false, onOpen }: { resource: Resource; index: number; featured?: boolean; onOpen: () => void }) {
  const Icon = formatIcons[resource.format];
  const num = String(index + 1).padStart(2, "0");

  if (featured) {
    return (
      <button
        onClick={onOpen}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-8 text-left text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:p-10 md:flex-row md:items-center md:gap-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
        <div className="absolute inset-0 blueprint-grid opacity-30" aria-hidden />

        {/* Document thumbnail */}
        <span className="relative mb-8 flex h-36 w-28 shrink-0 flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-4 shadow-xl md:mb-0" aria-hidden>
          <span className="gradient-rule flex h-9 w-9 items-center justify-center rounded-lg text-white">
            <Icon className="h-5 w-5" />
          </span>
          <span className="flex flex-col gap-1.5">
            <span className="h-1 w-full rounded-full bg-white/20" />
            <span className="h-1 w-4/5 rounded-full bg-white/20" />
            <span className="h-1 w-3/5 rounded-full bg-white/20" />
          </span>
        </span>

        <span className="relative flex flex-1 flex-col">
          <span className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-to)]">Start here</span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/70">{resource.format}</span>
          </span>
          <h2 className="mb-3 text-2xl font-bold leading-snug !text-white">{resource.title}</h2>
          <span className="mb-6 max-w-2xl leading-relaxed text-white/70">{resource.description}</span>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-dark)] transition-transform group-hover:translate-y-0.5">
            Free download <ArrowDown className="h-4 w-4" />
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]"
    >
      <span className="flex flex-1 flex-col p-7">
        <span className="mb-6 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-alt)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
            <Icon className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <span className="tabular-nums text-sm font-semibold text-black/20">{num}</span>
        </span>
        <span className="mb-3 self-start rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent-solid)]">{resource.format}</span>
        <h2 className="mb-2 text-lg font-bold leading-snug text-[var(--color-heading)]">{resource.title}</h2>
        <p className="text-sm leading-relaxed text-[var(--color-body)]">{resource.description}</p>
      </span>
      <span className="flex items-center justify-between border-t border-black/5 bg-[var(--color-alt)]/60 px-7 py-4">
        <span className="text-sm font-semibold text-[var(--color-heading)]">Free download</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
          <ArrowDown className="h-4 w-4" />
        </span>
      </span>
    </button>
  );
}
