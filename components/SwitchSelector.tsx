"use client";

import { SWITCHES } from "@/lib/constants";
import { SwitchId } from "@/lib/types";
import { useScrollDots } from "@/lib/useScrollDots";
import { SwitchStemIcon } from "./icons";

interface SwitchSelectorProps {
  value: SwitchId;
  onChange: (id: SwitchId) => void;
}

export function SwitchSelector({ value, onChange }: SwitchSelectorProps) {
  const { scrollRef, activeDot, handleScroll, dotCount } = useScrollDots(3);

  return (
    <section className="w-full rounded-3xl border border-[#F0E4DA] bg-white/60 p-4 backdrop-blur-sm">
      <h2 className="mb-3 font-body text-xs font-bold uppercase tracking-[0.2em] text-cocoaLight">
        Switch
      </h2>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SWITCHES.map((sw) => {
          const active = sw.id === value;
          return (
            <button
              key={sw.id}
              type="button"
              onClick={() => onChange(sw.id)}
              aria-pressed={active}
              className="flex w-16 shrink-0 snap-start flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-cream p-1.5 transition-all ${
                  active
                    ? "ring-2 ring-[#5D8FEF] ring-offset-2 ring-offset-white"
                    : "opacity-80"
                }`}
              >
                <SwitchStemIcon color={sw.accent} className="h-full w-full" />
              </span>
              <span
                className={`font-body text-xs font-bold ${
                  active ? "text-[#5D8FEF]" : "text-cocoaLight"
                }`}
              >
                {sw.koreanLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {Array.from({ length: dotCount }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === activeDot ? "w-4 bg-cocoaLight" : "w-1.5 bg-[#E4D6CC]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
