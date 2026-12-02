import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import { BUILDATHON_CRITERIA, IDEATION_CRITERIA } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

export function Judging() {
  const [stageMode, setStageMode] = useState<'ideation' | 'buildathon'>('ideation');
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars = stageMode === 'ideation' ? IDEATION_CRITERIA : BUILDATHON_CRITERIA;
  const current = pillars[activeIdx] ?? pillars[0];

  const handleStageSwitch = (mode: 'ideation' | 'buildathon') => {
    setStageMode(mode);
    setActiveIdx(0);
  };

  return (
    <>
      <section
        id="judging"
        data-surface="cream"
        className="tone-cream relative overflow-x-clip py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="09" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-10">
          <RevealBlock>
            <header className="mb-9 flex flex-wrap gap-4 border-b-3 border-[#050505] pb-4 items-end justify-between">
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §09 — JUDGING CRITERIA · WEIGHTAGES EDITABLE
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(36px,6vw,92px)] uppercase leading-[0.88] tracking-[0.005em] text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  IDEAS FIRST. EXECUTION NEXT.
                </h2>
              </div>
              <p className="max-w-[42ch] font-serif text-base text-[#050505]/80 leading-relaxed">
                Two transparent evaluation stages—first to shortlist the Top 16 in Ideation, then
                to award 1st and 2nd Place after the 8-hour buildathon.
              </p>
            </header>
          </RevealBlock>

          {/* Two-Stage Side-by-Side Overview (Crisp Cream/White contrast) */}
          <RevealBlock delayMs={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              <div className="border-2 border-[#050505] bg-white p-5 shadow-[4px_4px_0_0_#050505]">
                <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#087FE5] mb-1">
                  STAGE 01 · SHORTLISTING RUBRIC
                </p>
                <h3 className="font-display text-2xl uppercase text-[#050505]">
                  Ideation-Stage Evaluation
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs font-bold text-[#050505]">
                  {IDEATION_CRITERIA.map((item) => (
                    <li
                      key={item.id}
                      className="border border-[#050505] bg-[#FFF8E7] px-2.5 py-1"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-[#050505] bg-[#FFF8E7] p-5 shadow-[4px_4px_0_0_#FF4B18]">
                <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#FF4B18] mb-1">
                  STAGE 02 · FINAL 16 RUBRIC
                </p>
                <h3 className="font-display text-2xl uppercase text-[#050505]">
                  Final Buildathon Evaluation
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs font-bold text-[#050505]">
                  {BUILDATHON_CRITERIA.map((item) => (
                    <li
                      key={item.id}
                      className="border border-[#050505] bg-white px-2.5 py-1"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delayMs={140}>
            <div className="border-3 border-[#050505] bg-white p-5 sm:p-6 shadow-[6px_6px_0_0_#050505]">
              {/* Interactive Stage Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b-2 border-[#050505]/15">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStageSwitch('ideation')}
                    className={`inline-flex items-center gap-1.5 border-2 border-[#050505] px-3.5 py-2 font-mono text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      stageMode === 'ideation'
                        ? 'bg-[#FFC247] text-[#050505] shadow-[3px_3px_0_0_#050505]'
                        : 'bg-[#F5EED8] text-[#050505]/70 hover:text-[#050505]'
                    }`}
                  >
                    <Layers className="size-3.5" />
                    <span>STAGE 01: IDEATION</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStageSwitch('buildathon')}
                    className={`inline-flex items-center gap-1.5 border-2 border-[#050505] px-3.5 py-2 font-mono text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      stageMode === 'buildathon'
                        ? 'bg-[#FF4B18] text-white shadow-[3px_3px_0_0_#050505]'
                        : 'bg-[#F5EED8] text-[#050505]/70 hover:text-[#050505]'
                    }`}
                  >
                    <Layers className="size-3.5" />
                    <span>STAGE 02: FINAL BUILDATHON</span>
                  </button>
                </div>
                <span className="font-mono text-xs font-bold text-[#050505]/75 uppercase tracking-wider">
                  EDITABLE WEIGHTS (100%)
                </span>
              </div>

              {/* Interactive 100% segmented bar */}
              <div className="h-6 sm:h-7 w-full flex border-2 border-[#050505] overflow-hidden bg-[#F5EED8] tabular-nums">
                {pillars.map((pillar, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      style={{ width: `${pillar.percent}%`, backgroundColor: pillar.color }}
                      title={`${pillar.title}: ${pillar.percent}%`}
                      className={`h-full relative transition-opacity duration-150 cursor-pointer flex items-center justify-center text-white ${
                        isActive ? 'ring-2 ring-[#050505] z-10' : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-black tracking-tight hidden md:inline truncate px-1">
                        {pillar.percent}% {pillar.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Criterion quick-select buttons */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                {pillars.map((pillar, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`flex items-center gap-1.5 font-mono text-[11px] font-bold px-2.5 py-1 border-2 transition-all cursor-pointer tabular-nums ${
                        isActive
                          ? 'border-[#050505] bg-[#FFC247] shadow-[2px_2px_0_0_#050505] text-[#050505] font-black'
                          : 'border-[#050505]/30 hover:border-[#050505] bg-[#F5EED8]/60 text-[#050505]/80'
                      }`}
                    >
                      <span>{pillar.shortLabel}</span>
                      <span>({pillar.percent}%)</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Breakdown */}
              <div className="mt-6 pt-5 border-t-2 border-[#050505]/15">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                    {stageMode === 'ideation' ? 'IDEATION CRITERION' : 'BUILDATHON CRITERION'}{' '}
                    {current.number} OF 05 · {current.shortLabel}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black px-2.5 py-0.5 border-2 border-[#050505] bg-[#FFF8E7] text-[#050505]">
                      {current.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((prev) => (prev - 1 + pillars.length) % pillars.length)
                      }
                      aria-label="Previous Criterion"
                      className="size-7 border-2 border-[#050505] bg-white text-[#050505] flex items-center justify-center hover:bg-[#050505] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % pillars.length)}
                      aria-label="Next Criterion"
                      className="size-7 border-2 border-[#050505] bg-white text-[#050505] flex items-center justify-center hover:bg-[#050505] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-sans text-xl sm:text-2xl font-black uppercase tracking-tight text-[#050505]">
                        {current.title}
                      </h3>
                      <p className="mt-1 font-serif text-base text-[#050505]/85 leading-relaxed">
                        {current.tagline}
                      </p>
                    </div>

                    <div className="border-2 border-[#050505] bg-[#050505] text-[#F5EED8] p-4 shadow-[3px_3px_0_0_#FF4B18]">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] font-black tracking-widest uppercase text-[#FFC247] mb-1">
                        <Terminal className="size-3 text-[#FFC247]" />
                        <span>WHAT JUDGES ASK</span>
                      </div>
                      <p className="font-mono text-xs sm:text-sm font-bold text-white">
                        &quot;{current.question}&quot;
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="border-2 border-[#050505] bg-[#008B69]/10 p-3.5">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-[#008B69] mb-2">
                          <CheckCircle2 className="size-3.5 text-[#008B69]" />
                          <span>SCORES HIGH</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#050505] font-mono">
                          {current.greenFlags.map((flag) => (
                            <li key={flag} className="flex items-start gap-1.5">
                              <span className="text-[#008B69] font-black mt-0.5">•</span>
                              <span>{flag}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-2 border-[#050505] bg-[#FF4B18]/10 p-3.5">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-[#FF4B18] mb-2">
                          <XCircle className="size-3.5 text-[#FF4B18]" />
                          <span>WATCH OUT FOR</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#050505] font-mono">
                          {current.redFlags.map((flag) => (
                            <li key={flag} className="flex items-start gap-1.5">
                              <span className="text-[#FF4B18] font-black mt-0.5">•</span>
                              <span>{flag}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-2 border-[#050505]/20 bg-[#F5EED8] px-3.5 py-2.5 text-xs font-mono text-[#050505]">
                      <Sparkles className="size-3.5 text-[#FF4B18] shrink-0" />
                      <span>
                        <strong>TIP FOR FRESHERS:</strong> {current.liveTip}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <PixelDivider topBg="#FFF8E7" bottomFill="#F5EED8" patternId="pixel-steps-paper-faq" />
    </>
  );
}
