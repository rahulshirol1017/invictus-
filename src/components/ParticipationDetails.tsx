import { ArrowUpRight, ShieldCheck, Users } from 'lucide-react';
import { EVENT_CONFIG, PARTICIPATION_DETAILS } from '../data/siteData';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

interface ParticipationDetailsProps {
  onOpenRegister?: () => void;
}

export function ParticipationDetails({ onOpenRegister }: ParticipationDetailsProps) {
  const handleRegister = () => {
    if (EVENT_CONFIG.links.registrationUrl === '#register-modal') {
      onOpenRegister?.();
    } else {
      window.open(EVENT_CONFIG.links.registrationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div id="details" className="relative scroll-mt-20">
        <div id="rules-summary" className="sr-only" />

        <section
          data-surface="paper"
          className="tone-paper relative overflow-hidden bg-[#F5EED8] py-16 sm:py-20 text-[#050505]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-10">
            <RevealBlock>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-7 border-b-2 border-[#050505]/20">
                <div>
                  <div className="inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-3 py-1 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-[0.18em] text-[#050505] shadow-[2px_2px_0_0_#050505] mb-3">
                    <Users className="size-3.5" />
                    <span>§08 — PARTICIPATION DETAILS</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#050505] leading-[0.9]">
                    EVERY TEAM STARTS WITH AN IDEA.
                  </h2>
                  <p className="mt-2 font-serif text-base text-[#050505]/80 max-w-2xl leading-relaxed">
                    Key participation rules and logistics for first-year student squads.
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={handleRegister}
                    className="group inline-flex items-center gap-2 border-2 border-[#050505] bg-[#087FE5] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0_0_#050505] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#050505] cursor-pointer"
                  >
                    <span>REGISTER YOUR TEAM</span>
                    <ArrowUpRight className="size-4" />
                  </button>
                </div>
              </div>
            </RevealBlock>

            {/* 8-Fact Matrix Grid + Vertical Coordinate Spine (matching GoaBuilds Screenshot 1) */}
            <RevealBlock delayMs={100}>
              <div className="relative mt-8 overflow-hidden bg-[#F5EED8] border-t-2 border-l-2 border-[#050505]/25 shadow-[6px_6px_0_0_#050505]">
                <div className="relative z-10 flex items-stretch">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full auto-rows-fr">
                    {PARTICIPATION_DETAILS.map((item) => (
                      <div
                        key={item.code}
                        className="group relative flex flex-col items-start justify-center p-6 border-r-2 border-b-2 border-[#050505]/25 bg-white/80 hover:bg-white transition-colors duration-150 min-h-[150px] h-full"
                      >
                        <div className="absolute top-2.5 left-2.5 size-2 border-t-2 border-l-2 border-[#050505] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                        <div className="absolute top-2.5 right-2.5 size-2 border-t-2 border-r-2 border-[#050505] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                        <div className="absolute bottom-2.5 left-2.5 size-2 border-b-2 border-l-2 border-[#050505] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                        <div className="absolute bottom-2.5 right-2.5 size-2 border-b-2 border-r-2 border-[#050505] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />

                        <span
                          className="font-mono text-[10px] font-black uppercase tracking-[0.16em] px-2 py-0.5 border border-[#050505] mb-2"
                          style={{
                            backgroundColor: item.color,
                            color: item.color === '#FFC247' ? '#050505' : '#FFFFFF',
                          }}
                        >
                          {item.label}
                        </span>

                        <h3 className="mt-1 font-pixel text-xs sm:text-sm uppercase text-[#050505] leading-relaxed">
                          {item.value}
                        </h3>
                        <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#050505]/80">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Right vertical coordinate spine */}
                  <div
                    aria-hidden="true"
                    className="hidden xl:flex flex-col items-center justify-between border-b-2 border-r-2 border-[#050505]/25 bg-[#F5EED8] px-3 py-4 font-mono text-[9px] font-black uppercase tracking-[0.25em] text-[#050505]/65 shrink-0 w-14 select-none self-stretch"
                  >
                    <span className="[writing-mode:vertical-rl] rotate-180">BELAGAVI</span>
                    <div className="flex flex-col items-center gap-2 my-auto">
                      <span className="text-xs text-[#050505]">◆</span>
                      <div className="w-[1.5px] h-6 bg-[#050505]/30" />
                      <span className="text-xs text-[#050505]/45">◇</span>
                      <div className="w-[1.5px] h-6 bg-[#050505]/30" />
                      <span className="text-xs text-[#050505]">◆</span>
                    </div>
                    <span className="[writing-mode:vertical-rl] rotate-180 text-[8px] font-bold">
                      {EVENT_CONFIG.coordinates}
                    </span>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Prominent Message Banner */}
            <RevealBlock delayMs={180}>
              <div className="mt-6 border-3 border-[#050505] bg-[#FF4B18] text-white p-5 sm:p-6 shadow-[6px_6px_0_0_#050505] flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                  <ShieldCheck className="size-7 shrink-0 text-[#FFC247]" />
                  <div>
                    <p className="font-pixel text-xs sm:text-sm uppercase leading-relaxed text-white">
                      REGISTER YOUR TEAM. PRESENT YOUR IDEA. EARN YOUR PLACE IN THE FINAL 16.
                    </p>
                    <p className="font-mono text-xs text-white/95 mt-1">
                      OPEN REGISTRATION FOR ALL ELIGIBLE TEAMS OF 3 · TOP 16 SHORTLISTED AFTER
                      IDEATION
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRegister}
                  className="shrink-0 inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_0_#050505] hover:bg-white transition-all cursor-pointer"
                >
                  <span>REGISTER NOW</span>
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </RevealBlock>
          </div>
        </section>
      </div>

      <PixelDivider topBg="#F5EED8" bottomFill="#FFF8E7" patternId="pixel-steps-cream-judging" />
    </>
  );
}
