import { ReactNode } from "react";
import { ParticleField } from "@/components/effects/ParticleField";

type DarkMomentBlockProps = {
  children: ReactNode;
  className?: string;
};

export function DarkMomentBlock({ children, className = "" }: DarkMomentBlockProps) {
  return (
    <section className={`dark-moment-block relative overflow-hidden bg-[var(--color-dark)] py-28 md:py-36 ${className}`}>
      <div className="absolute inset-0 blueprint-grid blueprint-grid-animated" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(226,108,73,0.16) 0%, rgba(14,14,14,0) 60%)",
        }}
      />
      <ParticleField />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">{children}</div>
    </section>
  );
}
