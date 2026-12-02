import { ArrowUpRight } from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';
import { BelgaumBackdrop } from './BelgaumBackdrop';
import { PixelDivider } from './PixelDivider';
import { RevealBlock } from './ScrollReveal';

interface CTAProps {
  onOpenRegister?: () => void;
}

export function CTA({ onOpenRegister }: CTAProps) {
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
        id="cta"
        data-surface="ink"
        className="tone-ink md:py-24 relative isolate flex items-center justify-center min-h-[70vh] py-20 sm:py-24 text-center overflow-hidden"
      >
        <BelgaumBackdrop sectionCode="11" dark mirrored />

        <div id="register" className="absolute -top-24 left-0 sr-only" />

        <RevealBlock className="px-4 sm:px-6 md:px-8 flex flex-col items-center max-w-4xl mx-auto relative z-10 w-full">
          <div className="relative mb-6">
            <div className="w-44 sm:w-52 md:w-56 h-auto border-3 border-[#FFC247] bg-[#071426] p-1 shadow-[6px_6px_0_0_#FF4B18]">
              <img
                src={EVENT_CONFIG.assets.crestBadge}
                alt="INVICTUS TECH CLUB Emblem"
                loading="lazy"
                className="w-full h-auto object-cover [image-rendering:pixelated]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[#FFC247] mb-4">
            §11 — FINAL REGISTRATION CALL · {EVENT_CONFIG.organiser}
          </p>

          <h2
            className="font-pixel text-xl sm:text-2xl md:text-4xl leading-relaxed text-[#F5EED8] uppercase tracking-wide"
            style={{ textWrap: 'balance' }}
          >
            YOU HAVE THE IDEA.
            <br />
            NOW BUILD IT.
          </h2>

          <p className="mt-4 mb-6 font-serif text-base sm:text-xl text-[#F5EED8]/90 max-w-[54ch] leading-relaxed">
            Get your team of three together, choose your domain, and take your first step towards
            the final 16.
          </p>

          <div className="mb-8 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-xs font-black uppercase tracking-wider">
            <span className="border-2 border-[#050505] bg-[#008B69] px-3 py-1 text-white">
              FREE ENTRY
            </span>
            <span className="border-2 border-[#050505] bg-[#FFC247] px-3 py-1 text-[#050505]">
              TEAM OF 3
            </span>
            <span className="border-2 border-[#050505] bg-[#087FE5] px-3 py-1 text-white">
              OPEN REGISTRATION
            </span>
            <span className="border-2 border-[#050505] bg-[#FF4B18] px-3 py-1 text-white">
              16 FINALIST TEAMS
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={handleRegister}
              className="group inline-flex items-center gap-2.5 border-2.5 border-[#050505] bg-[#FFC247] px-8 py-4 font-pixel text-xs sm:text-sm uppercase tracking-wider text-[#050505] shadow-[4px_4px_0_0_#F5EED8] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_#087FE5] active:translate-y-0 cursor-pointer"
            >
              <span>REGISTER YOUR TEAM</span>
              <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#format"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('format')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2.5 border-2.5 border-[#F5EED8] bg-transparent px-6 py-4 font-pixel text-xs sm:text-sm uppercase tracking-wider text-[#F5EED8] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F5EED8] hover:text-[#050505] active:translate-y-0"
            >
              <span>TWO-STAGE FORMAT</span>
              <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>

          <p className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F5EED8]/70">
            {EVENT_CONFIG.eventDateLabel} • VENUE: {EVENT_CONFIG.venue} •{' '}
            {EVENT_CONFIG.hackathonHours}
          </p>
        </RevealBlock>
      </section>

      <PixelDivider topBg="#050505" bottomFill="#F5EED8" patternId="pixel-steps-footer-cream" />
    </>
  );
}
