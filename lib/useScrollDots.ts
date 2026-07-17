"use client";

import { useCallback, useRef, useState } from "react";

export function useScrollDots(dotCount = 3) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const progress = el.scrollLeft / maxScroll;
    setActiveDot(Math.round(progress * (dotCount - 1)));
  }, [dotCount]);

  return { scrollRef, activeDot, handleScroll, dotCount };
}
