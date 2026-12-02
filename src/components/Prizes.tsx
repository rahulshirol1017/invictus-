import { Lock, Trophy } from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

const PODIUM_CARDS = [
  {
    rank: EVENT_CONFIG.prizes.firstPlace.rank,
    title: EVENT_CONFIG.prizes.firstPlace.title,
    amount: EVENT_CONFIG.prizes.firstPlace.amount,
    desc: EVENT_CONFIG.prizes.firstPlace.desc,
    badgeBg: '#FF4B18',
    badgeText: '#FFFFFF',
    panelTint: 'from-[#FFF8E7] via-[#fef3c7] to-[#fed7aa]',
  },
  {
    rank: EVENT_CONFIG.prizes.secondPlace.rank,
    title: EVENT_CONFIG.prizes.secondPlace.title,
    amount: EVENT_CONFIG.prizes.secondPlace.amount,
    desc: EVENT_CONFIG.prizes.secondPlace.desc,
    badgeBg: '#FFC247',
    badgeText: '#050505',
    panelTint: 'from-[#FFFFFF] via-[#FFF8E7] to-[#fef3c7]',
  },
];

export function Prizes() {
  return (
    <>
      <section
        id="prizes"
        data-surface="cream"
        className="tone-cream relative overflow-x-clip py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="07" mirrored />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <RevealBlock>
            <header className="mb-8 flex flex-wrap gap-4 border-b-3 border-[#050505] pb-4 items-end justify-between">
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §07 — PRIZE SECTION · 1ST &amp; 2ND PLACE ONLY
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(38px,6vw,92px)] uppercase leading-[0.88] tracking-[0.005em] text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  TWO WINNERS. ONE BIG EXPERIENCE.
                </h2>
              </div>
              <p className="max-w-[40ch] font-serif text-base text-[#050505]/80 leading-relaxed">
                The prize details are coming soon. Bring your best idea and get ready to compete.
              </p>
            </header>
          </RevealBlock>

          {/* Dashed Prize Notice Bar (matching GoaBuilds Screenshot 2) */}
          <RevealBlock delayMs={70}>
            <div className="mb-8 border-2 border-dashed border-[#050505]/50 bg-white/80 px-5 py-3 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">
              <span className="inline-flex items-center gap-2">
                <Lock className="size-3.5 text-[#FF4B18]" />
                <span>
                  THE PRIZE DETAILS ARE COMING SOON · FIRST PLACE &amp; SECOND PLACE ONLY (EDITABLE)
                </span>
              </span>
            </div>
          </RevealBlock>

          {/* Two Prominent Architectural Prize Panels */}
          <div className="grid gap-8 md:grid-cols-2">
            {PODIUM_CARDS.map((card, idx) => (
              <RevealBlock key={card.rank} delayMs={120 + idx * 100}>
                <article
                  className={`h-full border-3 border-[#050505] bg-gradient-to-br ${card.panelTint} p-6 sm:p-8 shadow-[8px_8px_0_0_#050505] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className="inline-flex items-center gap-2 border-2 border-[#050505] px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.18em] shadow-[2px_2px_0_0_#050505]"
                        style={{ backgroundColor: card.badgeBg, color: card.badgeText }}
                      >
                        <Trophy className="size-3.5" />
                        <span>{card.rank}</span>
                      </span>

                      <span className="border-2 border-[#050505] bg-white px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-[#050505]">
                        ANNOUNCING SOON
                      </span>
                    </div>

                    <h3 className="font-pixel text-lg sm:text-xl uppercase tracking-wide text-[#050505]">
                      {card.rank}
                    </h3>

                    <p className="mt-3 font-serif text-base leading-relaxed text-[#050505]/85">
                      {card.desc}
                    </p>
                  </div>

                  {/* Black Reward Vault Display (matching GoaBuilds Screenshot 2) */}
                  <div className="mt-7 border-3 border-[#050505] bg-[#050505] px-5 py-4 flex items-center justify-between gap-4 shadow-[4px_4px_0_0_#050505]">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5EED8]/70 block">
                        PRIZE AMOUNT
                      </span>
                      <span className="font-mono text-[10px] uppercase text-[#FFC247]/80">
                        TO BE REVEALED
                      </span>
                    </div>
                    <div className="font-pixel text-xl sm:text-2xl text-[#FFC247] tracking-[0.22em] tabular-nums">
                      [ {card.amount} ]
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <PixelDivider topBg="#FFF8E7" bottomFill="#F5EED8" patternId="pixel-steps-paper-details" />
    </>
  );
}
