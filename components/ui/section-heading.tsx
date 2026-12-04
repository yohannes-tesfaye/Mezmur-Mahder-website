"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-fluid-caption font-medium tracking-[0.18em] uppercase",
            light ? "text-brand" : "text-brand"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-fluid-h2 font-semibold tracking-tight text-balance",
          light ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-3 max-w-2xl text-fluid-body text-pretty",
            align === "center" && "mx-auto",
            light ? "text-white/75" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
