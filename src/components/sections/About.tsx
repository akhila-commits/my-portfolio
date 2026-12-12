"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { VentureSpotlight } from "@/components/sections/VentureSpotlight";
import { MetricsBento } from "@/components/sections/MetricsBento";

export function About() {
  const [imgError, setImgError] = useState(false);
  const summaryParts = portfolio.profile.summary.split("https://mark-tech.dev");

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title={
              <>
                Data-driven mindset, <span className="gradient-text">builder&apos;s</span> heart
              </>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Profile summary card */}
          <Reveal className="md:col-span-4 md:row-span-2" delay={0.05}>
            <GlassCard hover className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center gap-4">
                  <div className="gradient-border flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-surface-2">
                    {!imgError ? (
                      <img
                        src={portfolio.profile.image}
                        alt={portfolio.profile.displayName}
                        width={56}
                        height={56}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-mono text-sm font-bold text-cyan">
                        {portfolio.profile.initials}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="eyebrow mb-0.5">Profile</p>
                    <p className="text-base font-bold text-fg">{portfolio.profile.fullName}</p>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  {summaryParts[0]}
                  <a
                    href={portfolio.links.marktech}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-cyan underline-offset-4 hover:underline"
                  >
                    https://mark-tech.dev
                  </a>
                  {summaryParts[1]}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 pt-4">
                <Badge>HelaGo</Badge>
                <Badge>SLIIT</Badge>
                <Badge>MarkTech</Badge>
              </div>
            </GlassCard>
          </Reveal>

          {/* Location card */}
          <Reveal className="md:col-span-2" delay={0.1}>
            <GlassCard hover className="relative h-full overflow-hidden">
              <svg
                aria-hidden="true"
                viewBox="0 0 200 120"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
              >
                <pattern id="dot-map" width="12" height="12" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="rgb(var(--cyan))" />
                </pattern>
                <rect width="200" height="120" fill="url(#dot-map)" />
              </svg>
              <div className="relative z-10">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="eyebrow mb-1">Location</p>
                <p className="text-sm font-semibold text-fg">{portfolio.profile.location}</p>
              </div>
            </GlassCard>
          </Reveal>

          {/* Currently card */}
          <Reveal className="md:col-span-2" delay={0.15}>
            <GlassCard hover className="h-full">
              <p className="eyebrow mb-3">Currently</p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  <span className="text-muted">
                    <strong className="font-semibold text-fg">Assistant Data Analyst</strong> @
                    HelaGo
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo"
                    aria-hidden="true"
                  />
                  <span className="text-muted">
                    <strong className="font-semibold text-fg">BSc (Hons) IT (Data Science)</strong>{" "}
                    @ SLIIT, part-time
                  </span>
                </li>
              </ul>
            </GlassCard>
          </Reveal>

          {/* Metrics tiles */}
          <MetricsBento />

          {/* MarkTech Venture Spotlight */}
          <VentureSpotlight />
        </div>
      </div>
    </section>
  );
}
