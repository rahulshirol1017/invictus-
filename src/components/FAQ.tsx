import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CornerDownRight, Sparkles, Terminal } from 'lucide-react';
import { EVENT_CONFIG, FAQS, FAQItem } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { MarqueeStrip, PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

const CATEGORIES: FAQItem['category'][] = [
  'ALL',
  'ELIGIBILITY',
  'FORMAT',
  'LOGISTICS',
];

const FAQ_MARQUEE = [
  '100% FREE PARTICIPATION',
  'EXACTLY 3 MEMBERS PER TEAM',
  'OPEN REGISTRATION FOR ALL TEAMS',
  'TOP 16 TEAMS SHORTLISTED FOR BUILDATHON',
  '4 INNOVATION DOMAINS',
  '1ST & 2ND PLACE PRIZES',
];

interface FAQProps {
  onOpenPageModal?: (route: string) => void;
}

export function FAQ({ onOpenPageModal }: FAQProps) {
  const [category, setCategory] = useState<FAQItem['category']>('ALL');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter((item) => {
    const matchesCat = category === 'ALL' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <section
        id="faq"
        data-surface="paper"
        className="tone-paper relative overflow-x-clip py-16 md:py-24"
      >
        <BelgaumBackdrop sectionCode="10" mirrored />

        <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-6xl mx-auto space-y-8">
          {/* Header matching GoaBuilds Screenshot 3 */}
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-[#050505] pb-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4B18]">
                    §10 — KNOWLEDGE BASE
                  </p>
                  <span className="px-2 py-0.5 border border-[#050505] bg-white text-[10px] font-mono font-bold tracking-wider text-[#050505]">
                    {EVENT_CONFIG.shortMark} · BELAGAVI
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[clamp(40px,7vw,104px)] uppercase leading-[0.86] tracking-[0.005em] text-[#050505]">
                  FREQUENTLY ASKED QUESTIONS
                </h2>
                <p className="mt-3 max-w-[52ch] font-serif text-base text-[#050505]/85 leading-relaxed">
                  Everything you need to know about open registration, Team of 3 rules, Stage 01
                  ideation, Final 16 shortlisting, domains, and prizes.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-3.5 py-1.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_0_#050505] shrink-0 self-start md:self-auto">
                <span>11 QUESTIONS · TERMINAL READY</span>
              </div>
            </div>
          </RevealBlock>

          {/* Dark Terminal FAQ Console matching GoaBuilds Screenshot 3 */}
          <RevealBlock delayMs={100}>
            <div className="border-3 sm:border-4 border-[#050505] bg-[#050505] shadow-[8px_8px_0_0_#050505] overflow-hidden">
              {/* Terminal Titlebar */}
              <div className="border-b-2 border-[#050505] bg-[#071426] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-2">
                  <span className="size-3 bg-[#FF4B18] border border-white/20 inline-block" />
                  <span className="size-3 bg-[#FFC247] border border-white/20 inline-block" />
                  <span className="size-3 bg-[#008B69] border border-white/20 inline-block" />
                  <span className="ml-2 font-mono text-[11px] font-bold text-[#F5EED8] uppercase tracking-widest hidden sm:inline-block">
                    INVICTUS TECH CLUB — FAQ CONSOLE
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#FFC247]">
                  <Terminal className="size-3.5 text-[#FFC247]" />
                  <span>11 ENTRIES</span>
                </div>
              </div>

              {/* Search & Category Tabs */}
              <div className="border-b border-white/15 bg-[#050505] p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div className="relative flex-1">
                  <div className="flex items-center gap-2 border border-white/25 bg-[#071426] px-3.5 py-2 text-white focus-within:border-[#FFC247]">
                    <span className="font-mono text-xs font-bold text-[#008B69]">$</span>
                    <span className="font-mono text-xs text-[#FFC247] shrink-0">search</span>
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setOpenIndex(0);
                      }}
                      placeholder="Filter FAQ (e.g. free, unlimited, ideation, 16, domains, prizes)..."
                      className="w-full bg-transparent font-mono text-xs text-white placeholder:text-white/45 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold uppercase">
                  {CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategory(cat);
                          setOpenIndex(0);
                        }}
                        className={`px-2.5 py-1.5 border transition-all cursor-pointer ${
                          active
                            ? 'border-[#FFC247] bg-[#FFC247] text-[#050505] font-black shadow-[2px_2px_0_0_#FF4B18]'
                            : 'border-white/25 bg-white/5 text-white/80 hover:text-white hover:border-white/50'
                        }`}
                      >
                        [{cat}]
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FAQ Accordion List */}
              <div className="bg-[#050505] p-4 sm:p-6 divide-y divide-white/10 space-y-1">
                {filtered.length === 0 ? (
                  <div className="py-10 text-center font-mono text-xs text-white/70">
                    No matching entries for &quot;{query}&quot; in [{category}].{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setCategory('ALL');
                      }}
                      className="text-[#FFC247] underline ml-1 cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    const num = String(FAQS.indexOf(item) + 1).padStart(2, '0');
                    return (
                      <div key={item.question} className="pt-3 pb-3">
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-start sm:items-center justify-between gap-4 text-left group cursor-pointer py-2 focus:outline-none"
                        >
                          <div className="flex items-start sm:items-center gap-3">
                            <span
                              className={`font-mono text-xs font-bold shrink-0 transition-colors ${
                                isOpen
                                  ? 'text-[#FF4B18]'
                                  : 'text-white/50 group-hover:text-[#FFC247]'
                              }`}
                            >
                              [{num}]
                            </span>
                            <span className="font-mono text-sm sm:text-base font-black text-white group-hover:text-[#FFC247] transition-colors leading-snug">
                              {item.question}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="hidden sm:inline-block font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-white/25 text-white/65">
                              {item.category}
                            </span>
                            <span
                              className={`size-6 flex items-center justify-center border border-white/30 font-mono text-xs transition-transform duration-200 ${
                                isOpen
                                  ? 'bg-[#FF4B18] text-white rotate-90'
                                  : 'bg-white/10 text-white group-hover:bg-white/20'
                              }`}
                            >
                              ▶
                            </span>
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 ml-7 sm:ml-9 p-4 sm:p-5 border border-white/20 bg-[#071426] text-[#F5EED8] font-serif text-sm sm:text-base leading-relaxed space-y-3">
                                <div className="flex items-center gap-2 font-mono text-[10px] text-[#008B69] font-bold uppercase tracking-wider pb-2 border-b border-white/10">
                                  <CornerDownRight className="size-3 text-[#FF4B18]" />
                                  <span>INVICTUS ORGANIZER RESPONSE</span>
                                </div>
                                <p>{item.answer}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Console Bottom Bar */}
              <div className="border-t border-white/15 bg-[#071426] px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-white font-mono text-xs">
                <div className="flex items-center gap-2 text-white/80">
                  <Sparkles className="size-3.5 text-[#FFC247]" />
                  <span>STILL HAVE QUESTIONS ABOUT IDEATION OR SHORTLISTING?</span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`tel:${EVENT_CONFIG.contact.phone}`}
                    className="text-[#FFC247] hover:underline font-bold"
                  >
                    CALL {EVENT_CONFIG.contact.person.toUpperCase()} ({EVENT_CONFIG.contact.phone}) ↗
                  </a>
                  <span className="text-white/30">•</span>
                  <button
                    type="button"
                    onClick={() => onOpenPageModal?.('/rules')}
                    className="inline-flex items-center gap-1 text-white hover:text-[#FFC247] cursor-pointer"
                  >
                    <span>RULES &amp; GUIDELINES</span>
                    <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <MarqueeStrip
        items={FAQ_MARQUEE}
        bgClass="bg-[#050505]"
        textClass="text-[#F5EED8]"
        borderClass="border-[#FF4B18]"
      />

      <PixelDivider topBg="#050505" bottomFill="#050505" patternId="pixel-steps-cta" />
    </>
  );
}
