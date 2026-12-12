"use client";

import {
  Award,
  Crown,
  GraduationCap,
  Mic,
  Music,
  Shield,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

function getLeadershipIcon(text: string): LucideIcon {
  const lower = text.toLowerCase();
  if (lower.includes("prefect")) return Shield;
  if (lower.includes("compering") || lower.includes("literary")) return Mic;
  if (lower.includes("choir") || lower.includes("band")) return Music;
  if (lower.includes("basketball")) return Trophy;
  return Crown;
}

export function Credentials() {
  return (
    <section id="credentials" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Credentials"
            title={
              <>
                Qualifications, <span className="gradient-text">Achievements</span> &amp; Leadership
              </>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Professional Qualifications */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <GlassCard hover className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-6 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-5 w-5 text-cyan" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-fg">Professional Qualifications</h3>
                  </div>
                  <a
                    href="#experience"
                    className="font-mono text-xs text-cyan underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    Education results →
                  </a>
                </div>

                <ul className="divide-y divide-fg/10">
                  {portfolio.qualifications.map((q) => (
                    <li key={q.title} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-semibold text-fg">{q.title}</p>
                        <p className="mt-0.5 text-sm text-muted">{q.institution}</p>
                        {q.detail && (
                          <p className="mt-1 font-mono text-xs text-cyan">{q.detail}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </Reveal>

          {/* Leadership & Extracurricular */}
          <Reveal delay={0.1}>
            <GlassCard hover className="h-full">
              <div className="mb-6 flex items-center gap-2.5">
                <Crown className="h-5 w-5 text-indigo" aria-hidden="true" />
                <h3 className="text-lg font-bold text-fg">Leadership &amp; Extracurricular</h3>
              </div>

              <ul className="space-y-3">
                {portfolio.leadership.map((item) => {
                  const Icon = getLeadershipIcon(item);
                  return (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-fg/10 bg-surface-2/50 px-3.5 py-3 text-sm text-fg"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </Reveal>

          {/* Key Achievements (3 cards spanning full width) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-3">
            {portfolio.achievements.map((achievement, idx) => (
              <Reveal key={achievement} delay={0.05 * idx}>
                <GlassCard
                  hover
                  gradientBorder={idx === 0}
                  className="flex h-full items-start gap-3.5 p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/20 to-indigo/20 text-cyan">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{achievement}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
