import type { ThumbnailVariant } from "@/content/blog";

const gradientId = "thumb-gradient";

function RoutesArt() {
  const nodes = [
    { x: 60, y: 20 },
    { x: 100, y: 45 },
    { x: 95, y: 85 },
    { x: 50, y: 95 },
    { x: 15, y: 70 },
    { x: 20, y: 30 },
  ];
  const hub = { x: 60, y: 55 };

  return (
    <>
      {nodes.map((n, i) => (
        <line
          key={i}
          x1={hub.x}
          y1={hub.y}
          x2={n.x}
          y2={n.y}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}
      <circle cx={hub.x} cy={hub.y} r="5" fill="var(--color-accent-solid)" />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="3" fill="var(--color-heading)" opacity="0.55" />
      ))}
    </>
  );
}

function ChecklistArt() {
  const rows = [18, 38, 58, 78];
  return (
    <>
      <rect x="14" y="8" width="92" height="94" rx="8" fill="var(--color-card)" opacity="0.9" />
      {rows.map((y, i) => (
        <g key={y}>
          <circle
            cx="30"
            cy={y}
            r="7"
            fill="none"
            stroke={i < 2 ? "var(--color-accent-solid)" : "var(--color-heading)"}
            strokeWidth="1.5"
            opacity={i < 2 ? 1 : 0.3}
          />
          {i < 2 && (
            <path
              d={`M26 ${y} l3 3 l6 -6`}
              fill="none"
              stroke="var(--color-accent-solid)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x="46" y={y - 2.5} width="50" height="5" rx="2.5" fill="var(--color-heading)" opacity="0.18" />
        </g>
      ))}
    </>
  );
}

function ForkArt() {
  return (
    <>
      <path d="M15 90 C 35 90, 40 60, 60 55" fill="none" stroke="var(--color-heading)" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
      <path d={`M60 55 C 75 50, 85 35, 100 20`} fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.25" strokeLinecap="round" />
      <path d="M60 55 C 78 55, 88 55, 104 55" fill="none" stroke="var(--color-heading)" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
      <path d="M60 55 C 75 62, 85 78, 100 92" fill="none" stroke="var(--color-heading)" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
      <circle cx="60" cy="55" r="5" fill="var(--color-accent-solid)" />
      <circle cx="100" cy="20" r="4" fill="var(--color-accent-solid)" />
      <circle cx="104" cy="55" r="4" fill="var(--color-heading)" opacity="0.4" />
      <circle cx="100" cy="92" r="4" fill="var(--color-heading)" opacity="0.4" />
    </>
  );
}

const variants: Record<ThumbnailVariant, () => React.ReactElement> = {
  routes: RoutesArt,
  checklist: ChecklistArt,
  fork: ForkArt,
};

export function ArticleThumbnail({ variant, className = "" }: { variant: ThumbnailVariant; className?: string }) {
  const Art = variants[variant];

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden blueprint-grid-light ${className}`}
      style={{ background: "linear-gradient(135deg, var(--color-bg) 0%, var(--color-alt) 100%)" }}
    >
      <div className="gradient-orb gradient-orb-a" style={{ width: 160, height: 160, top: "-30%", left: "60%", opacity: 0.18 }} />
      <svg viewBox="0 0 120 105" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="30%" stopColor="#CD3E2D" />
            <stop offset="70%" stopColor="#E26C49" />
          </linearGradient>
        </defs>
        <Art />
      </svg>
    </div>
  );
}
