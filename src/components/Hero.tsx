import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';
import { MarqueeStrip, PixelDivider } from './PixelDivider';

function CountdownClock() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(EVENT_CONFIG.countdownTargetIso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (v: number) => String(v).padStart(2, '0');

  return (
    <div className="inline-flex flex-col items-center">
      <span className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC247] bg-[#071426]/90 px-3 py-0.5 border border-[#050505]">
        COUNTDOWN TO BUILDATHON
      </span>
      <div className="inline-flex items-center border-2 border-[#FFC247] bg-[#071426]/95 px-4 py-2.5 shadow-[4px_4px_0_0_#050505]">
        <div className="flex items-center divide-x divide-white/20 tabular-nums">
          <div className="flex flex-col items-center px-3 sm:px-4">
            <span className="font-pixel text-sm sm:text-base text-white">{pad(timeLeft.days)}</span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FFC247] mt-1">
              DAYS
            </span>
          </div>
          <div className="flex flex-col items-center px-3 sm:px-4">
            <span className="font-pixel text-sm sm:text-base text-white">{pad(timeLeft.hours)}</span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FFC247] mt-1">
              HRS
            </span>
          </div>
          <div className="flex flex-col items-center px-3 sm:px-4">
            <span className="font-pixel text-sm sm:text-base text-white">
              {pad(timeLeft.minutes)}
            </span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FFC247] mt-1">
              MIN
            </span>
          </div>
          <div className="flex flex-col items-center px-3 sm:px-4">
            <span className="font-pixel text-sm sm:text-base text-[#FFC247]">
              {pad(timeLeft.seconds)}
            </span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FFC247] mt-1">
              SEC
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const HERO_MARQUEE = [
  'INVICTUS TECH CLUB',
  'ORGANISED BY INVICTUS',
  '100% FREE ENTRY FOR FRESHERS',
  'EXACTLY 3 MEMBERS PER TEAM',
  'OPEN REGISTRATION → TOP 16 SHORTLISTED',
  '4 INNOVATION DOMAINS',
  '8-HOUR BUILDATHON (10 AM – 6 PM)',
  '1ST & 2ND PLACE PRIZES',
];

interface HeroProps {
  onOpenRegister?: () => void;
}

export function Hero({ onOpenRegister }: HeroProps) {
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
        id="hero"
        data-surface="ink"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#071426] text-[#F5EED8]"
      >
        {/* Top & bottom 4-color architectural stripe */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-30 h-1"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #FFC247 0px, #FFC247 4px, #FF4B18 4px, #FF4B18 8px, #087FE5 8px, #087FE5 12px, #008B69 12px, #008B69 16px)',
          }}
        />

        {/* Belagavi 16-bit Pixel Skyline (Suvarna Vidhana Soudha, Belgaum Fort, Kamal Basti, Western Ghats) */}
        <div className="absolute inset-0 z-0">
          <img
            src={EVENT_CONFIG.assets.heroSkyline}
            alt="Belagavi 16-bit architectural skyline featuring Suvarna Vidhana Soudha, Belgaum Fort, Kamal Basti, and Western Ghats"
            className="size-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#071426]/80 via-[#071426]/45 to-[#071426]/90 pointer-events-none"
          />
        </div>

        <div className="pt-20 sm:pt-24" />

        {/* Center composition */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto">
          {/* Organiser & Club Kicker */}
          <p className="mb-4 inline-block border-2 border-[#050505] bg-[#F5EED8] px-3.5 py-1 font-mono text-[11px] font-black uppercase tracking-[0.14em] text-[#050505] shadow-[3px_3px_0_0_#050505]">
            {EVENT_CONFIG.eventName} · ORGANISED BY {EVENT_CONFIG.organiser} · BELAGAVI
          </p>

          {/* Editorial Framed Hero Card */}
          <div className="relative w-full max-w-4xl border-3 sm:border-4 border-[#050505] bg-[#071426]/95 px-5 py-7 sm:px-10 sm:py-9 shadow-[8px_8px_0_0_#050505]">
            <p className="mb-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#FFC247]">
              OPEN IDEATION → TOP 16 SHORTLISTED → 8-HOUR BUILDATHON
            </p>

            <h1
              className="font-display text-[clamp(38px,6vw,84px)] uppercase leading-[0.92] tracking-[0.01em] text-white"
              style={{
                textShadow: '3px 3px 0px #050505, 5px 5px 0px #FF4B18',
                textWrap: 'balance',
              }}
            >
              THINK BIG. BUILD REAL. <span className="text-[#FFC247]">MAKE IT COUNT.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-[56ch] font-serif text-base sm:text-lg md:text-xl leading-relaxed text-[#F5EED8]">
              Your ideas deserve a stage. Bring your team, explore real-world problems, and turn
              your imagination into a working prototype.
            </p>
          </div>

          {/* 4 Event Highlight Tags */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] sm:text-xs font-black uppercase tracking-[0.12em]">
            <span className="bg-[#008B69] text-white px-3.5 py-1.5 border-2 border-[#050505] shadow-[2px_2px_0_0_#050505]">
              100% FREE
            </span>
            <span className="bg-[#FFC247] text-[#050505] px-3.5 py-1.5 border-2 border-[#050505] shadow-[2px_2px_0_0_#050505]">
              TEAM OF 3
            </span>
            <span className="bg-[#087FE5] text-white px-3.5 py-1.5 border-2 border-[#050505] shadow-[2px_2px_0_0_#050505]">
              4 INNOVATION DOMAINS
            </span>
            <span className="bg-[#FF4B18] text-white px-3.5 py-1.5 border-2 border-[#050505] shadow-[2px_2px_0_0_#050505]">
              16 FINALIST TEAMS
            </span>
          </div>

          {/* Editable Date & Venue readout */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#F5EED8]">
            <span className="bg-[#071426]/95 px-3 py-1 border border-[#F5EED8]/35">
              DATE: {EVENT_CONFIG.eventDateLabel}
            </span>
            <span className="bg-[#071426]/95 px-3 py-1 border border-[#F5EED8]/35">
              VENUE: {EVENT_CONFIG.venue}
            </span>
          </div>

          <div className="mt-5">
            <CountdownClock />
          </div>

          {/* Primary & Secondary Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={handleRegister}
              className="group inline-flex items-center gap-2.5 border-2.5 border-[#050505] bg-[#FFC247] px-6 py-3.5 sm:px-8 sm:py-4 font-pixel text-[10px] sm:text-xs uppercase tracking-wider text-[#050505] shadow-[4px_4px_0_0_#050505] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_#050505] active:translate-y-0 cursor-pointer"
            >
              <span>REGISTER YOUR TEAM</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2.5 border-2.5 border-[#050505] bg-[#F5EED8] px-6 py-3.5 sm:px-8 sm:py-4 font-pixel text-[10px] sm:text-xs uppercase tracking-wider text-[#050505] shadow-[4px_4px_0_0_#050505] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_#FF4B18] active:translate-y-0"
            >
              <Compass className="size-4 text-[#FF4B18]" />
              <span>EXPLORE THE EVENT</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Clean static scroll trigger */}
        <div className="relative z-10 flex flex-col items-center pb-5 sm:pb-6 pt-5">
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-[#F5EED8] text-[#050505] px-3.5 py-1.5 border-2 border-[#050505] shadow-[2px_2px_0_0_#050505] font-mono text-[10px] font-black uppercase tracking-widest hover:bg-[#FFC247] transition-colors cursor-pointer"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="size-3.5" />
          </button>
        </div>
      </section>

      <MarqueeStrip
        items={HERO_MARQUEE}
        bgClass="bg-[#FFC247]"
        textClass="text-[#050505]"
        borderClass="border-[#050505]"
      />

      <PixelDivider topBg="#FFC247" bottomFill="#F5EED8" patternId="pixel-steps-paper-hero" />
    </>
  );
}
