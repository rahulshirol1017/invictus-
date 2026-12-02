import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { EVENT_CONFIG, EVENT_FORMAT_STAGES } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

interface FormatProps {
  onOpenRegister?: () => void;
}

export function Format({ onOpenRegister }: FormatProps) {
  const handleRegister = () => {
    if (EVENT_CONFIG.links.registrationUrl === '#register-modal') {
      onOpenRegister?.();
    } else {
      window.open(EVENT_CONFIG.links.registrationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <section
        id="format"
        data-surface="paper"
        className="tone-paper relative overflow-x-clip scroll-mt-24 py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="04" />

        <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-6xl mx-auto space-y-10">
          <RevealBlock>
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-3 border-[#050505] pb-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §04 — TWO-STAGE COMPETITION FORMAT · {EVENT_CONFIG.shortMark}
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(36px,6vw,88px)] uppercase leading-[0.88] tracking-[0.005em] text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  FROM AN IDEA TO THE FINAL 16.
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-4 py-2 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_0_#050505] shrink-0">
                <Layers className="size-4" />
                <span>2 CONNECTED STAGES</span>
              </div>
            </header>
          </RevealBlock>

          {/* Connected Two-Stage Visual Process Bridge */}
          <RevealBlock delayMs={80}>
            <div className="border-2 border-[#050505] bg-white px-5 py-4 shadow-[4px_4px_0_0_#050505] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-black uppercase text-[#050505]">
                <span className="border-2 border-[#050505] bg-[#FFC247] px-3 py-1">
                  STAGE 01: OPEN IDEATION (ALL TEAMS)
                </span>
                <ArrowRight className="size-4 text-[#FF4B18] shrink-0" />
                <span className="border-2 border-[#050505] bg-[#FFF8E7] px-3 py-1">
                  EVALUATION &amp; SHORTLISTING
                </span>
                <ArrowRight className="size-4 text-[#FF4B18] shrink-0" />
                <span className="border-2 border-[#050505] bg-[#FF4B18] px-3 py-1 text-white">
                  STAGE 02: TOP 16 BUILDATHON
                </span>
              </div>

              <button
                type="button"
                onClick={handleRegister}
                className="shrink-0 border-2 border-[#050505] bg-[#050505] px-4 py-2 font-mono text-xs font-black uppercase text-[#FFC247] hover:bg-[#FF4B18] hover:text-white transition-colors cursor-pointer"
              >
                REGISTER YOUR TEAM ↗
              </button>
            </div>
          </RevealBlock>

          {/* Connected Side-by-Side Stage Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative">
            {/* Desktop connecting arrow badge between Stage 01 & Stage 02 */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 size-11 border-3 border-[#050505] bg-[#FFC247] items-center justify-center shadow-[3px_3px_0_0_#050505]"
            >
              <ArrowRight className="size-5 text-[#050505]" />
            </div>

            {EVENT_FORMAT_STAGES.map((stage, idx) => (
              <RevealBlock key={stage.stageCode} delayMs={120 + idx * 110} className="h-full">
                <div
                  className={`h-full border-3 border-[#050505] shadow-[7px_7px_0_0_#050505] flex flex-col justify-between overflow-hidden ${
                    idx === 1 ? 'bg-[#FFF8E7]' : 'bg-white'
                  } text-[#050505]`}
                >
                  <div>
                    <div
                      className="px-6 py-4 border-b-3 border-[#050505] flex items-center justify-between gap-3"
                      style={{ backgroundColor: stage.accentBg, color: stage.accentText }}
                    >
                      <div>
                        <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em]">
                          {stage.stageCode}
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight leading-none mt-1">
                          {stage.title}
                        </h3>
                      </div>
                      <span className="border-2 border-[#050505] bg-white px-2.5 py-1 font-pixel text-[8px] text-[#050505] shadow-[2px_2px_0_0_#050505] shrink-0">
                        {stage.badge}
                      </span>
                    </div>

                    <div className="p-6 sm:p-8 space-y-5">
                      <p className="inline-block border-2 border-[#050505] bg-[#F5EED8] px-3 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-[#050505]">
                        {stage.headline}
                      </p>

                      <p className="font-serif text-base sm:text-lg leading-relaxed text-[#050505]">
                        {stage.summary}
                      </p>

                      <ul className="space-y-2.5 pt-2">
                        {stage.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 font-mono text-xs sm:text-sm font-bold text-[#050505]/90"
                          >
                            <CheckCircle2
                              className={`size-4 shrink-0 mt-0.5 ${
                                idx === 1 ? 'text-[#FF4B18]' : 'text-[#008B69]'
                              }`}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 border-t-2 border-[#050505] bg-[#050505] font-mono text-[11px] font-black uppercase tracking-wider text-[#FFC247]">
                    {stage.highlightNote}
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>

          {/* Explicit Distinction Banner */}
          <RevealBlock delayMs={220}>
            <div className="border-3 border-[#050505] bg-[#FFC247] p-5 sm:p-6 shadow-[5px_5px_0_0_#050505] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                  REGISTRATION IS OPEN TO ALL ELIGIBLE TEAMS
                </p>
                <p className="font-serif text-sm sm:text-base text-[#050505] leading-relaxed">
                  The 16-team limit applies <strong>ONLY</strong> to the shortlisted Stage 02
                  buildathon stage—never as a registration cap.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRegister}
                className="shrink-0 border-2 border-[#050505] bg-[#050505] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#FFC247] hover:bg-[#FF4B18] hover:text-white transition-colors cursor-pointer"
              >
                REGISTER YOUR TEAM ↗
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      <PixelDivider topBg="#F5EED8" bottomFill="#050505" patternId="pixel-steps-cream-format" />
    </>
  );
}
