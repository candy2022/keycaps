import { ACHIEVEMENTS } from "@/lib/achievements";

interface AchievementsViewProps {
  count: number;
}

export function AchievementsView({ count }: AchievementsViewProps) {
  return (
    <div className="flex w-full flex-col items-center gap-4 py-8">
      <h2 className="font-display text-2xl text-cocoa">Achievements</h2>
      <p className="font-body text-xs text-cocoaLight">
        클릭할수록 하나씩 열려요
      </p>

      <div className="flex w-full flex-col gap-2.5">
        {ACHIEVEMENTS.map((a) => {
          const unlocked = count >= a.threshold;
          const progress = Math.min(100, Math.round((count / a.threshold) * 100));
          return (
            <div
              key={a.id}
              className={`flex items-center gap-3 rounded-2xl border p-3 transition-colors ${
                unlocked
                  ? "border-[#F0E4DA] bg-white/80"
                  : "border-[#F0E4DA]/60 bg-white/40"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${
                  unlocked ? "bg-blush" : "bg-cream grayscale opacity-60"
                }`}
                aria-hidden
              >
                {a.emoji}
              </span>
              <div className="flex-1">
                <p
                  className={`font-body text-sm font-bold ${
                    unlocked ? "text-cocoa" : "text-cocoaLight"
                  }`}
                >
                  {a.koreanTitle}
                </p>
                {unlocked ? (
                  <p className="font-body text-xs text-cocoaLight">
                    {a.threshold.toLocaleString()}번 클릭 달성!
                  </p>
                ) : (
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-cream">
                    <div
                      className="h-full rounded-full bg-petal transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
              {!unlocked && (
                <span className="font-body text-[11px] text-cocoaLight">
                  {count.toLocaleString()}/{a.threshold.toLocaleString()}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
