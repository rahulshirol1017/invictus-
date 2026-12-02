import { ArrowUpRight, Globe, Instagram, Linkedin, Phone } from 'lucide-react';
import { EVENT_CONFIG, SOCIALS } from '../data/siteData';

const SOCIAL_ICONS = {
  instagram: Instagram,
  linkedin: Linkedin,
  website: Globe,
};

export function Footer() {
  return (
    <footer
      id="footer"
      data-surface="paper"
      className="tone-paper relative overflow-x-clip border-t-3 border-[#050505] bg-[#F5EED8] text-[#050505]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-10 lg:px-16 xl:px-10 py-14 sm:py-16">
        {/* Three Visually Balanced Footer Areas */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12 pb-12 border-b-2 border-[#050505]/20">
          {/* AREA 1 — EVENT IDENTITY */}
          <div className="space-y-3">
            <div className="inline-block border-2 border-[#050505] bg-[#FFC247] px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#050505] shadow-[2px_2px_0_0_#050505]">
              {EVENT_CONFIG.organiser}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight leading-[0.92] text-[#050505]">
              {EVENT_CONFIG.eventName}
            </h2>

            <p className="font-serif text-base italic text-[#050505]/85">
              “Built for ideas. Driven by innovation.”
            </p>

            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF4B18]">
              Organised by {EVENT_CONFIG.organiser}.
            </p>
          </div>

          {/* AREA 2 — CONNECT WITH INVICTUS */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[#FF4B18] border-b border-[#050505]/20 pb-2">
              FIND US ONLINE
            </h3>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.key];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-3 border-2 border-[#050505] bg-white px-4 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_0_#050505] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFC247] hover:shadow-[4px_4px_0_0_#050505]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="size-4 shrink-0 text-[#FF4B18] group-hover:text-[#050505] transition-colors" />
                      <span>{social.label}</span>
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* AREA 3 — CONTACT */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[#FF4B18] border-b border-[#050505]/20 pb-2">
              GET IN TOUCH
            </h3>

            <a
              href={`tel:${EVENT_CONFIG.contact.phone}`}
              className="group flex items-center gap-4 border-2 border-[#050505] bg-[#FFF8E7] p-4 shadow-[4px_4px_0_0_#050505] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[5px_5px_0_0_#FF4B18]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center border-2 border-[#050505] bg-[#FFC247] text-[#050505] group-hover:bg-[#FF4B18] group-hover:text-white transition-colors">
                <Phone className="size-5" />
              </span>

              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#050505]/65">
                  Contact Person
                </p>
                <p className="font-sans text-base font-black uppercase tracking-tight text-[#050505]">
                  {EVENT_CONFIG.contact.person}
                </p>
                <p className="mt-0.5 font-mono text-sm font-black tracking-wider text-[#FF4B18] underline decoration-2 underline-offset-4 group-hover:text-[#050505]">
                  {EVENT_CONFIG.contact.phone}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Developer Credits */}
        <div className="pt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#050505]/80 space-y-1.5">
          <p className="font-bold">
            DEVELOPED WITH <span className="text-[#FF4B18]">♥</span> BY{' '}
            <span className="text-[#050505] font-black">{EVENT_CONFIG.organiser}</span>
          </p>
          <p className="font-bold">
            DEVELOPER:{' '}
            <a
              href={EVENT_CONFIG.links.developerLinkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-black text-[#050505] underline decoration-[#FF4B18] decoration-2 underline-offset-4 hover:bg-[#FFC247] hover:px-1 transition-all duration-150"
            >
              RAHUL
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
