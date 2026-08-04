"use client";

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function GlassCard({
  className,
  strong = false,
  gradientBorder = true,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
  gradientBorder?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl p-6 md:p-8",
        strong ? "glass-strong" : "glass",
        gradientBorder && "glass-border-gradient",
        className
      )}
      {...props}
    />
  );
}
