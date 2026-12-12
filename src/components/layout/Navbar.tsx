"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolioData";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => portfolio.nav.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-fg/10 bg-bg/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            <span className="gradient-border flex h-9 w-9 items-center justify-center rounded-xl bg-surface/80 font-mono text-sm font-bold text-fg transition-transform group-hover:scale-105">
              {portfolio.profile.initials}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-fg sm:inline-block">
              {portfolio.profile.displayName}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {portfolio.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
                    isActive ? "text-cyan" : "text-muted hover:text-fg",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduced ? undefined : "nav-pill"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-cyan/10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 bg-surface/50 text-muted transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <a
              href={portfolio.profile.cvPath}
              download
              className="btn-primary px-4 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 bg-surface/50 text-fg transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} activeId={activeId} />
    </>
  );
}
