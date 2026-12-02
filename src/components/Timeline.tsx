import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { EVENT_CONFIG, TIMELINE_STAGES, TimelineStage } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';

export function Timeline() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const activeStage: TimelineStage | null =
    selectedIdx !== null ? TIMELINE_STAGES[selectedIdx] : null;

  return (
    <>
      <section
        id="timeline"
        data-surface="ink"
        className="tone-ink relative overflow-x-clip bg-[#050505] py-16 md:py-24 text-[#F5EED8]"
      >
        <BelgaumBackdrop sectionCode="05" dark mirrored />

        {/* Subtle technical dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(245,238,216,0.08)_1px,transparent_1px)] bg-[size:22px_22px]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-10">
          {/* Header */}
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 border-b-2 border-[#F5EED8]/20 pb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FFC247]">
                  §05 — EIGHT-HOUR HACKATHON SCHEDULE (FINAL 16)
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(34px,5.6vw,84px)] uppercase leading-[0.88] tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  EIGHT HOURS TO TURN YOUR IDEA INTO REALITY.
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 border-2 border-[#FFC247] bg-[#071426] px-4 py-2 font-mono text-xs font-black uppercase text-[#FFC247] shadow-[3px_3px_0_0_#FF4B18] shrink-0">
                <Clock className="size-4 text-[#FF4B18]" />
                <span>10:00 AM – 6:00 PM</span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-start sm:items-center gap-3 border-2 border-dashed border-[#FFC247]/70 bg-[#071426] px-4 py-3 shadow-[4px_4px_0_0_#000000]">
              <Info className="size-4 text-[#FFC247] shrink-0 mt-0.5 sm:mt-0" />
              <p className="font-mono text-xs font-bold text-[#F5EED8]">
                THE 8-HOUR HACKATHON RUNS 10:00 AM – 6:00 PM. REGISTRATION &amp; CHECK-IN (9:00 AM –
                10:00 AM) IS SEPARATE.
              </p>
            </div>
          </motion.header>

          {/* Animated Scroll-Progress Vertical Timeline */}
          <div ref={timelineRef} className="relative py-4">
            {/* Background Vertical Spine Track (Mobile: left, Desktop: center) */}
            <div
              aria-hidden="true"
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] md:-translate-x-1/2 bg-[#F5EED8]/15"
            >
              {/* Scroll-driven animated progress line */}
              <motion.div
                style={{ height: prefersReducedMotion ? '100%' : lineHeight }}
                className="w-full origin-top bg-gradient-to-b from-[#FFC247] via-[#087FE5] via-[#008B69] to-[#FF4B18] shadow-[0_0_16px_rgba(255,194,71,0.55)]"
              />

              {/* Moving leading-edge glowing bead along spine */}
              {!prefersReducedMotion && (
                <motion.div
                  style={{ top: lineHeight }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 size-4 rounded-full border-2 border-white bg-[#FF4B18] shadow-[0_0_18px_#FF4B18,0_0_32px_#FFC247]"
                />
              )}
            </div>

            <div className="space-y-12 md:space-y-16">
              {TIMELINE_STAGES.map((stage, idx) => {
                const isCardLeft = idx % 2 === 0;
                const isCheckIn = idx === 0;

                return (
                  <div
                    key={stage.id}
                    className="relative grid grid-cols-1 md:grid-cols-[1fr_80px_1fr] items-center gap-6 md:gap-0 pl-14 md:pl-0"
                  >
                    {/* Mobile + Desktop Glowing Spine Ring Node */}
                    <div className="absolute left-6 md:static md:col-start-2 md:row-start-1 -translate-x-1/2 md:translate-x-0 z-20 flex items-center justify-center">
                      <motion.div
                        initial={prefersReducedMotion ? false : { scale: 0.55, opacity: 0.35 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="relative flex items-center justify-center"
                      >
                        {/* Outer glowing halo ring */}
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2 rounded-full border opacity-60 animate-pulse"
                          style={{
                            borderColor: stage.color,
                            boxShadow: `0 0 18px ${stage.color}55`,
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setSelectedIdx(idx)}
                          aria-label={`View Block ${stage.stageNum}: ${stage.title}`}
                          className="relative size-11 rounded-full border-2 border-[#050505] flex items-center justify-center font-mono text-xs font-black transition-transform duration-200 hover:scale-110 cursor-pointer"
                          style={{
                            backgroundColor: stage.color,
                            color: stage.color === '#FFC247' ? '#050505' : '#FFFFFF',
                            boxShadow: `0 0 22px ${stage.color}66, 0 0 0 3px #050505`,
                          }}
                        >
                          {stage.stageNum}
                        </button>
                      </motion.div>
                    </div>

                    {/* Opposite Side Time Display (Desktop only) */}
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: isCardLeft ? 28 : -28 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className={`hidden md:flex flex-col justify-center ${
                        isCardLeft
                          ? 'md:col-start-3 md:row-start-1 md:items-start md:pl-6 text-left'
                          : 'md:col-start-1 md:row-start-1 md:items-end md:pr-6 text-right'
                      }`}
                    >
                      <span
                        className="inline-block font-mono text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-0.5 border border-white/25 mb-2"
                        style={{ color: stage.color }}
                      >
                        {isCheckIn ? 'SEPARATE WINDOW' : '8-HR HACKATHON'}
                      </span>
                      <p className="font-display text-3xl lg:text-4xl uppercase tracking-tight text-white tabular-nums">
                        {stage.timeRange}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5EED8]/60 max-w-xs">
                        {stage.phaseLabel}
                      </p>
                    </motion.div>

                    {/* Horizontal Connector + Interactive Stage Card */}
                    <div
                      className={`relative flex items-center ${
                        isCardLeft
                          ? 'md:col-start-1 md:row-start-1 md:justify-end md:pr-4'
                          : 'md:col-start-3 md:row-start-1 md:justify-start md:pl-4'
                      }`}
                    >
                      {/* Animated horizontal connecting line linking spine ring to card */}
                      <motion.span
                        aria-hidden="true"
                        initial={prefersReducedMotion ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-5 h-[2px] z-10 ${
                          isCardLeft ? 'right-0 origin-right' : 'left-0 origin-left'
                        }`}
                        style={{ backgroundColor: stage.color }}
                      />

                      {/* Mobile connector line from left spine to card */}
                      <span
                        aria-hidden="true"
                        className="md:hidden absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-[2px]"
                        style={{ backgroundColor: stage.color }}
                      />

                      <motion.button
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: isCardLeft ? -32 : 32, y: 16 }
                        }
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative w-full text-left border-2 border-[#F5EED8]/25 bg-[#071426] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                        style={{
                          boxShadow: `6px 6px 0 0 ${stage.color}`,
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/15">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="border border-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-black uppercase tabular-nums"
                              style={{
                                backgroundColor: stage.color,
                                color: stage.color === '#FFC247' ? '#050505' : '#FFFFFF',
                              }}
                            >
                              {stage.timeRange}
                            </span>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F5EED8]/65">
                              BLOCK {stage.stageNum}
                            </span>
                          </div>

                          <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[#FFC247] group-hover:underline">
                            INSPECT →
                          </span>
                        </div>

                        <h3 className="font-sans text-lg sm:text-xl font-black uppercase tracking-tight text-white group-hover:text-[#FFC247] transition-colors">
                          {stage.title}
                        </h3>

                        <p className="mt-2 font-serif text-sm text-[#F5EED8]/80 leading-relaxed">
                          {stage.shortDesc}
                        </p>

                        <ul className="mt-3.5 grid sm:grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-xs text-[#F5EED8]/85">
                          {stage.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span
                                className="font-black shrink-0"
                                style={{ color: stage.color }}
                              >
                                ▪
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="mt-14 text-center font-mono text-xs font-bold uppercase tracking-widest text-[#F5EED8]/70"
          >
            VENUE: {EVENT_CONFIG.venue} · ORGANISED BY {EVENT_CONFIG.organiser}
          </motion.p>
        </div>

        {/* Interactive Stage Inspector Modal */}
        <AnimatePresence>
          {activeStage && selectedIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIdx(null)}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`Stage ${activeStage.stageNum}: ${activeStage.title}`}
                className="relative w-full max-w-2xl border-3 border-[#F5EED8] bg-[#071426] text-[#F5EED8] shadow-[8px_8px_0_0_#FF4B18] max-h-[90vh] overflow-y-auto"
              >
                <div
                  className="flex items-center justify-between px-5 py-3 border-b-2 border-[#050505]"
                  style={{
                    backgroundColor: activeStage.color,
                    color: activeStage.color === '#FFC247' ? '#050505' : '#FFFFFF',
                  }}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest">
                    <Clock className="size-3.5" />
                    <span>
                      BLOCK {activeStage.stageNum} · {activeStage.timeRange}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(null)}
                    aria-label="Close stage details"
                    className="size-7 border-2 border-[#050505] bg-white text-[#050505] flex items-center justify-center hover:bg-[#050505] hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="p-6 space-y-5">
                  <div>
                    <span className="inline-block font-mono text-[10px] font-black uppercase tracking-widest px-2 py-0.5 border border-[#FFC247] bg-[#050505] text-[#FFC247] mb-2">
                      {activeStage.phaseLabel}
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl font-black uppercase text-white">
                      {activeStage.title}
                    </h3>
                    <p className="mt-2 font-serif text-base text-[#F5EED8]/85 leading-relaxed">
                      {activeStage.shortDesc}
                    </p>
                  </div>

                  <div className="border border-white/20 bg-[#050505] p-4">
                    <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#FFC247] mb-2.5">
                      SESSION CHECKLIST
                    </p>
                    <ul className="space-y-2 text-xs font-mono text-[#F5EED8]">
                      {activeStage.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="size-3.5 text-[#008B69] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#FFC247]/40 bg-[#FFC247]/10 p-4 flex items-start gap-2.5">
                    <Sparkles className="size-4 text-[#FFC247] shrink-0 mt-0.5" />
                    <div className="font-mono text-xs text-[#F5EED8]">
                      <span className="font-black uppercase text-[#FFC247]">INVICTUS TIP: </span>
                      {activeStage.proTip}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx(
                          (selectedIdx - 1 + TIMELINE_STAGES.length) % TIMELINE_STAGES.length
                        )
                      }
                      className="inline-flex items-center gap-1.5 border border-white/30 bg-[#050505] px-3 py-1.5 font-mono text-xs font-black uppercase text-white hover:bg-[#FFC247] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="size-3.5" />
                      <span>PREV BLOCK</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedIdx((selectedIdx + 1) % TIMELINE_STAGES.length)}
                      className="inline-flex items-center gap-1.5 border border-white/30 bg-[#050505] px-3 py-1.5 font-mono text-xs font-black uppercase text-white hover:bg-[#FFC247] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <span>NEXT BLOCK</span>
                      <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <PixelDivider topBg="#050505" bottomFill="#F5EED8" patternId="pixel-steps-paper-timeline" />
    </>
  );
}
