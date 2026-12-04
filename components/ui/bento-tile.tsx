"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { ImageFrame } from "@/components/ui/image-frame";
import { fadeUp } from "@/lib/motion";
import type { LucideIcon } from "lucide-react";

export function BentoTile({
  title,
  description,
  image,
  icon: Icon,
  className,
  large = false,
}: {
  title: string;
  description: string;
  image?: string;
  icon?: LucideIcon;
  className?: string;
  large?: boolean;
}) {
  return (
    <Reveal
      variants={fadeUp}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/70 bg-card",
        large ? "min-h-[240px] md:min-h-[300px]" : "min-h-[190px]",
        className
      )}
    >
      {image ? (
        <ImageFrame
          src={image}
          alt={title}
          className="absolute inset-0 rounded-2xl"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : null}
      <div
        className={cn(
          "absolute inset-0",
          image
            ? "bg-gradient-to-t from-ink/90 via-ink/35 to-transparent"
            : "bg-gradient-to-br from-secondary to-card"
        )}
      />
      <div className="relative flex h-full flex-col justify-end p-4 md:p-5">
        {Icon ? (
          <Icon className={cn("mb-3 size-6", image ? "text-brand" : "text-brand")} />
        ) : null}
        <h3 className={cn("font-display text-xl font-semibold", image ? "text-white" : "text-foreground")}>
          {title}
        </h3>
        <p className={cn("mt-1.5 text-sm", image ? "text-white/75" : "text-muted-foreground")}>
          {description}
        </p>
      </div>
    </Reveal>
  );
}
