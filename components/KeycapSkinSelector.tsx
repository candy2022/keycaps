"use client";

import Image from "next/image";
import { SKINS } from "@/lib/constants";
import { SkinId } from "@/lib/types";
import { useScrollDots } from "@/lib/useScrollDots";

interface KeycapSkinSelectorProps {
  value: SkinId;
  onChange: (id: SkinId) => void;
}

export function KeycapSkinSelector({ value, onChange }: KeycapSkinSelectorProps) {
  const { scrollRef, activeDot, handleScroll, dotCount } = useScrollDots(4);

  return (
    <section className="w-full rounded-3xl border border-[#F0E4DA] bg-white/60 p-4 backdrop-blur-sm">
      <h2 className="mb-3 font-body text-xs font-bold uppercase tracking-[0.2em] text-cocoaLight">
        Keycap
      </h2>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SKINS.map((skin) => {
          const active = skin.id === value;
          return (
            <button
              key={skin.id}
              type="button"
              onClick={() => onChange(skin.id)}
              aria-pressed={active}
              className="flex w-16 shrink-0 snap-start flex-col items-center gap-1.5"
            >
              <span
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-cream p-1 transition-all ${
                  active ? "ring-2 ring-offset-2 ring-offset-white" : "opacity-80"
                }`}
                style={active ? { boxShadow: `0 0 0 2px ${skin.ring}` } : undefined}
              >
                <Image
                  src={skin.image}
                  alt={skin.label}
                  fill
                  sizes="3.5rem"
                  className="object-contain p-1"
                />
              </span>
              <span
                className={`font-body text-xs font-bold ${
                  active ? "text-petal" : "text-cocoaLight"
                }`}
              >
                {skin.koreanLabel}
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
