"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { cn } from "@/lib/utils";

const BAR_HEIGHTS = [38, 62, 48, 82, 68, 92, 76];
const BAR_ALT_HEIGHTS = [58, 42, 74, 54, 88, 64, 90];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolio.profile.roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduced]);

  const nameParts = portfolio.profile.displayName.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left column (7/12) */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-fg/10 bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Based in Kalutara, Sri Lanka</span>
          </div>

          <p className="mb-2 font-mono text-sm text-cyan">Hi, I&apos;m</p>

          <h1 className="text-5xl font-extrabold tracking-tight text-fg sm:text-6xl lg:text-7xl">
            {firstName} <span className="gradient-text">{lastName}</span>
          </h1>

          <div className="mt-4 flex min-h-[2rem] items-center font-mono text-base text-cyan sm:text-lg">
            <span className="mr-2 text-muted" aria-hidden="true">
              &gt;
            </span>
            {reduced ? (
              <span>{portfolio.profile.headline}</span>
            ) : (
              <div className="flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={portfolio.profile.roles[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block"
                  >
                    {portfolio.profile.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-5 w-[2px] animate-blink bg-cyan"
                />
              </div>
            )}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {portfolio.profile.shortSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={portfolio.links.marktech} external variant="primary">
              Explore MarkTech
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#projects" variant="secondary">
              View Projects
            </Button>
            <Button
              href={portfolio.links.github}
              external
              variant="ghost"
              aria-label="GitHub"
              className="h-11 w-11 border border-fg/10 bg-surface/40 p-0"
            >
              <GithubIcon className="h-5 w-5" />
            </Button>
          </div>

          <p className="mt-8 font-mono text-xs tracking-wider text-muted">
            Power BI · Excel · Python · SQL
          </p>
        </div>

        {/* Right column (5/12) */}
        <div className="relative lg:col-span-5">
          <div className={cn("relative mx-auto max-w-md", !reduced && "animate-float")}>
            {/* Avatar badge overlapping top-right corner */}
            <div className="gradient-border absolute -right-3 -top-4 z-20 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-surface shadow-lg">
              {!imgError ? (
                <img
                  src={portfolio.profile.image}
                  alt={portfolio.profile.displayName}
                  width={64}
                  height={64}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="font-mono text-sm font-bold text-cyan">
                  {portfolio.profile.initials}
                </span>
              )}
            </div>

            {/* Floating chips */}
            <div className="glass-card absolute -left-4 top-10 z-20 hidden rounded-xl px-3 py-1.5 font-mono text-xs text-cyan shadow-lg sm:block">
              Power BI
            </div>
            <div className="glass-card absolute -bottom-3 -right-2 z-20 hidden rounded-xl px-3 py-1.5 font-mono text-xs text-indigo shadow-lg sm:block">
              Python
            </div>

            <GlassCard gradientBorder className="relative overflow-hidden p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between pr-12">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-muted">analytics.engine</span>
              </div>

              {/* Mini bar chart */}
              <div className="rounded-xl border border-fg/10 bg-surface-2/50 p-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-muted">
                  <span>throughput</span>
                  <span className="inline-flex items-center gap-1.5 text-cyan">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      {!reduced && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                      )}
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
                    </span>
                    live
                  </span>
                </div>
                <div className="flex h-24 items-end gap-2" aria-hidden="true">
                  {BAR_HEIGHTS.map((height, i) => (
                    <motion.div
                      key={i}
                      initial={reduced ? { height: `${height}%` } : { height: 0 }}
                      animate={
                        reduced
                          ? { height: `${height}%` }
                          : { height: [`${height}%`, `${BAR_ALT_HEIGHTS[i]}%`, `${height}%`] }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              duration: 2.8 + (i % 3) * 0.45,
                              delay: 0.1 * i,
                              repeat: Infinity,
                              repeatType: "mirror",
                              ease: "easeInOut",
                            }
                      }
                      className="flex-1 rounded-t-md bg-gradient-to-t from-indigo/70 to-cyan"
                    />
                  ))}
                </div>
              </div>

              {/* Sparkline + Donut row */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="col-span-2 rounded-xl border border-fg/10 bg-surface-2/50 p-3">
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                    trendline
                  </p>
                  <svg
                    viewBox="0 0 180 56"
                    className="h-14 w-full overflow-visible"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="spark-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="rgb(var(--cyan))" />
                        <stop offset="100%" stopColor="rgb(var(--indigo))" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 44 C 28 40, 38 22, 62 28 C 84 34, 96 14, 122 18 C 144 21, 158 8, 176 6"
                      stroke="url(#spark-grad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={220}
                      initial={reduced ? { strokeDashoffset: 0 } : { strokeDashoffset: 220 }}
                      animate={
                        reduced
                          ? { strokeDashoffset: 0 }
                          : { strokeDashoffset: [220, 0, 0, 220] }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              duration: 5.5,
                              times: [0, 0.35, 0.8, 1],
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                    />
                    <motion.circle
                      cx="176"
                      cy="6"
                      r="3.5"
                      fill="rgb(var(--cyan))"
                      animate={
                        reduced
                          ? { opacity: 1 }
                          : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      }
                    />
                  </svg>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-fg/10 bg-surface-2/50 p-3">
                  <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90" aria-hidden="true">
                    <circle
                      cx="24"
                      cy="24"
                      r="18"
                      fill="none"
                      stroke="rgb(var(--border) / 0.12)"
                      strokeWidth="5"
                    />
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="18"
                      fill="none"
                      stroke="rgb(var(--cyan))"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={113}
                      initial={reduced ? { strokeDashoffset: 24 } : { strokeDashoffset: 113 }}
                      animate={
                        reduced
                          ? { strokeDashoffset: 24 }
                          : { strokeDashoffset: [22, 46, 22] }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                      }
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-fg/10 pt-3 font-mono text-xs">
                <span className="text-cyan">ride_data.analyze()</span>
                <span className="text-muted">insights → decisions</span>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="mt-10 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-1 rounded-full p-2 text-muted transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown
            className={cn("h-4 w-4", !reduced && "animate-bounce")}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
