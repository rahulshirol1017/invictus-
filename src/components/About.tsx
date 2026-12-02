import { EVENT_CONFIG } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

const EVENT_SPECS = [
  { key: 'ORGANISER', value: 'INVICTUS (Student Technical Club)' },
  { key: 'PARTICIPATION FEE', value: '100% FREE' },
  { key: 'REGISTRATION', value: 'Open to all eligible teams' },
  { key: 'TEAM SIZE', value: 'Exactly 3 members per team' },
  { key: 'ELIGIBILITY', value: 'First-year students / Freshers' },
  { key: 'PROCESS', value: 'Two-Stage: Ideation → Final 16 Buildathon' },
];

export function About() {
  return (
    <>
      <section
        id="about"
        data-surface="paper"
        className="tone-paper relative overflow-x-clip py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="02" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <RevealBlock>
            <header className="mb-10 flex flex-wrap gap-4 border-b-3 border-[#050505] pb-4 items-end justify-between">
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                  §02 — ABOUT THE EVENT · {EVENT_CONFIG.organiser}
                </p>
                <h2
                  className="mt-2 font-display text-[clamp(36px,5.8vw,88px)] uppercase leading-[0.88] tracking-[0.005em] text-[#050505]"
                  style={{ textWrap: 'balance' }}
                >
                  YOUR IDEA COULD BE THE NEXT BIG THING.
                </h2>
              </div>
              <p className="max-w-[38ch] font-serif text-base text-[#050505]/80 leading-relaxed">
                Open ideation for all registered first-year teams. Only 16 teams advance to the
                eight-hour buildathon.
              </p>
            </header>
          </RevealBlock>

          {/* Editorial 2-Column Split: Left Prose + Right Structured Club Dossier */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <RevealBlock delayMs={80} className="lg:col-span-7 space-y-6">
              <p className="font-serif text-[clamp(21px,2.2vw,28px)] leading-[1.4] text-[#050505] tracking-tight max-w-[42ch]">
                {EVENT_CONFIG.eventName} brings first-year students together to explore ideas, solve
                problems and experience the excitement of building something from scratch.
              </p>
              <p className="font-serif text-lg leading-[1.7] text-[#050505]/85 max-w-[58ch]">
                You don&apos;t need to be an expert. You need curiosity, creativity and a team of
                three.
              </p>
              <p className="font-serif text-lg leading-[1.7] text-[#050505]/85 max-w-[58ch]">
                Start with an idea, participate in the ideation stage, and earn your place among the
                16 shortlisted teams that move forward to the hackathon.
              </p>

              {/* Horizontal Editorial Callout Bar */}
              <div className="pt-4 border-t-2 border-[#050505]/20 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                <span>01 · FREE ENTRY</span>
                <span aria-hidden="true" className="text-[#FF4B18]">
                  /
                </span>
                <span>02 · OPEN REGISTRATION</span>
                <span aria-hidden="true" className="text-[#FF4B18]">
                  /
                </span>
                <span>03 · TEAM OF 3</span>
                <span aria-hidden="true" className="text-[#FF4B18]">
                  /
                </span>
                <span>04 · TOP 16 SHORTLISTED</span>
              </div>
            </RevealBlock>

            {/* Right Architectural Dossier Sheet */}
            <RevealBlock delayMs={160} className="lg:col-span-5">
              <div className="border-3 border-[#050505] bg-white shadow-[7px_7px_0_0_#050505]">
                <div className="flex items-center justify-between border-b-2 border-[#050505] bg-[#FFC247] px-5 py-3">
                  <span className="font-mono text-xs font-black uppercase tracking-[0.18em] text-[#050505]">
                    EVENT BRIEF // INVICTUS
                  </span>
                  <span className="font-pixel text-[9px] text-[#050505]">FRESHERS</span>
                </div>

                <dl className="divide-y-2 divide-[#050505]/15 px-5 py-2">
                  {EVENT_SPECS.map((row) => (
                    <div
                      key={row.key}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#050505]/65 shrink-0">
                        {row.key}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm font-black text-[#050505] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t-2 border-[#050505] bg-[#071426] px-5 py-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#FFC247]">
                  <span>VENUE: {EVENT_CONFIG.venue}</span>
                  <span>8 HOURS</span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <PixelDivider topBg="#F5EED8" bottomFill="#FFF8E7" patternId="pixel-steps-cream-about" />
    </>
  );
}
