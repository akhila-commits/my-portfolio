"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/icons/GithubIcon";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Modal open={Boolean(project)} onClose={onClose} title={project.title}>
      <p className="text-sm leading-relaxed text-muted sm:text-base">{project.summary}</p>

      <div className="mt-6">
        <p className="eyebrow mb-3">Key Highlights</p>
        <ul className="space-y-2.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm text-fg">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="eyebrow mb-3">Technologies</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-fg/10 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} external variant="primary">
              Live
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
          <Button href={project.repoUrl} external variant="secondary">
            <GithubIcon className="h-4 w-4" />
            Code
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 bg-surface-2/60 text-muted transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 bg-surface-2/60 text-muted transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
