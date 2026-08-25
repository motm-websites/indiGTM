"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Particle = {
  left: number;
  size: number;
  duration: number;
  delay: number;
};

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 2 + Math.random() * 3,
    duration: 8 + Math.random() * 10,
    delay: Math.random() * 10,
  }));
}

export function ParticleField({ count = 24 }: { count?: number }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Randomized client-only visual noise; must not run during SSR to avoid hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(createParticles(count));
  }, [count]);

  if (prefersReducedMotion || particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
