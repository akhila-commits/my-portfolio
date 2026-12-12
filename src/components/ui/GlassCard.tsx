import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  gradientBorder?: boolean;
}

export function GlassCard({
  children,
  hover = false,
  gradientBorder = false,
  className,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card p-6",
        hover && "glass-card-hover",
        gradientBorder && "gradient-border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
