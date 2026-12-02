interface BelgaumBackdropProps {
  sectionCode: string;
  dark?: boolean;
  mirrored?: boolean;
}

export function BelgaumBackdrop({
  sectionCode,
  dark = false,
  mirrored = false,
}: BelgaumBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural dotted background texture matching reference */}
      <div
        className={`absolute inset-0 ${dark ? 'opacity-20' : 'opacity-40'}`}
        style={{
          backgroundImage: dark
            ? 'radial-gradient(rgba(245, 238, 216, 0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(5, 5, 5, 0.14) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Crisp corner registration ticks */}
      <div className="absolute inset-4 sm:inset-6 pointer-events-none">
        <div
          className={`absolute top-0 left-0 size-4 border-t-2 border-l-2 ${
            dark ? 'border-white/15' : 'border-[#050505]/20'
          }`}
        />
        <div
          className={`absolute top-0 right-0 size-4 border-t-2 border-r-2 ${
            dark ? 'border-white/15' : 'border-[#050505]/20'
          }`}
        />
        <div
          className={`absolute bottom-0 left-0 size-4 border-b-2 border-l-2 ${
            dark ? 'border-white/15' : 'border-[#050505]/20'
          }`}
        />
        <div
          className={`absolute bottom-0 right-0 size-4 border-b-2 border-r-2 ${
            dark ? 'border-white/15' : 'border-[#050505]/20'
          }`}
        />
      </div>

      {/* Upper corner Belagavi Architectural Line-Art: Kamal Basti + Suvarna Vidhana Soudha + Belgaum Fort */}
      <div
        className={`absolute -top-2 w-52 sm:w-72 md:w-88 h-auto pointer-events-none ${
          mirrored ? '-left-2 sm:-left-4 -scale-x-100' : '-right-2 sm:-right-4'
        } ${dark ? 'opacity-12 text-white' : 'opacity-[0.07] text-[#050505]'}`}
      >
        <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto">
          <circle
            cx="280"
            cy="0"
            r="72"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            opacity="0.5"
          />
          <circle cx="280" cy="0" r="134" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <circle
            cx="280"
            cy="0"
            r="196"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 4"
            opacity="0.3"
          />

          <line
            x1="280"
            y1="0"
            x2="165"
            y2="115"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="2 3"
            opacity="0.4"
          />
          <line x1="280" y1="0" x2="110" y2="210" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />

          {/* Kamal Basti geometric lotus motif */}
          <g transform="translate(215, 65)" stroke="currentColor" strokeWidth="1.4" opacity="0.7">
            <circle cx="0" cy="0" r="26" strokeDasharray="3 3" />
            <path d="M 0 -24 Q 8 -10 0 0 Q -8 -10 0 -24 Z" fill="currentColor" opacity="0.35" />
            <path d="M 24 0 Q 10 8 0 0 Q 10 -8 24 0 Z" fill="currentColor" opacity="0.35" />
            <path d="M 0 24 Q -8 10 0 0 Q 8 10 0 24 Z" fill="currentColor" opacity="0.35" />
            <path d="M -24 0 Q -10 -8 0 0 Q -10 8 -24 0 Z" fill="currentColor" opacity="0.35" />
          </g>

          {/* Stylized Belgaum Fort battlements & civic dome cluster */}
          <g transform="translate(115, 118)" fill="currentColor" opacity="0.75">
            <path d="M 78 24 C 78 4, 112 4, 112 24 Z" />
            <rect x="93" y="0" width="4" height="7" />
            <rect x="70" y="24" width="50" height="8" />
            <rect x="74" y="34" width="4" height="16" />
            <rect x="84" y="34" width="4" height="16" />
            <rect x="94" y="34" width="4" height="16" />
            <rect x="104" y="34" width="4" height="16" />
            <rect x="114" y="34" width="4" height="16" />
            <path d="M 12 44 H 20 V 38 H 28 V 44 H 36 V 38 H 44 V 44 H 52 V 38 H 60 V 44 H 148 V 56 H 12 Z" />
          </g>
        </svg>
      </div>

      {/* Bottom Belgaum Fort battlements architectural hairline silhouette */}
      <div
        className={`absolute bottom-0 inset-x-0 h-6 overflow-hidden pointer-events-none flex items-end ${
          dark ? 'opacity-20 text-white' : 'opacity-10 text-[#050505]'
        }`}
      >
        <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="w-full h-5" fill="none">
          <path
            d="M 0 24 L 0 15 H 16 V 10 H 26 V 15 H 44 V 10 H 54 V 15 H 76 V 9 H 88 V 15 H 112 V 10 H 124 V 15 H 150 V 10 H 160 V 15 H 188 V 9 H 200 V 15 H 228 V 10 H 238 V 15 H 268 V 10 H 278 V 15 H 308 V 9 H 320 V 15 H 350 V 10 H 360 V 15 H 390 V 10 H 400 V 15 H 430 V 9 H 442 V 15 H 472 V 10 H 482 V 15 H 512 V 10 H 522 V 15 H 555 V 9 H 568 V 15 H 600 V 24 Z"
            fill="currentColor"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Subtle coordinate corner label */}
      <div
        className={`hidden sm:flex items-center gap-2 absolute bottom-2 right-6 font-mono text-[9px] tracking-widest uppercase pointer-events-none ${
          dark ? 'text-white/35' : 'text-[#050505]/35'
        }`}
      >
        <span>15°51&apos;N 74°30&apos;E</span>
        <span>·</span>
        <span>BELAGAVI</span>
        <span>·</span>
        <span className="font-bold">SEC_{sectionCode}</span>
      </div>
    </div>
  );
}
