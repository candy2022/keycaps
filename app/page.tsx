"use client";

import { useCallback, useRef, useState } from "react";
import { AchievementsView } from "@/components/AchievementsView";
import { BottomNav } from "@/components/BottomNav";
import { ClickCounter } from "@/components/ClickCounter";
import { Keycap } from "@/components/Keycap";
import { KeycapSkinSelector } from "@/components/KeycapSkinSelector";
import { ShopView } from "@/components/ShopView";
import { StatsView } from "@/components/StatsView";
import { SwitchQuickToggle } from "@/components/SwitchQuickToggle";
import { SwitchSelector } from "@/components/SwitchSelector";
import { TopBar } from "@/components/TopBar";
import { SKINS, STORAGE_KEYS, SWITCHES } from "@/lib/constants";
import { SkinId, SwitchId, TabId } from "@/lib/types";
import { useLocalStorage } from "@/lib/useLocalStorage";

export default function Home() {
  const [count, setCount] = useLocalStorage<number>(
    STORAGE_KEYS.clickCount,
    0
  );
  const [switchId, setSwitchId] = useLocalStorage<SwitchId>(
    STORAGE_KEYS.switchId,
    "blue"
  );
  const [skinId, setSkinId] = useLocalStorage<SkinId>(
    STORAGE_KEYS.skinId,
    "hamster"
  );
  const [tab, setTab] = useState<TabId>("play");
  const [bump, setBump] = useState(false);
  const bumpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const switchOption = SWITCHES.find((s) => s.id === switchId) ?? SWITCHES[0];
  const skinOption = SKINS.find((s) => s.id === skinId) ?? SKINS[0];

  const handlePress = useCallback(() => {
    setCount((c) => c + 1);
    setBump(true);
    if (bumpTimer.current) clearTimeout(bumpTimer.current);
    bumpTimer.current = setTimeout(() => setBump(false), 160);
  }, [setCount]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 pb-20">
      <TopBar />

      <div className="flex w-full flex-1 flex-col items-center">
        {tab === "play" && (
          <>
            <SwitchQuickToggle value={switchId} onChange={setSwitchId} />

            <div className="flex flex-col items-center gap-6 py-6">
              <Keycap
                skin={skinOption}
                switchOption={switchOption}
                onPress={handlePress}
              />
              <ClickCounter count={count} bump={bump} />
            </div>

            <div className="flex w-full flex-col items-center gap-4 pb-4">
              <SwitchSelector value={switchId} onChange={setSwitchId} />
              <KeycapSkinSelector value={skinId} onChange={setSkinId} />
            </div>
          </>
        )}

        {tab === "stats" && (
          <StatsView count={count} switchOption={switchOption} skin={skinOption} />
        )}

        {tab === "achievements" && <AchievementsView count={count} />}

        {tab === "shop" && (
          <ShopView equipped={skinId} onEquip={setSkinId} />
        )}
      </div>

      <BottomNav active={tab} onChange={setTab} />
    </main>
  );
}
