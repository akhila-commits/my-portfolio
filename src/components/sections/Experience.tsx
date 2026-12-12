"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type FilterMode = "all" | "experience" | "education";

interface TimelineEntry {
  id: string;
  kind: "experience" | "education";
  title: string;
  org: string;
  orgNote?: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

const timelineItems: TimelineEntry[] = [
  ...portfolio.experience.map((exp) => ({
    id: exp.id,
    kind: "experience" as const,
    title: exp.role,
    org: exp.org,
    orgNote: exp.orgNote,
    period: exp.period,
    current: exp.current,
    bullets: exp.bullets,
  })),
  ...portfolio.education.map((edu) => ({
    id: edu.id,
    kind: "education" as const,
    title: edu.title,
    org: edu.institution,
    period: edu.period,
    bullets: edu.bullets,
  })),
];

export function Experience() {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ helago: true });
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 40%"],
  });

  const visibleItems = timelineItems.filter((item) =>
    filter === "all" ? true : item.kind === filter,
  );

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Journey"
            title={
              <>
                Experience &amp; <span className="gradient-text">Education</span>
              </>
            }
          />
        </Reveal>

        {/* Segmented toggle */}
        <div
          role="tablist"
          aria-label="Filter timeline"
          className="mb-12 inline-flex rounded-xl border border-fg/10 bg-surface/60 p-1 backdrop-blur-md"
        >
          {(["all", "experience", "education"] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={cn(
                  "relative rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
                  active ? "text-[#0A0A0F]" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : "timeline-tab-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan to-indigo"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative pl-8 lg:pl-0">
          {/* Static background line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-px bg-fg/10 lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* Animated scroll-drawn line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduced ? 1 : scrollYProgress }}
            className="absolute bottom-0 left-3 top-0 w-px origin-top bg-gradient-to-b from-cyan via-indigo to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-8">
            {visibleItems.map((item, idx) => {
              const isExperienceSide = item.kind === "experience";
              const isExpanded = Boolean(expanded[item.id]);
              const hasMore = item.bullets.length > 3;
              const displayedBullets = isExpanded ? item.bullets : item.bullets.slice(0, 3);

              return (
                <Reveal
                  key={item.id}
                  delay={0.05 * idx}
                  className={cn(
                    "relative lg:grid lg:grid-cols-2 lg:gap-12",
                  )}
                >
                  {/* Node dot */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 z-10 flex h-4 w-4 items-center justify-center lg:left-1/2 lg:-translate-x-1/2"
                  >
                    {item.current && !reduced && (
                      <span className="absolute h-6 w-6 animate-ping rounded-full bg-cyan/40" />
                    )}
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full border-2 border-bg",
                        item.current ? "bg-cyan shadow-glow" : "bg-indigo",
                      )}
                    />
                  </div>

                  {/* Card placement: experience on left (col 1), education on right (col 2) on lg */}
                  <div
                    className={cn(
                      isExperienceSide ? "lg:col-start-1" : "lg:col-start-2",
                    )}
                  >
                    <GlassCard hover className="p-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge>{item.kind}</Badge>
                          {item.period && (
                            <span className="font-mono text-xs text-muted">{item.period}</span>
                          )}
                        </div>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                            Present
                          </span>
                        )}
                        {item.id === "sliit" && (
                          <span className="rounded-full border border-indigo/30 bg-indigo/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo">
                            Expected 2028
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-fg">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-indigo">
                        {item.org}
                        {item.orgNote && (
                          <span className="font-normal text-muted"> · {item.orgNote}</span>
                        )}
                      </p>

                      {item.id === "sliit" && (
                        <div className="mt-4">
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-muted">
                            <span>Year 1 completed</span>
                            <span>25%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                            <div
                              className="h-full w-1/4 rounded-full bg-gradient-to-r from-cyan to-indigo"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      )}

                      <AnimatePresence initial={false}>
                        <motion.ul
                          key={isExpanded ? "expanded" : "collapsed"}
                          initial={reduced ? false : { opacity: 0.7 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="mt-4 space-y-2 text-sm text-muted"
                        >
                          {displayedBullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan/80"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </motion.ul>
                      </AnimatePresence>

                      {hasMore && (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleExpand(item.id)}
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-cyan transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                        >
                          {isExpanded
                            ? "Show less"
                            : `Show all ${item.bullets.length} responsibilities`}
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform",
                              isExpanded && "rotate-180",
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </GlassCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
