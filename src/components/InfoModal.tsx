import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { EVENT_CONFIG, FAQS } from '../data/siteData';
import { RegistrationModal } from './RegistrationModal';

interface InfoModalProps {
  route: string | null;
  onClose: () => void;
}

const DOC_CONTENT: Record<
  string,
  { kicker: string; title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  '/coc': {
    kicker: 'INVICTUS // CODE OF CONDUCT',
    title: 'Code of Conduct',
    subtitle: `Welcoming, beginner-safe collaboration standards for ${EVENT_CONFIG.eventName}.`,
    sections: [
      {
        heading: '01. Welcoming Fresher Space',
        body: 'INVICTUS TECH CLUB is built for first-year students exploring their first hackathon. Respect every teammate, fellow builder, mentor, and volunteer.',
      },
      {
        heading: '02. Honest & Original Work',
        body: 'Present original ideas in Stage 01 and build fresh prototypes during the 8-hour hackathon hours if shortlisted into the Final 16.',
      },
      {
        heading: '03. Club Support',
        body: `Reach out directly to INVICTUS coordinators at the venue desk or contact ${EVENT_CONFIG.contact.person} (${EVENT_CONFIG.contact.phone}).`,
      },
    ],
  },
  '/privacy': {
    kicker: 'INVICTUS // PRIVACY NOTICE',
    title: 'Privacy Notice',
    subtitle: 'How team registration and evaluation details are used.',
    sections: [
      {
        heading: '01. Registration & Evaluation Use Only',
        body: 'Team names, member details, chosen domains, and ideation submissions are used strictly for Stage 01 ideation evaluation, Final 16 shortlisting updates, and check-in.',
      },
      {
        heading: '02. You Own What You Build',
        body: 'Every idea, design, and working prototype created by your 3-member team remains yours.',
      },
    ],
  },
  '/contact': {
    kicker: 'ORGANISER DESK // INVICTUS',
    title: 'Contact INVICTUS',
    subtitle: 'Student club coordinator contact and venue schedule.',
    sections: [
      {
        heading: 'Club & Event',
        body: `${EVENT_CONFIG.eventName} — Organised by ${EVENT_CONFIG.organiser}`,
      },
      {
        heading: 'Venue',
        body: `${EVENT_CONFIG.venue} (${EVENT_CONFIG.contact.city})`,
      },
      {
        heading: 'Coordinator Contact',
        body: `${EVENT_CONFIG.contact.person} — ${EVENT_CONFIG.contact.phone}`,
      },
      {
        heading: 'Buildathon Schedule (Final 16)',
        body: `Registration & Check-In: ${EVENT_CONFIG.registrationHours}  |  8-Hour Hackathon: ${EVENT_CONFIG.hackathonHours}`,
      },
    ],
  },
};

export function InfoModal({ route, onClose }: InfoModalProps) {
  const [modalKey, setModalKey] = useState(0);

  if (!route) return null;

  const isFaq = route === '/faq';
  const isRegister = route === '/register';
  const doc = DOC_CONTENT[route] ?? DOC_CONTENT['/contact'];

  const resetAndClose = () => {
    setModalKey((k) => k + 1);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={resetAndClose}
        className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          className={`relative w-full ${
            isRegister
              ? 'max-w-3xl border-2 border-[#FFC247] bg-black text-white shadow-[8px_8px_0_0_#FFC247]'
              : 'max-w-2xl border-3 border-[#F5EED8] bg-[#050505] text-[#F5EED8] shadow-[8px_8px_0_0_#FF4B18]'
          } max-h-[90vh] overflow-y-auto`}
        >
          <div
            className={`sticky top-0 z-10 flex items-center justify-between px-5 py-3 ${
              isRegister
                ? 'border-b border-white/20 bg-black'
                : 'border-b-2 border-[#F5EED8]/20 bg-[#071426]'
            }`}
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC247]">
              {isRegister
                ? 'OPEN REGISTRATION // INVICTUS TECH CLUB'
                : isFaq
                  ? 'KNOWLEDGE BASE // ALL 11 FAQS'
                  : doc.kicker}
            </span>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close dialog"
              className={`size-7 flex items-center justify-center transition-colors cursor-pointer ${
                isRegister
                  ? 'border border-white/60 bg-black text-white hover:border-[#FFC247] hover:bg-[#FFC247] hover:text-black'
                  : 'border-2 border-[#F5EED8] bg-[#050505] text-[#F5EED8] hover:bg-[#FFC247] hover:text-[#050505]'
              }`}
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {isRegister ? (
              <RegistrationModal key={modalKey} onClose={resetAndClose} />
            ) : (
              <>
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
                    {isFaq ? 'FAQ Archive' : doc.title}
                  </h3>
                  <p className="mt-2 font-serif text-sm sm:text-base text-[#F5EED8]/75">
                    {isFaq
                      ? `Complete answers for open registration, ideation, Final 16 shortlisting, and logistics at ${EVENT_CONFIG.eventName}.`
                      : doc.subtitle}
                  </p>
                </div>

                {isFaq ? (
                  <div className="space-y-4">
                    {FAQS.map((item, idx) => (
                      <div
                        key={item.question}
                        className="border border-[#F5EED8]/20 bg-[#071426] p-4 space-y-2"
                      >
                        <p className="font-mono text-xs font-black text-[#FFC247]">
                          [{String(idx + 1).padStart(2, '0')}] {item.question}
                        </p>
                        <p className="font-serif text-sm text-[#F5EED8]/85 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {doc.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="border border-[#F5EED8]/20 bg-[#071426] p-4 space-y-1.5"
                      >
                        <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#FFC247]">
                          {sec.heading}
                        </h4>
                        <p className="font-serif text-sm text-[#F5EED8]/85 leading-relaxed">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F5EED8]/15 font-mono text-xs">
                  <a
                    href={`tel:${EVENT_CONFIG.contact.phone}`}
                    className="text-[#FFC247] underline font-bold"
                  >
                    {EVENT_CONFIG.contact.person}: {EVENT_CONFIG.contact.phone}
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="border-2 border-[#FFC247] bg-[#FFC247] px-4 py-1.5 font-black uppercase text-[#050505] hover:bg-white transition-colors cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
