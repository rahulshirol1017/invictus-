import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, Shield } from 'lucide-react';
import { DOMAINS, EVENT_CONFIG } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { RevealBlock } from './ScrollReveal';

interface RulesPageProps {
  onBackHome: () => void;
  onOpenRegister: () => void;
}

interface RuleBlock {
  number: string;
  tag: string;
  accentBg: string;
  accentText: string;
  title: string;
  summary: string;
  items: { label: string; detail: string; editable?: boolean }[];
}

const RULE_SECTIONS: RuleBlock[] = [
  {
    number: '01',
    tag: 'PARTICIPATION',
    accentBg: '#FFC247',
    accentText: '#050505',
    title: 'Event Participation Rules',
    summary:
      'Core eligibility and registration structure for INVICTUS TECH CLUB, organised by INVICTUS.',
    items: [
      {
        label: 'Participation Fee',
        detail: `${EVENT_CONFIG.participationFee} — 100% free entry for open ideation registration and the Final 16 buildathon.`,
      },
      {
        label: 'Target Participants',
        detail: `${EVENT_CONFIG.targetAudience}.`,
      },
      {
        label: 'Initial Registration',
        detail:
          'Registration is open to all eligible teams with zero initial team cap prior to ideation evaluation.',
      },
      {
        label: 'Verification & Check-In Policy',
        detail:
          'Valid student identification and on-site verification requirements apply at venue check-in.',
        editable: true,
      },
    ],
  },
  {
    number: '02',
    tag: 'TEAM STRUCTURE',
    accentBg: '#087FE5',
    accentText: '#FFFFFF',
    title: 'Team Requirements',
    summary: 'Squad size and composition rules enforced from Stage 01 through Stage 02.',
    items: [
      {
        label: 'Exact Team Size',
        detail: 'Every participating team must consist of exactly 3 members.',
      },
      {
        label: 'Solo & Oversized Entries',
        detail: 'Individual entries and teams of 2 or 4+ members are not eligible.',
      },
      {
        label: 'Cross-Department Squads & Substitutions',
        detail:
          'Rules governing branch combinations and pre-check-in teammate replacements are managed by INVICTUS coordinators.',
        editable: true,
      },
    ],
  },
  {
    number: '03',
    tag: 'STAGE 01',
    accentBg: '#008B69',
    accentText: '#FFFFFF',
    title: 'Ideation-Stage Guidelines',
    summary:
      'Every registered team presents an original concept in one of the four official innovation domains.',
    items: [
      {
        label: 'Official Domains (4)',
        detail: `Teams must align their idea with one domain: ${DOMAINS.map((d) => d.title).join(', ')}.`,
      },
      {
        label: 'Core Deliverables',
        detail:
          'Identify a clear real-world problem, develop a proposed solution, and present your idea for Stage 01 evaluation.',
      },
      {
        label: 'Ideation Pitch Format & Duration',
        detail:
          'Exact slide template, submission deadline, and pitch slot duration will be announced via INVICTUS organiser updates.',
        editable: true,
      },
    ],
  },
  {
    number: '04',
    tag: 'SHORTLISTING',
    accentBg: '#FF4B18',
    accentText: '#FFFFFF',
    title: 'Shortlisting Process',
    summary:
      'How open ideation entries narrow down to the Final 16 teams invited to the buildathon.',
    items: [
      {
        label: 'Selection Cap',
        detail: `Only the top ${EVENT_CONFIG.shortlistedLimit} teams from Stage 01 ideation are shortlisted for the Stage 02 buildathon.`,
      },
      {
        label: 'Ideation Judging Focus',
        detail:
          'Proposals are reviewed across originality, problem identification, domain relevance, feasibility, and potential impact.',
      },
      {
        label: 'Finalist Notification & Tie-Breakers',
        detail:
          'Shortlist announcement timing and tie-breaking procedures remain configurable by the INVICTUS judging panel.',
        editable: true,
      },
    ],
  },
  {
    number: '05',
    tag: 'STAGE 02',
    accentBg: '#071426',
    accentText: '#FFC247',
    title: 'Final Buildathon Rules',
    summary:
      `On-site guidelines for the 16 shortlisted finalist teams competing at ${EVENT_CONFIG.venue}.`,
    items: [
      {
        label: 'Schedule Separation',
        detail: `Registration & Check-In runs ${EVENT_CONFIG.registrationHours}, followed by the ${EVENT_CONFIG.durationLabel} (${EVENT_CONFIG.hackathonHours}).`,
      },
      {
        label: 'Build Originality',
        detail:
          'Shortlisted teams are expected to build and demonstrate working prototypes developed during the 8-hour hackathon hours.',
      },
      {
        label: 'Equipment, Internet & Pre-Built Resources',
        detail:
          'Bring valid IDs and laptops/chargers; policies on starter templates, AI tooling, and lab equipment are set per INVICTUS briefing.',
        editable: true,
      },
    ],
  },
  {
    number: '06',
    tag: 'DEMO & AWARDS',
    accentBg: '#FFC247',
    accentText: '#050505',
    title: 'Submission & Pitching Guidelines',
    summary:
      'Final showcase expectations and official winner recognition for the Final 16 buildathon.',
    items: [
      {
        label: 'Afternoon Showcase (5:00 PM – 5:45 PM)',
        detail:
          'Teams present the problem, explain their solution, demonstrate the working prototype live, and answer judges’ questions.',
      },
      {
        label: 'Buildathon Evaluation Criteria',
        detail:
          'Final builds are assessed on innovation, technical implementation, functionality, practical usefulness, and presentation.',
      },
      {
        label: 'Official Prize Positions',
        detail:
          'Awards are presented strictly for First Place and Second Place during the 5:45 PM – 6:00 PM Winner Announcement.',
      },
      {
        label: 'Code & Demo Submission Channel',
        detail:
          'Exact repository upload or submission form instructions will be shared on-site during check-in.',
        editable: true,
      },
    ],
  },
  {
    number: '07',
    tag: 'CONDUCT',
    accentBg: '#008B69',
    accentText: '#FFFFFF',
    title: 'Code of Conduct',
    summary:
      'Shared standards keeping INVICTUS TECH CLUB welcoming, fair, and focused on learning.',
    items: [
      {
        label: 'Fresher-Friendly Respect',
        detail:
          'Treat every teammate, competing team, mentor, judge, and club volunteer with respect across ideation and buildathon stages.',
      },
      {
        label: 'Academic & Technical Integrity',
        detail:
          'Present honest work built by your 3-member team without plagiarizing or disrupting another team’s workspace.',
      },
      {
        label: 'Venue Care & Coordinator Escalation',
        detail:
          `Follow lab safety instructions at ${EVENT_CONFIG.venue}; any conduct escalation protocol remains editable per INVICTUS notice.`,
        editable: true,
      },
    ],
  },
];

export function RulesPage({ onBackHome, onOpenRegister }: RulesPageProps) {
  return (
    <section
      id="rules-page"
      data-surface="paper"
      className="tone-paper relative min-h-screen overflow-x-clip bg-[#F5EED8] pt-24 pb-20 sm:pt-28 sm:pb-24 text-[#050505]"
    >
      <BelgaumBackdrop sectionCode="RULES" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-10 space-y-10">
        {/* Top Action Breadcrumb */}
        <RevealBlock>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#050505] pb-6">
            <div className="space-y-3">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 border-2 border-[#050505] bg-white px-3.5 py-1.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[2px_2px_0_0_#050505] hover:bg-[#FFC247] transition-colors cursor-pointer"
              >
                <ArrowLeft className="size-3.5" />
                <span>BACK TO EVENT HOME</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 border-2 border-[#050505] bg-[#FFC247] px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.16em] text-[#050505] shadow-[2px_2px_0_0_#050505]">
                  <FileText className="size-3.5" />
                  <span>OFFICIAL POLICY GUIDE · /RULES</span>
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF4B18]">
                  ORGANISED BY {EVENT_CONFIG.organiser}
                </span>
              </div>

              <h1
                className="font-display text-[clamp(42px,6.5vw,92px)] uppercase leading-[0.88] tracking-tight text-[#050505]"
                style={{ textWrap: 'balance' }}
              >
                RULES &amp; GUIDELINES
              </h1>

              <p className="max-w-2xl font-serif text-base sm:text-lg text-[#050505]/85 leading-relaxed">
                Participation guidelines, team composition, Stage 01 ideation rules, Final 16
                shortlisting, and on-site buildathon standards for {EVENT_CONFIG.eventName}.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 border-2.5 border-[#050505] bg-[#FF4B18] px-5 py-3 font-mono text-xs font-black uppercase tracking-wider text-white shadow-[4px_4px_0_0_#050505] hover:bg-[#050505] hover:text-[#FFC247] transition-colors cursor-pointer"
              >
                <span>REGISTER YOUR TEAM</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        </RevealBlock>

        {/* Editable Policy Notice Banner */}
        <RevealBlock delayMs={60}>
          <div className="border-2 border-[#050505] bg-[#FFF8E7] p-4 sm:p-5 shadow-[4px_4px_0_0_#050505] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <Shield className="size-5 shrink-0 text-[#FF4B18] mt-0.5 sm:mt-0" />
              <p className="font-mono text-xs text-[#050505] leading-relaxed">
                <strong>POLICY NOTE:</strong> Core event rules are fixed above. Operational items
                marked <span className="bg-[#FFC247] px-1.5 py-0.5 font-black">EDITABLE</span> may
                be finalised by INVICTUS coordinators prior to event day.
              </p>
            </div>
            <span className="font-mono text-[11px] font-black uppercase tracking-wider text-[#008B69] shrink-0">
              VENUE: {EVENT_CONFIG.venue}
            </span>
          </div>
        </RevealBlock>

        {/* 7 Policy Sections */}
        <div className="space-y-6">
          {RULE_SECTIONS.map((sec, idx) => (
            <RevealBlock key={sec.number} delayMs={Math.min(idx * 50, 250)}>
              <article className="border-3 border-[#050505] bg-white shadow-[6px_6px_0_0_#050505] overflow-hidden">
                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#050505] px-5 py-3.5 sm:px-6"
                  style={{ backgroundColor: sec.accentBg, color: sec.accentText }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-pixel text-xs sm:text-sm uppercase">
                      {sec.number}. {sec.title}
                    </span>
                  </div>
                  <span className="border border-current px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.16em]">
                    {sec.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <p className="font-serif text-base text-[#050505]/85 leading-relaxed border-b border-[#050505]/15 pb-3">
                    {sec.summary}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-4">
                    {sec.items.map((item) => (
                      <li
                        key={item.label}
                        className="border-2 border-[#050505]/20 bg-[#FFF8E7] p-4 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="flex items-center gap-1.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                            <CheckCircle2 className="size-3.5 shrink-0 text-[#008B69]" />
                            <span>{item.label}</span>
                          </h3>
                          {item.editable && (
                            <span className="shrink-0 border border-[#050505] bg-[#FFC247] px-1.5 py-0.5 font-mono text-[9px] font-black uppercase text-[#050505]">
                              EDITABLE
                            </span>
                          )}
                        </div>
                        <p className="font-serif text-sm text-[#050505]/85 leading-relaxed">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>

        {/* Bottom Navigation Callout */}
        <RevealBlock delayMs={120}>
          <div className="border-3 border-[#050505] bg-[#071426] p-6 sm:p-8 text-[#F5EED8] shadow-[6px_6px_0_0_#FF4B18] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#FFC247]">
                READY FOR STAGE 01?
              </p>
              <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-white">
                FORM YOUR TEAM OF THREE AND PITCH YOUR IDEA.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 border-2 border-[#F5EED8] bg-transparent px-4 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#F5EED8] hover:bg-[#F5EED8] hover:text-[#050505] transition-colors cursor-pointer"
              >
                <ArrowLeft className="size-3.5" />
                <span>EVENT OVERVIEW</span>
              </button>
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_0_#FF4B18] hover:bg-white transition-colors cursor-pointer"
              >
                <span>REGISTER NOW</span>
                <ArrowUpRight className="size-3.5" />
              </button>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
