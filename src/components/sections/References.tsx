"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Phone, Users } from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

export function References() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="mt-12 border-t border-fg/10 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="ghost"
          aria-expanded={open}
          aria-controls="references-panel"
          onClick={() => setOpen((prev) => !prev)}
          className="border border-fg/10 bg-surface/40 px-4 py-2.5"
        >
          <Users className="h-4 w-4 text-cyan" aria-hidden="true" />
          <span>View References</span>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            aria-hidden="true"
          />
        </Button>

        <p className="text-xs text-muted">
          References available on request; contact details shared with their consent.
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="references-panel"
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {portfolio.references.map((ref) => (
                <GlassCard key={ref.name} hover className="p-5">
                  <p className="text-base font-bold text-fg">{ref.name}</p>
                  <p className="mt-0.5 text-sm text-indigo">{ref.title}</p>
                  <p className="text-sm text-muted">{ref.organization}</p>
                  <a
                    href={ref.phoneHref}
                    className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {ref.phone}
                  </a>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
