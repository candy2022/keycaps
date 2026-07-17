import Image from "next/image";
import { SKINS } from "@/lib/constants";
import { SkinId } from "@/lib/types";

interface ShopViewProps {
  equipped: SkinId;
  onEquip: (id: SkinId) => void;
}

export function ShopView({ equipped, onEquip }: ShopViewProps) {
  return (
    <div className="flex w-full flex-col items-center gap-4 py-8">
      <h2 className="font-display text-2xl text-cocoa">Shop</h2>
      <p className="text-center font-body text-xs text-cocoaLight">
        모든 키캡은 무료로 잠금 해제되어 있어요 — 마음에 드는 걸 장착해보세요 🎀
      </p>

      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
        {SKINS.map((skin) => {
          const isEquipped = skin.id === equipped;
          return (
            <div
              key={skin.id}
              className="flex flex-col items-center gap-2 rounded-2xl border border-[#EEE2D8] bg-white/70 p-3"
            >
              <div className="relative h-16 w-16">
                <Image
                  src={skin.image}
                  alt={skin.label}
                  fill
                  sizes="4rem"
                  className="object-contain"
                />
              </div>
              <span className="font-body text-sm font-bold text-cocoa">
                {skin.koreanLabel}
              </span>
              <button
                type="button"
                onClick={() => onEquip(skin.id)}
                disabled={isEquipped}
                className={`w-full rounded-full py-1.5 font-body text-xs font-bold transition-colors ${
                  isEquipped
                    ? "bg-blush text-petal"
                    : "bg-cream text-cocoaLight hover:bg-blush/60 hover:text-petal"
                }`}
              >
                {isEquipped ? "장착됨" : "장착하기"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
