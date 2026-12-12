"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/data/portfolioData";
import { iconMap } from "@/lib/iconMap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const HIGHLIGHTS = ["Power BI", "Microsoft Excel (Advanced)", "Python", "SQL (Basic)", "JavaScript"];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const reduced = useReducedMotion();

  const activeCategoryObj = portfolio.skillCategories.find((c) => c.id === selectedCategory);

  const displayedSkills =
    selectedCategory === "all"
      ? portfolio.skillCategories.flatMap((cat) =>
          cat.skills.map((skill) => ({ ...skill, categoryLabel: cat.label })),
        )
      : (activeCategoryObj?.skills.map((skill) => ({
          ...skill,
          categoryLabel: activeCategoryObj.label,
        })) ?? []);

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title={
              <>
                Tools &amp; <span className="gradient-text">Technologies</span>
              </>
            }
          />
        </Reveal>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-4 flex gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "relative shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
              selectedCategory === "all"
                ? "border-transparent text-[#0A0A0F]"
                : "border-fg/10 bg-surface/50 text-muted hover:text-fg",
            )}
          >
            {selectedCategory === "all" && (
              <motion.span
                layoutId={reduced ? undefined : "skills-tab-pill"}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan to-indigo"
              />
            )}
            All
          </button>

          {portfolio.skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "relative shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
                  active
                    ? "border-transparent text-[#0A0A0F]"
                    : "border-fg/10 bg-surface/50 text-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : "skills-tab-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan to-indigo"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mb-8 text-sm text-muted">
          {selectedCategory === "all"
            ? "Data analytics, programming, web development, enterprise tools, and core professional competencies."
            : activeCategoryObj?.description}
        </p>

        {/* Skills Grid */}
        <motion.div
          layout={!reduced}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {displayedSkills.map((skill) => {
              const Icon = iconMap[skill.icon];
              return (
                <motion.div
                  key={`${skill.categoryLabel}-${skill.name}`}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <GlassCard hover className="flex h-full flex-col justify-between gap-3 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/20 to-indigo/20 text-cyan">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="text-sm font-semibold leading-snug text-fg">{skill.name}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {skill.categoryLabel}
                      </span>
                      {skill.level && <Badge>{skill.level}</Badge>}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Highlights strip when All is active */}
        {selectedCategory === "all" && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-fg/10 pt-6">
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-muted">
              Highlights:
            </span>
            {HIGHLIGHTS.map((item) => (
              <Badge key={item} className="px-3 py-1.5 text-xs text-fg">
                {item}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
