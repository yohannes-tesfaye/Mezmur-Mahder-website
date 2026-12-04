"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(key: string, onStoreChange: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === key || e.key === null) onStoreChange();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function readStorage<T>(key: string, initial: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw != null) return JSON.parse(raw) as T;
  } catch {
    /* ignore */
  }
  return initial;
}

export function useLocalStorage<T>(key: string, initial: T) {
  const value = useSyncExternalStore(
    (onStoreChange) => subscribe(key, onStoreChange),
    () => readStorage(key, initial),
    () => initial
  );

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readStorage(key, initial);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new StorageEvent("storage", { key }));
    },
    [key, initial]
  );

  return [value, set, true] as const;
}
