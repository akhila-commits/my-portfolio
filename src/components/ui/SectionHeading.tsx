import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ index, eyebrow, title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl text-left", className)}>
      <p className="eyebrow mb-3">
        {index} / {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-fg md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted md:text-lg">{subtitle}</p>}
    </div>
  );
}
