import { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  reverse?: boolean;
  className?: string;
};

export function Marquee({ items, reverse = false, className = "" }: MarqueeProps) {
  return (
    <div className={`marquee-row overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? "marquee-track-reverse" : ""}`}>
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex-shrink-0 px-8">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
