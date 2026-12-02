interface PixelDividerProps {
  topBg: string;
  bottomFill: string;
  patternId: string;
}

export function PixelDivider({ topBg, bottomFill, patternId }: PixelDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-8 overflow-hidden select-none pointer-events-none"
      style={{ backgroundColor: topBg }}
    >
      <svg viewBox="0 0 120 16" preserveAspectRatio="none" className="w-full h-full block">
        <pattern
          id={patternId}
          x="0"
          y="0"
          width="24"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0,16 L0,12 L4,12 L4,8 L8,8 L8,4 L12,4 L12,0 L16,0 L16,4 L20,4 L20,8 L24,8 L24,12 L24,16 Z"
            fill={bottomFill}
          />
        </pattern>
        <rect width="100%" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

interface MarqueeStripProps {
  items: string[];
  bgClass: string;
  textClass: string;
  borderClass?: string;
  reverse?: boolean;
}

export function MarqueeStrip({
  items,
  bgClass,
  textClass,
  borderClass = 'border-[#050505]',
  reverse = false,
}: MarqueeStripProps) {
  const renderItems = (dup?: boolean) => (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={dup || undefined}>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-6">
          <span className="whitespace-nowrap transition-transform duration-200 hover:scale-105">
            {item}
          </span>
          <span className="text-base select-none opacity-80">★</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`relative w-full overflow-hidden py-3 font-mono text-xs sm:text-sm font-black uppercase tracking-[0.2em] select-none border-y-3 ${bgClass} ${textClass} ${borderClass}`}
    >
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {renderItems(false)}
        {renderItems(true)}
      </div>
    </div>
  );
}
