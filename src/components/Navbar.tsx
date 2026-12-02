import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EVENT_CONFIG, HEADER_NAV_LINKS, ROUTES, SOCIALS } from '../data/siteData';

interface NavbarProps {
  currentPath?: '/' | '/rules';
  onNavigate?: (href: string, sectionId?: string) => void;
  onOpenPageModal?: (route: string) => void;
  onOpenRegister?: () => void;
}

export function Navbar({
  currentPath = '/',
  onNavigate,
  onOpenPageModal,
  onOpenRegister,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (href: string, sectionId?: string) => {
    setMenuOpen(false);
    if (href === '/rules' || sectionId) {
      setTimeout(() => {
        onNavigate?.(href, sectionId);
      }, 60);
      return;
    }
    if (
      href === '/contact' ||
      href === '/coc' ||
      href === '/faq'
    ) {
      onOpenPageModal?.(href);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      if (key === 'ESCAPE' && menuOpen) {
        setMenuOpen(false);
      } else if (key === 'M') {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
      } else if (key === 'A') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'D') {
        document.getElementById('domains')?.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'F') {
        document.getElementById('format')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleRegisterClick = () => {
    setMenuOpen(false);
    if (EVENT_CONFIG.links.registrationUrl === '#register-modal') {
      onOpenRegister?.();
    } else {
      window.open(EVENT_CONFIG.links.registrationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <header
        data-menu-open={menuOpen ? 'true' : undefined}
        className="bnb-nav pointer-events-none fixed inset-x-0 top-0 z-[70]"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 md:px-6 lg:px-8">
          {/* Left: INVICTUS Logo + INVICTUS TECH CLUB branding */}
          <a
            aria-label={`${EVENT_CONFIG.eventName} home`}
            href="/#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/#hero', 'hero');
            }}
            className="pointer-events-auto inline-flex items-center gap-2.5 text-current shrink-0 group"
          >
            <span className="inline-flex items-center justify-center border-2 border-current bg-[#071426] p-0.5 shadow-[2px_2px_0_0_#050505] size-8 sm:size-9 overflow-hidden shrink-0">
              <img
                src={EVENT_CONFIG.assets.crestBadge}
                alt="INVICTUS Emblem"
                className="size-full object-cover [image-rendering:pixelated]"
              />
            </span>
            <span className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-pixel text-[10px] sm:text-xs uppercase tracking-wider">
                {EVENT_CONFIG.shortMark}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-75">
                TECH CLUB
              </span>
            </span>
          </a>

          {/* Center-Right: Compact clean navigation + Register CTA + Mobile Hamburger */}
          <div className="pointer-events-auto flex items-center gap-4 lg:gap-6 shrink-0">
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
              {HEADER_NAV_LINKS.map((item) => {
                const href = item.route ?? `/#${item.sectionId}`;
                const isRulesActive = item.route === '/rules' && currentPath === '/rules';
                return (
                  <a
                    key={item.label}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(href, item.sectionId);
                    }}
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-current underline decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 whitespace-nowrap shrink-0 ${
                      isRulesActive
                        ? 'decoration-[#FF4B18] text-[#FF4B18]'
                        : 'decoration-transparent hover:decoration-[#FF4B18]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleRegisterClick}
                className="inline-flex items-center gap-1.5 border-2 border-[#050505] bg-[#FFC247] px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-wider text-[#050505] shadow-[2px_2px_0_0_#050505] hover:-translate-y-0.5 hover:bg-white transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>REGISTER NOW</span>
                <span aria-hidden="true">↗</span>
              </button>

              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-label="Open navigation menu"
                aria-keyshortcuts="M"
                onClick={() => setMenuOpen(true)}
                className="lg:hidden inline-flex items-center justify-center border-2 border-current bg-transparent size-9 text-current hover:bg-[#FFC247] hover:text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <Menu className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[80]">
            {/* Halftone backdrop underlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="bnb-menu-underlay fixed inset-0 z-[80]"
            />

            {/* Slide-out menu drawer */}
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-[81] flex w-full flex-row-reverse outline-none md:w-[min(100vw,56rem)]"
            >
              {/* Right vertical orange-red rail */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 520, damping: 44 }}
                className="relative z-10 flex w-14 shrink-0 flex-col items-center justify-between bg-[#FF4B18] py-4 text-[#F5EED8] md:w-20 md:py-5 border-l-2 border-[#050505]"
              >
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center border-2 border-[#050505] bg-[#F5EED8] text-[#050505] size-10 hover:bg-[#FFC247] transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>

                <div className="border-2 border-[#050505] bg-[#071426] p-0.5 size-9 overflow-hidden">
                  <img
                    src={EVENT_CONFIG.assets.crestBadge}
                    alt=""
                    className="size-full object-cover [image-rendering:pixelated]"
                  />
                </div>

                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
                  {EVENT_CONFIG.eventName}
                </p>
              </motion.div>

              {/* Main dark ink menu panel */}
              <motion.div
                initial={{ clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                exit={{ clipPath: 'inset(0 0 0 100%)' }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="tone-ink flex min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain border-l-2 border-[#F5EED8]/20"
              >
                <div className="flex items-center justify-between border-b border-[#F5EED8]/20 px-5 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:px-8">
                  <span className="text-[#FFC247]">{EVENT_CONFIG.eventName}</span>
                  <span className="text-[#F5EED8]/70">
                    {String(ROUTES.length).padStart(2, '0')} SECTIONS
                  </span>
                </div>

                <nav aria-label="All sections" className="px-2 py-3 md:px-4">
                  <ul className="grid md:grid-cols-2 md:gap-x-4">
                    {ROUTES.map((route, idx) => (
                      <li key={route.href} className="border-b border-[#F5EED8]/15">
                        <a
                          href={route.href}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(route.href, route.sectionId);
                          }}
                          className="bnb-pass group flex items-start gap-3 px-3 py-2.5 font-sans text-[clamp(22px,4vw,42px)] font-black uppercase leading-[0.95] tracking-[-0.02em]"
                        >
                          <span
                            aria-hidden="true"
                            className="w-6 shrink-0 self-start pt-[0.25em] font-mono text-[11px] font-bold tracking-[0.1em] text-[#FFC247] group-hover:text-[#050505]"
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{route.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="flex flex-wrap gap-2 px-5 py-3">
                  <button
                    type="button"
                    onClick={handleRegisterClick}
                    className="inline-flex items-center gap-1.5 border-2 border-[#050505] bg-[#FFC247] px-4 py-2 font-mono text-xs font-black uppercase tracking-wider text-[#050505] cursor-pointer"
                  >
                    <span>REGISTER YOUR TEAM</span>
                    <span>↗</span>
                  </button>
                </div>

                <div className="mt-auto [--wipe-fill:#F5EED8] [--wipe-ink:#050505]">
                  <div className="flex flex-wrap items-center gap-2 border-t border-[#F5EED8]/20 px-5 py-4 md:px-8">
                    <span className="mr-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC247]">
                      {EVENT_CONFIG.shortMark}
                    </span>
                    {SOCIALS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target={social.href.startsWith('http') ? '_blank' : undefined}
                        rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="bnb-btn"
                      >
                        {social.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
