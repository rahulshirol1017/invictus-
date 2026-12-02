import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';

interface FloatingEventHUDProps {
  onOpenRegister?: () => void;
}

export function FloatingEventHUD({ onOpenRegister }: FloatingEventHUDProps) {
  const [expanded, setExpanded] = useState(false);

  const handleRegister = () => {
    setExpanded(false);
    if (EVENT_CONFIG.links.registrationUrl === '#register-modal') {
      onOpenRegister?.();
    } else {
      window.open(EVENT_CONFIG.links.registrationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[65] hidden sm:flex flex-col items-end gap-2">
      {expanded && (
        <div className="w-72 border-2 border-[#050505] bg-[#FFF8E7] text-[#050505] shadow-[5px_5px_0_0_#050505] p-4 font-mono text-xs space-y-3">
          <div className="flex items-center justify-between border-b-2 border-[#050505]/15 pb-2">
            <span className="font-black uppercase tracking-wider text-[#FF4B18]">
              {EVENT_CONFIG.shortMark} HUD
            </span>
            <span className="bg-[#008B69] text-white px-2 py-0.5 text-[10px] font-black uppercase">
              {EVENT_CONFIG.participationFee} ENTRY
            </span>
          </div>

          <dl className="space-y-1.5 text-[11px]">
            <div className="flex justify-between gap-2">
              <dt className="text-[#050505]/65 uppercase">Event</dt>
              <dd className="font-bold text-right">{EVENT_CONFIG.eventName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#050505]/65 uppercase">Squad</dt>
              <dd className="font-bold text-right">{EVENT_CONFIG.teamSizeLabel}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#050505]/65 uppercase">Finalists</dt>
              <dd className="font-bold text-right">16 Finalist Teams</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#050505]/65 uppercase">Venue</dt>
              <dd className="font-bold text-right">{EVENT_CONFIG.venue}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleRegister}
            className="w-full inline-flex items-center justify-center gap-1.5 border-2 border-[#050505] bg-[#FFC247] px-3 py-2 font-mono text-[11px] font-black uppercase tracking-wider text-[#050505] shadow-[2px_2px_0_0_#050505] hover:bg-white transition-colors cursor-pointer"
          >
            <span>REGISTER YOUR TEAM</span>
            <ArrowUpRight className="size-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex items-center gap-2.5 border-2 border-[#FFC247] bg-[#071426] px-3 py-2 text-[#F5EED8] shadow-[4px_4px_0_0_#050505] hover:-translate-y-0.5 transition-transform cursor-pointer"
      >
        <img
          src={EVENT_CONFIG.assets.crestBadge}
          alt=""
          className="size-6 border border-[#FFC247]/60 object-cover [image-rendering:pixelated]"
        />
        <div className="text-left leading-tight">
          <div className="font-mono text-[10px] font-black uppercase tracking-wider text-[#FFC247]">
            {EVENT_CONFIG.eventName}
          </div>
          <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#F5EED8]/85">
            FREE ENTRY · TEAM OF 3 · 16 FINALISTS
          </div>
        </div>
        {expanded ? (
          <ChevronDown className="size-3.5 text-[#FFC247]" />
        ) : (
          <ChevronUp className="size-3.5 text-[#FFC247]" />
        )}
      </button>
    </div>
  );
}
