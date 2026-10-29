"use client";

import { useState } from "react";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { ResourceCard } from "./ResourceCard";
import { ResourceDownloadModal } from "./ResourceDownloadModal";
import type { Resource } from "@/content/resources";

export function ResourcesInteractive({ resources }: { resources: Resource[] }) {
  const [activeResource, setActiveResource] = useState<Resource | null>(null);

  return (
    <>
      <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {resources.map((resource, i) => (
          <StaggerItem key={resource.slug} index={i} className={i === 0 ? "sm:col-span-2" : ""}>
            <ResourceCard resource={resource} index={i} featured={i === 0} onOpen={() => setActiveResource(resource)} />
          </StaggerItem>
        ))}
      </StaggerReveal>

      <ResourceDownloadModal resource={activeResource} onClose={() => setActiveResource(null)} />
    </>
  );
}
