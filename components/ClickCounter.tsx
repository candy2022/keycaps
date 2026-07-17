interface ClickCounterProps {
  count: number;
  bump: boolean;
}

export function ClickCounter({ count, bump }: ClickCounterProps) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-2xl border border-[#EEE2D8] bg-white/70 px-10 py-3 shadow-sm backdrop-blur-sm">
      <span className="font-body text-xs uppercase tracking-[0.2em] text-cocoaLight">
        Clicks
      </span>
      <span
        className={`font-display text-4xl text-cocoa transition-transform duration-150 ease-out sm:text-5xl ${
          bump ? "scale-110" : "scale-100"
        }`}
      >
        {count.toLocaleString()}
      </span>
    </div>
  );
}
