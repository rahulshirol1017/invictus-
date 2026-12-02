import { BrainCircuit, GraduationCap, HeartPulse, Lightbulb } from 'lucide-react';
import { DOMAINS, EVENT_CONFIG } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { MarqueeStrip, PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

const DOMAINS_MARQUEE = [
  '01. HEALTHCARE',
  '02. OPEN INNOVATION',
  '03. AI / ML',
  '04. EDUCATION',
  'TEAM OF 3 MEMBERS · 100% FREE',
  'OPEN REGISTRATION → TOP 16 SHORTLISTED',
];

function DomainIcon({ num }: { num: string }) {
  if (num === '01') return <HeartPulse className="size-7" />;
  if (num === '02') return <Lightbulb className="size-7" />;
  if (num === '03') return <BrainCircuit className="size-7" />;
  return <GraduationCap className="size-7" />;
}

export function Tracks() {
  return (
    <>
      <section
        id="domains"
        data-surface="cream"
        className="tone-cream relative overflow-x-clip scroll-mt-24 py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="03" mirrored />

        <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-6xl mx-auto space-y-10">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-3 border-[#050505] pb-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §03 — FOUR INNOVATION DOMAINS · {EVENT_CONFIG.eventName}
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(36px,6vw,88px)] uppercase leading-[0.88] tracking-tight text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  FOUR DOMAINS. INFINITE POSSIBILITIES.
                </h2>
                <p className="mt-2 font-serif text-base text-[#050505]/80 max-w-[54ch] leading-relaxed">
                  Choose one of these four official domains with your team of three in Stage 01
                  (Ideation Round) and build your proposal for a spot in the Final 16.
                </p>
              </div>

              <div className="inline-flex items-center border-2 border-[#050505] bg-[#FFC247] text-[#050505] px-4 py-2 font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0_0_#050505] shrink-0">
                EXACTLY 4 DOMAINS
              </div>
            </div>
          </RevealBlock>

          {/* Four Distinctive Architectural Domain Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOMAINS.map((domain, idx) => (
              <RevealBlock key={domain.num} delayMs={idx * 90}>
                <article className="relative h-full border-3 border-[#050505] bg-white shadow-[6px_6px_0_0_#050505] flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5">
                  <div>
                    <div
                      className="px-6 py-4 flex items-center justify-between gap-3 border-b-2 border-[#050505]"
                      style={{ backgroundColor: domain.headerBg, color: domain.headerText }}
                    >
                      <div className="flex items-center gap-3">
                        <DomainIcon num={domain.num} />
                        <div>
                          <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] opacity-90">
                            {domain.tag}
                          </p>
                          <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight leading-none mt-0.5">
                            {domain.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-pixel text-[11px] border-2 border-[#050505] bg-white text-[#050505] px-2.5 py-1 shadow-[2px_2px_0_0_#050505] shrink-0">
                        {domain.num}
                      </span>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="font-serif text-base sm:text-lg text-[#050505] leading-relaxed">
                        {domain.desc}
                      </p>

                      <ul className="space-y-2 pt-3 border-t-2 border-[#050505]/10">
                        {domain.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2.5 font-mono text-xs font-bold text-[#050505]/85"
                          >
                            <span className="mt-0.5 size-4 border border-[#050505] bg-[#FFC247] flex items-center justify-center shrink-0 text-[9px] font-black text-[#050505]">
                              ✓
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip
        items={DOMAINS_MARQUEE}
        bgClass="bg-[#087FE5]"
        textClass="text-[#FFFFFF]"
        borderClass="border-[#050505]"
        reverse
      />

      <PixelDivider topBg="#087FE5" bottomFill="#F5EED8" patternId="pixel-steps-paper-domains" />
    </>
  );
}
