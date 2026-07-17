import { TabId } from "@/lib/types";
import { ChartIcon, HomeIcon, ShopIcon, TrophyIcon } from "./icons";

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: typeof HomeIcon }[] = [
  { id: "play", label: "플레이", icon: HomeIcon },
  { id: "stats", label: "통계", icon: ChartIcon },
  { id: "achievements", label: "업적", icon: TrophyIcon },
  { id: "shop", label: "상점", icon: ShopIcon },
];

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-md -translate-x-1/2 items-center justify-around border-t border-[#F0E4DA] bg-white/85 py-2 backdrop-blur-md">
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = id === active;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={isActive ? "page" : undefined}
            className="flex w-16 flex-col items-center gap-1 py-1"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                isActive ? "bg-blush text-petal" : "text-cocoaLight"
              }`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span
              className={`font-body text-[11px] font-bold ${
                isActive ? "text-petal" : "text-cocoaLight"
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
