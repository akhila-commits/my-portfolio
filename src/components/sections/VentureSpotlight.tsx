"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function VentureSpotlight() {
  const venture = portfolio.ventures[0];
  const [previewOpen, setPreviewOpen] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeBlocked, setIframeBlocked] = useState(false);

  useEffect(() => {
    if (!previewOpen) {
      setIframeLoaded(false);
      setIframeBlocked(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIframeBlocked((prev) => (iframeLoaded ? prev : true));
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [previewOpen, iframeLoaded]);

  return (
    <>
      <GlassCard
        gradientBorder
        hover
        className="relative overflow-hidden bg-gradient-to-br from-cyan/10 via-surface/70 to-indigo/10 md:col-span-6"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">FOUNDER · VENTURE</p>
            <div className="flex flex-wrap items-baseline gap-3">
              <a
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-extrabold tracking-tight text-fg transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:text-3xl"
              >
                <span className="gradient-text">{venture.name}</span>
              </a>
              <Badge>{venture.role}</Badge>
              <span className="font-mono text-xs text-muted">{venture.displayUrl}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {venture.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {venture.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button href={venture.url} external variant="primary">
              Visit {venture.displayUrl}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => setPreviewOpen(true)}
              aria-label="Preview MarkTech website"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Preview
            </Button>
          </div>
        </div>
      </GlassCard>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={`${venture.name} (${venture.displayUrl})`}
        className="max-w-4xl"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-fg/10 bg-surface-2/60">
          {!iframeBlocked ? (
            <iframe
              src={venture.url}
              loading="lazy"
              title="MarkTech website preview"
              sandbox="allow-scripts allow-same-origin allow-popups"
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeBlocked(true)}
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-medium text-fg">
                Live preview could not be embedded in an iframe.
              </p>
              <p className="mt-1 text-xs text-muted">
                You can open {venture.displayUrl} directly in a new browser tab.
              </p>
              <Button href={venture.url} external variant="primary" className="mt-4">
                Open in new tab
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span className="font-mono">{venture.url}</span>
          <a
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-cyan hover:underline"
          >
            Open in new tab
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Modal>
    </>
  );
}
