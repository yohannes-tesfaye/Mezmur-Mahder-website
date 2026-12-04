"use client";

import { LayoutGroup, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Transmission } from "@/data/vehicles";

const FILTERS: Array<"all" | Transmission> = ["all", "manual", "automatic", "motorbike", "other"];

export function VehicleFilter({
  value,
  onChange,
  labels,
  label,
}: {
  value: "all" | Transmission;
  onChange: (v: "all" | Transmission) => void;
  labels: Record<string, string>;
  label?: string;
}) {
  return (
    <LayoutGroup>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={label}>
        {FILTERS.map((f) => {
          const active = value === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(f)}
              className={cn(
                "touch-target relative rounded-pill px-4 py-2 text-sm transition",
                active ? "text-brand-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="vehicle-filter-pill"
                  className="absolute inset-0 rounded-pill bg-brand"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">{labels[f]}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
