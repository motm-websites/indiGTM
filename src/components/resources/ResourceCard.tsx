import { ArrowDown, ClipboardCheck, FileText, ListChecks } from "lucide-react";
import type { Resource } from "@/content/resources";

const formatIcons: Record<Resource["format"], typeof FileText> = {
  "PDF Checklist": ListChecks,
  "PDF Guide": FileText,
  "Editable Template": ClipboardCheck,
};

export function ResourceCard({ resource, onOpen }: { resource: Resource; onOpen: () => void }) {
  const Icon = formatIcons[resource.format];

  return (
    <button onClick={onOpen} className="premium-card group flex h-full flex-col p-7 text-left">
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
        <Icon className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
      </span>
      <span className="eyebrow mb-2">{resource.format}</span>
      <h2 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{resource.title}</h2>
      <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{resource.description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
        Download
        <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
      </span>
    </button>
  );
}
