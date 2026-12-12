"use client";

import { useState } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { portfolio, type ProjectItem } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { ProjectModal } from "@/components/sections/ProjectModal";

export function Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedProject: ProjectItem | null =
    selectedIndex !== null ? portfolio.projects[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + portfolio.projects.length) % portfolio.projects.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % portfolio.projects.length,
    );
  };

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Work"
            title={
              <>
                Selected <span className="gradient-text">Projects</span>
              </>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {portfolio.projects.map((project, idx) => {
            const isFeatured = Boolean(project.featured);

            return (
              <Reveal
                key={project.id}
                delay={0.06 * idx}
                className={isFeatured ? "md:col-span-2" : undefined}
              >
                <GlassCard
                  hover
                  gradientBorder={isFeatured}
                  className="flex h-full flex-col justify-between p-6 hover:shadow-glow"
                >
                  <div>
                    {isFeatured && (
                      <div className="mb-5 overflow-hidden rounded-xl border border-fg/10 bg-surface-2/60">
                        <div className="flex items-center gap-2 border-b border-fg/10 bg-surface/60 px-4 py-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                          <span className="ml-3 rounded-md bg-bg/60 px-3 py-0.5 font-mono text-[11px] text-muted">
                            mark-tech.dev
                          </span>
                        </div>
                        <div className="relative flex h-28 items-center justify-between bg-gradient-to-br from-cyan/15 via-surface/40 to-indigo/20 px-6">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                              Featured Venture
                            </p>
                            <p className="mt-1 text-xl font-bold text-fg">
                              Digital, Web &amp; Data Solutions
                            </p>
                          </div>
                          <div
                            aria-hidden="true"
                            className="hidden h-14 w-14 rounded-2xl border border-cyan/30 bg-cyan/10 sm:flex sm:items-center sm:justify-center"
                          >
                            <span className="font-mono text-lg font-bold text-cyan">MT</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <h3 className="text-xl font-bold text-fg">{project.title}</h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-fg/10 pt-4">
                    {project.liveUrl && (
                      <Button
                        href={project.liveUrl}
                        external
                        variant="primary"
                        className="px-4 py-2 text-xs"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    )}
                    <Button
                      href={project.repoUrl}
                      external
                      variant="secondary"
                      className="px-4 py-2 text-xs"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Code
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setSelectedIndex(idx)}
                      className="ml-auto px-3 py-2 text-xs"
                    >
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      Details
                    </Button>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex justify-center">
            <Button href={portfolio.links.github} external variant="primary">
              <GithubIcon className="h-4 w-4" />
              View More Repositories on GitHub
            </Button>
          </div>
        </Reveal>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
