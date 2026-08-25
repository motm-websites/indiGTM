import { Clock } from "lucide-react";

type ComingSoonProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function ComingSoon({
  title = "Track record — coming soon",
  description = "We're building out verified client results here. No placeholder figures, no invented names — real proof, once we have it to show.",
  className = "",
}: ComingSoonProps) {
  return (
    <div
      className={`premium-card flex flex-col items-center gap-4 border-dashed p-10 text-center ${className}`}
      style={{ borderStyle: "dashed" }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
        <Clock className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
      </span>
      <div>
        <p className="eyebrow mb-2">Coming soon</p>
        <h3 className="text-xl font-semibold text-[var(--color-heading)] mb-2">{title}</h3>
        <p className="max-w-md text-sm text-[var(--color-body)]">{description}</p>
      </div>
    </div>
  );
}
