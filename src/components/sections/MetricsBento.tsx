"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { portfolio } from "@/data/portfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "@/components/ui/GlassCard";

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduced, target]);

  return <span ref={ref}>{display}</span>;
}

export function MetricsBento() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:col-span-6 lg:grid-cols-5">
      {portfolio.metrics.map((metric) => {
        const numeric = Number.parseInt(metric.value, 10);
        return (
          <GlassCard key={metric.label} hover className="flex flex-col justify-between p-5">
            <p className="font-mono text-3xl font-bold tracking-tight text-cyan sm:text-4xl">
              {Number.isNaN(numeric) ? metric.value : <CountUp target={numeric} />}
              {metric.suffix}
            </p>
            <p className="mt-2 text-xs leading-snug text-muted sm:text-sm">{metric.label}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}
