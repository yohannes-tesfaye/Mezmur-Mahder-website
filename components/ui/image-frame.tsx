"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ImageFrame({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  zoomOnHover = true,
  fill = true,
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  zoomOnHover?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <motion.div
        className="h-full w-full"
        whileHover={zoomOnHover && !reduced ? { scale: 1.05 } : undefined}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn("object-cover", imageClassName)}
            unoptimized={src.includes("placehold.co")}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width ?? 800}
            height={height ?? 600}
            priority={priority}
            sizes={sizes}
            className={cn("h-full w-full object-cover", imageClassName)}
            unoptimized={src.includes("placehold.co")}
          />
        )}
      </motion.div>
    </div>
  );
}
