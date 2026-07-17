"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { useClickSound } from "@/lib/useClickSound";
import { SkinOption, SwitchOption } from "@/lib/types";

interface KeycapProps {
  skin: SkinOption;
  switchOption: SwitchOption;
  onPress: () => void;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  glyph: string;
}

const SPARKLE_GLYPHS = ["✦", "✧", "⋆", "･"];
let sparkleSeed = 0;

// Fixed decorative light-ray ticks around the glow ring (angle in degrees, length).
const RAYS = [
  { angle: -35, length: 22, distance: 118 },
  { angle: 8, length: 16, distance: 128 },
  { angle: 48, length: 20, distance: 116 },
  { angle: 130, length: 14, distance: 124 },
  { angle: 168, length: 18, distance: 118 },
  { angle: -108, length: 16, distance: 122 },
];

export function Keycap({ skin, switchOption, onPress }: KeycapProps) {
  const [pressed, setPressed] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const releaseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playSound = useClickSound(
    switchOption.id,
    switchOption.soundSrc,
    switchOption.quiet
  );

  const triggerHaptics = useCallback(() => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(switchOption.quiet ? 6 : 12);
      } catch {
        // Some browsers restrict vibrate() — safe to ignore.
      }
    }
  }, [switchOption.quiet]);

  const spawnSparkles = useCallback(() => {
    const burst: Sparkle[] = Array.from({ length: 5 }, () => {
      sparkleSeed += 1;
      return {
        id: sparkleSeed,
        x: 50 + (Math.random() - 0.5) * 76,
        y: 42 + (Math.random() - 0.5) * 46,
        glyph:
          SPARKLE_GLYPHS[Math.floor(Math.random() * SPARKLE_GLYPHS.length)],
      };
    });
    setSparkles((prev) => [...prev, ...burst]);
    window.setTimeout(() => {
      setSparkles((prev) =>
        prev.filter((s) => !burst.some((b) => b.id === s.id))
      );
    }, 650);
  }, []);

  const press = useCallback(() => {
    setPressed(true);
    if (releaseTimer.current) clearTimeout(releaseTimer.current);
  }, []);

  const release = useCallback(() => {
    releaseTimer.current = setTimeout(() => setPressed(false), 90);
  }, []);

  const handleActivate = useCallback(() => {
    playSound();
    triggerHaptics();
    spawnSparkles();
    onPress();
  }, [onPress, playSound, spawnSparkles, triggerHaptics]);

  return (
    <div className="relative flex items-center justify-center py-4">
      {/* rainbow glow ring behind everything */}
      <div
        aria-hidden
        className={`absolute h-64 w-64 rounded-full blur-2xl transition-opacity duration-200 sm:h-72 sm:w-72 ${
          pressed ? "opacity-90" : "opacity-50"
        }`}
        style={{
          background:
            "conic-gradient(from 0deg, #FFC4D6, #FFEBB0, #BFEEDD, #D6CDF0, #FFC4D6)",
        }}
      />

      {/* soft white halo to knock the rainbow back to pastel */}
      <div
        aria-hidden
        className="absolute h-56 w-56 rounded-full bg-cream/70 blur-xl sm:h-64 sm:w-64"
      />

      {/* switch-colored glow that intensifies on press */}
      <div
        aria-hidden
        className="absolute h-44 w-44 rounded-full blur-2xl transition-opacity duration-150 sm:h-52 sm:w-52"
        style={{
          backgroundColor: switchOption.glow,
          opacity: pressed ? 0.8 : 0,
        }}
      />

      {/* decorative light-ray ticks */}
      {RAYS.map((ray, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute left-1/2 top-1/2 rounded-full bg-white/80"
          style={{
            width: 3,
            height: ray.length,
            transform: `translate(-50%, -50%) rotate(${ray.angle}deg) translateY(-${ray.distance}px)`,
          }}
        />
      ))}

      {/* click sparkle burst layer */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="absolute animate-sparkle font-display text-lg text-petal sm:text-xl"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-hidden
          >
            {s.glyph}
          </span>
        ))}
      </div>

      {/* soft grounding shadow beneath the cap */}
      <div
        className="absolute h-6 w-32 rounded-full bg-cocoa/15 blur-md sm:w-36"
        aria-hidden
      />

      <button
        type="button"
        aria-label={`${skin.label} ESC keycap, press to click`}
        onPointerDown={press}
        onPointerUp={release}
        onPointerLeave={() => pressed && release()}
        onPointerCancel={release}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") press();
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") release();
        }}
        onClick={handleActivate}
        className={`relative z-10 flex h-40 w-40 select-none items-center justify-center outline-none transition-transform duration-100 ease-out focus-visible:ring-4 focus-visible:ring-lilac focus-visible:ring-offset-4 focus-visible:ring-offset-cream sm:h-48 sm:w-48 md:h-52 md:w-52 ${
          pressed ? "translate-y-[6px]" : "translate-y-0 animate-floaty"
        }`}
      >
        <Image
          src={skin.image}
          alt=""
          fill
          sizes="(min-width: 768px) 13rem, (min-width: 640px) 12rem, 10rem"
          className="select-none object-contain drop-shadow-[0_10px_14px_rgba(107,82,87,0.3)]"
          priority
          draggable={false}
        />

        {/* little ESC sticker badge, bottom edge of the cap */}
        <span
          className="pointer-events-none absolute bottom-0 rounded-full bg-white/90 px-3 py-0.5 font-display text-xs font-bold tracking-wide text-cocoaLight shadow-sm sm:text-sm"
          aria-hidden
        >
          ESC
        </span>
      </button>

      {/* hint text + curved arrow, bottom-right of the cap */}
      <div className="pointer-events-none absolute -bottom-2 right-1 flex items-end gap-1 text-cocoa sm:right-2">
        <span className="rotate-[-6deg] font-display text-sm sm:text-base">
          탭해서 클릭!
        </span>
        <svg
          viewBox="0 0 24 24"
          className="mb-2 h-5 w-5 rotate-[65deg]"
          aria-hidden
        >
          <path
            d="M5 15c3-6 8-9 13-9M13 4l5 2-2 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
