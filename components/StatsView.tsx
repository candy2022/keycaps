import Image from "next/image";
import { SkinOption, SwitchOption } from "@/lib/types";
import { SwitchStemIcon } from "./icons";

interface StatsViewProps {
  count: number;
  switchOption: SwitchOption;
  skin: SkinOption;
}

export function StatsView({ count, switchOption, skin }: StatsViewProps) {
  return (
    <div className="flex w-full flex-col items-center gap-5 py-8">
      <h2 className="font-display text-2xl text-cocoa">My Stats</h2>

      <div className="flex flex-col items-center gap-1 rounded-2xl border border-[#EEE2D8] bg-white/70 px-10 py-4 shadow-sm">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-cocoaLight">
          Total Clicks
        </span>
        <span className="font-display text-4xl text-cocoa">
          {count.toLocaleString()}
        </span>
      </div>

      <div className="grid w-full grid-cols-2 gap-3">
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#EEE2D8] bg-white/70 p-4">
          <SwitchStemIcon color={switchOption.accent} className="h-10 w-10" />
          <span className="font-body text-xs text-cocoaLight">Switch</span>
          <span className="font-body text-sm font-bold text-cocoa">
            {switchOption.koreanLabel}
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#EEE2D8] bg-white/70 p-4">
          <div className="relative h-10 w-10">
            <Image src={skin.image} alt={skin.label} fill sizes="2.5rem" className="object-contain" />
          </div>
          <span className="font-body text-xs text-cocoaLight">Keycap</span>
          <span className="font-body text-sm font-bold text-cocoa">
            {skin.koreanLabel}
          </span>
        </div>
      </div>

      <p className="px-6 text-center font-body text-xs text-cocoaLight">
        더 자세한 통계는 다음 업데이트에서 만나요 🌸
      </p>
    </div>
  );
}
