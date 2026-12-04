"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

export type UseDragScrollOptions = {
  /** Minimum px moved before we treat it as a drag (prevents click suppression on taps). */
  dragThreshold?: number;
};

export type UseDragScrollResult<T extends HTMLElement> = {
  ref: RefObject<T | null>;
  onPointerDown: (e: React.PointerEvent<T>) => void;
};

export function useDragScroll<T extends HTMLElement = HTMLDivElement>(
  options: UseDragScrollOptions = {}
): UseDragScrollResult<T> {
  const { dragThreshold = 6 } = options;
  const ref = useRef<T | null>(null);
  const state = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
    pointerId: -1,
  });

  const onPointerDown = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      // Only primary button / touch/pen
      if (e.button !== 0 && e.pointerType === "mouse") return;
      state.current = {
        isDown: true,
        startX: e.clientX,
        startScrollLeft: el.scrollLeft,
        moved: false,
        pointerId: e.pointerId,
      };
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    },
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const s = state.current;
      if (!s.isDown || e.pointerId !== s.pointerId) return;
      const dx = e.clientX - s.startX;
      if (Math.abs(dx) > dragThreshold) s.moved = true;
      el.scrollLeft = s.startScrollLeft - dx;
    };

    const onUp = (e: PointerEvent) => {
      const s = state.current;
      if (!s.isDown || e.pointerId !== s.pointerId) return;
      s.isDown = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      el.classList.remove("is-dragging");
      el.style.cursor = "";
      el.style.userSelect = "";
      // Prevent click if dragged
      if (s.moved) {
        const preventClick = (ev: MouseEvent) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        el.addEventListener("click", preventClick, { capture: true, once: true });
        // cleanup after a tick
        window.setTimeout(() => {
          el.removeEventListener("click", preventClick, { capture: true });
        }, 0);
      }
      s.moved = false;
      s.pointerId = -1;
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onUp);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onUp);
    };
  }, [dragThreshold]);

  return { ref, onPointerDown };
}
