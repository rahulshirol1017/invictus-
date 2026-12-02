import { Cpu, Flame, Lightbulb, Rocket, Trophy, Users } from 'lucide-react';
import { EVENT_CONFIG, WHY_JOIN_CARDS } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

function WhyCardIcon({ idx, color }: { idx: number; color: string }) {
  const props = { className: 'size-6', style: { color } };
  if (idx === 0) return <Lightbulb {...props} />;
  if (idx === 1) return <Users {...props} />;
  if (idx === 2) return <Cpu {...props} />;
  if (idx === 3) return <Flame {...props} />;
  if (idx === 4) return <Trophy {...props} />;
  return <Rocket {...props} />;
}

export function WhyParticipate() {
  return (
    <>
      <section
        id="why-join"
        data-surface="paper"
        className="tone-paper relative overflow-x-clip bg-paper py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="06" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <RevealBlock>
            <header className="mb-10 flex flex-wrap gap-4 border-b-3 border-[#050505] pb-4 items-end justify-between">
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §06 — WHY PARTICIPATE · {EVENT_CONFIG.shortMark}
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(36px,6vw,88px)] uppercase leading-[0.88] tracking-[0.005em] text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  YOUR FIRST YEAR. YOUR FIRST BIG OPPORTUNITY.
                </h2>
              </div>
              <p className="max-w-[40ch] font-serif text-base text-[#050505]/80 leading-relaxed">
                Step into Stage 01, pitch your team&apos;s idea, and earn your spot in the Final 16.
              </p>
            </header>
          </RevealBlock>

          {/* Crisp Architectural 3x2 Ruled Grid */}
          <RevealBlock delayMs={90}>
            <div className="border-t-3 border-l-3 border-[#050505] bg-white shadow-[7px_7px_0_0_#050505] grid md:grid-cols-2 lg:grid-cols-3">
              {WHY_JOIN_CARDS.map((card, idx) => (
                <div
                  key={card.num}
                  className="border-r-3 border-b-3 border-[#050505] p-6 sm:p-7 flex flex-col justify-between bg-white hover:bg-[#FFF8E7] transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center justify-center p-2 border-2 border-[#050505] bg-[#F5EED8]">
                        <WhyCardIcon
                          idx={idx}
                          color={card.accent === '#071426' ? '#050505' : card.accent}
                        />
                      </span>
                      <span className="font-mono text-xs font-black tracking-widest text-[#050505]/50">
                        {card.num} / {card.tag}
                      </span>
                    </div>

                    <h3 className="font-sans text-lg font-black uppercase tracking-tight text-[#050505]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 font-serif text-base leading-relaxed text-[#050505]/85">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#050505]/15 font-mono text-[10px] font-bold uppercase tracking-wider text-[#050505]/65">
                    {EVENT_CONFIG.eventName}
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <PixelDivider topBg="#F5EED8" bottomFill="#FFF8E7" patternId="pixel-steps-cream-prizes" />
    </>
  );
}
