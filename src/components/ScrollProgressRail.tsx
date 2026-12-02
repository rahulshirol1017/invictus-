import { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../data/siteData';

const RAIL_SECTIONS = [
  { id: 'hero', code: '01', label: 'Hero' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'domains', code: '03', label: 'Domains' },
  { id: 'format', code: '04', label: 'Format' },
  { id: 'timeline', code: '05', label: 'Schedule' },
  { id: 'why-join', code: '06', label: 'Why Join' },
  { id: 'prizes', code: '07', label: 'Prizes' },
  { id: 'details', code: '08', label: 'Details' },
  { id: 'judging', code: '09', label: 'Judging' },
  { id: 'faq', code: '10', label: 'FAQ' },
  { id: 'cta', code: '11', label: 'Register' },
];

export function ScrollProgressRail() {
  const [activeId, setActiveId] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setScrollPct(pct);

      const probe = window.innerHeight * 0.36;
      let current = RAIL_SECTIONS[0].id;

      for (const sec of RAIL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe) {
          current = sec.id;
        }
      }

      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const activeSection = RAIL_SECTIONS.find((s) => s.id === activeId) ?? RAIL_SECTIONS[0];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top horizontal scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[85] h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-[#FF4B18] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Left vertical scroll progress rail (desktop) */}
      <aside
        aria-label="Section progress navigation"
        className="hidden lg:flex fixed left-3 xl:left-4 top-1/2 -translate-y-1/2 z-[60] flex-col items-center gap-2.5 select-none"
      >
        {/* Coordinates tag above rail */}
        <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#050505] bg-[#F5EED8]/90 border border-[#050505]/30 px-1 py-1.5 [writing-mode:vertical-rl] rotate-180 uppercase">
          {EVENT_CONFIG.coordinates}
        </span>

        {/* Slim vertical dot box */}
        <div className="relative flex flex-col items-center gap-1.5 border-2 border-[#050505] bg-[#FFFFFF]/95 px-1.5 py-2.5 shadow-[3px_3px_0_0_#050505]">
          {RAIL_SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            const showTooltip = hoveredId === sec.id;
            return (
              <div key={sec.id} className="relative flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  onMouseEnter={() => setHoveredId(sec.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(sec.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`Jump to ${sec.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative flex items-center justify-center size-4 cursor-pointer focus:outline-none"
                >
                  {isActive ? (
                    <span className="flex items-center justify-center size-3.5 rounded-full border-2 border-[#FF4B18] bg-white">
                      <span className="size-1.5 rounded-full bg-[#FF4B18]" />
                    </span>
                  ) : (
                    <span className="size-1.5 rounded-full bg-[#050505]/35 group-hover:bg-[#050505] group-hover:scale-125 transition-all duration-150" />
                  )}
                </button>

                {showTooltip && (
                  <div className="pointer-events-none absolute left-full ml-3 border-2 border-[#050505] bg-[#FFC247] px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-[#050505] shadow-[2px_2px_0_0_#050505] whitespace-nowrap z-50">
                    §{sec.code} {sec.label}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active sector indicator badge below rail */}
        <div className="border border-[#FF4B18] bg-[#FFF8E7]/95 px-1.5 py-0.5 font-mono text-[8px] font-black uppercase tracking-widest text-[#FF4B18] shadow-[2px_2px_0_0_#050505] text-center">
          {activeSection.code}
        </div>
      </aside>
    </>
  );
}
