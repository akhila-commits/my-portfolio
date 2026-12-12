"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-fg/10 bg-surface/30 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="gradient-border flex h-9 w-9 items-center justify-center rounded-xl bg-surface/80 font-mono text-sm font-bold text-fg">
                {portfolio.profile.initials}
              </span>
              <span className="text-base font-bold text-fg">{portfolio.profile.displayName}</span>
            </div>
            <p className="mt-3 text-sm text-muted">{portfolio.profile.headline}</p>
          </div>

          <div>
            <p className="eyebrow mb-3">Quick Links</p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {portfolio.nav
                .filter((item) => item.id !== "credentials")
                .map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-muted transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              <li>
                <a
                  href={portfolio.links.marktech}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  MarkTech
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={portfolio.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3">Direct</p>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {portfolio.contact.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>{portfolio.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-fg/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {portfolio.profile.displayName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-fg/10 bg-surface/50 px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
