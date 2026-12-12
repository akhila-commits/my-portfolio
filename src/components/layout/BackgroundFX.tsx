"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function BackgroundFX() {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-x-0 top-0 h-[70vh]" />
      <div
        className={cn(
          "absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full blur-[120px]",
          !reduced && "animate-pulse-glow",
        )}
        style={{
          background: "radial-gradient(circle, rgb(var(--cyan) / 0.55), transparent 70%)",
          opacity: "var(--glow-opacity)",
        }}
      />
      <div
        className={cn(
          "absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full blur-[130px]",
          !reduced && "animate-pulse-glow",
        )}
        style={{
          background: "radial-gradient(circle, rgb(var(--indigo) / 0.5), transparent 70%)",
          opacity: "var(--glow-opacity)",
          animationDelay: "1.5s",
        }}
      />
    </div>
  );
}
