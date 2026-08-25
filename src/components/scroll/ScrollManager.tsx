"use client";

import { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { RouteChangeReset } from "./RouteChangeReset";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { GrainOverlay } from "@/components/effects/GrainOverlay";

export function ScrollManager({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <>
        {children}
        <GrainOverlay />
      </>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
      }}
    >
      <RouteChangeReset />
      <ScrollProgressBar />
      <CursorGlow />
      <GrainOverlay />
      {children}
    </ReactLenis>
  );
}
