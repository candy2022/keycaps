"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small localStorage-backed useState replacement.
 * - Safe for SSR (reads default on the server, hydrates from storage on mount).
 * - Persists every update to localStorage automatically.
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const hydrated = useRef(false);

  // Hydrate from localStorage after mount (avoids SSR/client mismatch).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      }
    } catch {
      // Ignore malformed storage values and keep the default.
    } finally {
      hydrated.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage might be unavailable (private mode, quota, etc). Fail silently.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
