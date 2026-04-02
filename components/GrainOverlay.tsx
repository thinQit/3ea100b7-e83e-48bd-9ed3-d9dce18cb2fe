"use client";

import { cn } from "@/lib/utils";

interface GrainOverlayProps {
  className?: string;
}

export default function GrainOverlay({ className = "" }: Partial<GrainOverlayProps>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-multiply",
        className
      )}
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, #000 0.6px, transparent 0.6px), radial-gradient(circle at 80% 70%, #000 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px, 4px 4px",
      }}
    />
  );
}
