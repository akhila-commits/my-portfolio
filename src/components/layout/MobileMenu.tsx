"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeId: string;
}

export function MobileMenu({ open, onClose, activeId }: MobileMenuProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu-overlay"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? { x: 0 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? { x: "100%" } : { x: "100%" }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto flex h-full w-4/5 max-w-xs flex-col justify-between border-l border-fg/10 bg-surface/95 p-6 backdrop-blur-2xl"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 text-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-8 flex flex-col gap-2">
                {portfolio.nav.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={onClose}
                      initial={reduced ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduced ? 0 : 0.04 * idx }}
                      className={cn(
                        "rounded-xl px-4 py-3 text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
                        isActive
                          ? "bg-cyan/10 text-cyan"
                          : "text-fg hover:bg-surface-2/60 hover:text-cyan",
                      )}
                    >
                      <span className="mr-3 font-mono text-xs text-muted">0{idx + 1}.</span>
                      {item.label}
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-fg/10 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Appearance &amp; Links</span>
                <div className="flex items-center gap-2">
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
                </div>
              </div>
              <a
                href={portfolio.profile.cvPath}
                download
                onClick={onClose}
                className="btn-primary w-full justify-center"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
