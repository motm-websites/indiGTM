type DriftingOrbsProps = {
  className?: string;
};

export function DriftingOrbs({ className = "" }: DriftingOrbsProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div
        className="gradient-orb gradient-orb-a"
        style={{ width: 420, height: 420, top: "-10%", left: "-8%" }}
      />
      <div
        className="gradient-orb gradient-orb-b"
        style={{ width: 360, height: 360, bottom: "-15%", right: "-6%" }}
      />
    </div>
  );
}
