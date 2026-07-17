"use client";

import { useEffect, useRef, useState } from "react";
import { SWITCHES } from "@/lib/constants";
import { SwitchId } from "@/lib/types";
import { ChevronDownIcon, SwitchStemIcon } from "./icons";

interface SwitchQuickToggleProps {
  value: SwitchId;
  onChange: (id: SwitchId) => void;
}

export function SwitchQuickToggle({ value, onChange }: SwitchQuickToggleProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const current = SWITCHES.find((s) => s.id === value) ?? SWITCHES[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative mt-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-2 pr-4 shadow-pill backdrop-blur-sm transition-transform active:scale-95"
      >
        <SwitchStemIcon color={current.accent} className="h-8 w-8" />
        <span className="font-body text-sm font-bold text-cocoa sm:text-base">
          {current.label}
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 text-cocoaLight transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 top-[calc(100%+8px)] z-30 w-56 -translate-x-1/2 animate-popIn rounded-2xl bg-white p-1.5 shadow-xl">
          {SWITCHES.map((sw) => (
            <button
              key={sw.id}
              type="button"
              onClick={() => {
                onChange(sw.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors ${
                sw.id === value ? "bg-blush/70" : "hover:bg-cream"
              }`}
            >
              <SwitchStemIcon color={sw.accent} className="h-7 w-7 shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="font-body text-sm font-bold text-cocoa">
                  {sw.label}
                </span>
                <span className="font-body text-xs text-cocoaLight">
                  {sw.koreanLabel} · {sw.description}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
