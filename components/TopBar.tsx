import { CrownIcon, GearIcon } from "./icons";

export function TopBar() {
  return (
    <div className="flex w-full items-center justify-between pt-5">
      <button
        type="button"
        aria-label="Settings"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-cocoa shadow-pill transition-transform active:scale-90"
      >
        <GearIcon className="h-5 w-5" />
      </button>

      <h1 className="flex items-center gap-1 font-display text-2xl text-cocoa sm:text-3xl">
        Click
        <span className="relative">
          Cap
          <span className="absolute -right-1 -top-2 text-[10px] text-petal">
            ♥
          </span>
        </span>
      </h1>

      <button
        type="button"
        aria-label="Premium"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-butter shadow-pill transition-transform active:scale-90"
      >
        <CrownIcon className="h-5 w-5 text-[#F4B942]" />
      </button>
    </div>
  );
}
