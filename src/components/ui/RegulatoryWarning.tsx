import { AlertTriangle } from "lucide-react";

export function RegulatoryWarning({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-accent-solid)]/25 bg-[var(--color-accent-solid)]/[0.06] p-5">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
      <p className="text-sm leading-relaxed text-[var(--color-body)]">{text}</p>
    </div>
  );
}
