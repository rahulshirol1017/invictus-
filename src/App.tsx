import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Tracks } from './components/Tracks';
import { Format } from './components/Format';
import { Timeline } from './components/Timeline';
import { WhyParticipate } from './components/WhyParticipate';
import { Prizes } from './components/Prizes';
import { ParticipationDetails } from './components/ParticipationDetails';
import { Judging } from './components/Judging';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { InfoModal } from './components/InfoModal';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { FloatingEventHUD } from './components/FloatingEventHUD';
import { RulesPage } from './components/RulesPage';
import { getAdminPortalPath } from './lib/supabase';

const LazyAdminPortal = lazy(() => import('./components/AdminPortal'));

const PRIVATE_ADMIN_PATH = getAdminPortalPath();

function normalizePublicPath(pathname: string): '/' | '/rules' {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  return trimmed === '/rules' ? '/rules' : '/';
}

function isPrivateAdminRoute(pathname: string): boolean {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  return trimmed === PRIVATE_ADMIN_PATH;
}

export default function App() {
  const [activeRouteModal, setActiveRouteModal] = useState<string | null>(null);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isPrivateAdminRoute(window.location.pathname) : false
  );
  const [currentPath, setCurrentPath] = useState<'/' | '/rules'>(() =>
    typeof window !== 'undefined' ? normalizePublicPath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(isPrivateAdminRoute(window.location.pathname));
      setCurrentPath(normalizePublicPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback(
    (href: string, sectionId?: string) => {
      if (href === '/rules') {
        if (window.location.pathname !== '/rules') {
          window.history.pushState({}, '', '/rules');
        }
        setCurrentPath('/rules');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (sectionId) {
        if (currentPath !== '/') {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
          setTimeout(() => {
            if (sectionId === 'hero') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              document.getElementById(sectionId)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }
          }, 80);
        } else if (sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
        return;
      }

      setActiveRouteModal(href);
    },
    [currentPath]
  );

  const handleOpenPageModal = useCallback(
    (route: string) => {
      if (route === '/rules') {
        navigateTo('/rules');
        return;
      }
      setActiveRouteModal(route);
    },
    [navigateTo]
  );

  useEffect(() => {
    if (isAdminRoute) return;

    let lastScrollY = window.scrollY;
    const html = document.documentElement;
    html.setAttribute('data-nav-surface', currentPath === '/rules' ? 'paper' : 'ink');
    html.setAttribute('data-scrolled', window.scrollY > 40 ? 'true' : 'false');

    const updateNavSurface = () => {
      const y = window.scrollY;
      html.setAttribute('data-scrolled', y > 40 ? 'true' : 'false');

      if (Math.abs(y - lastScrollY) > 6) {
        html.setAttribute('data-scroll-dir', y > lastScrollY ? 'down' : 'up');
        lastScrollY = y;
      }

      const sections = document.querySelectorAll<HTMLElement>('[data-surface]');
      let currentSurface = currentPath === '/rules' ? 'paper' : 'ink';
      const probeY = 72;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          currentSurface = sec.getAttribute('data-surface') || 'paper';
        }
      });

      html.setAttribute('data-nav-surface', currentSurface);
    };

    const rafId = window.requestAnimationFrame(updateNavSurface);
    window.addEventListener('scroll', updateNavSurface, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateNavSurface);
    };
  }, [currentPath, isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#071426] text-[#F5EED8] flex items-center justify-center font-mono text-xs uppercase tracking-widest">
            LOADING CONSOLE...
          </div>
        }
      >
        <LazyAdminPortal />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EED8] text-[#050505]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        onOpenPageModal={handleOpenPageModal}
        onOpenRegister={() => setActiveRouteModal('/register')}
      />

      {currentPath === '/' && <ScrollProgressRail />}

      <main id="main-content" className="w-full flex-1 overflow-x-clip">
        {currentPath === '/rules' ? (
          <RulesPage
            onBackHome={() => navigateTo('/#hero', 'hero')}
            onOpenRegister={() => setActiveRouteModal('/register')}
          />
        ) : (
          <>
            <Hero onOpenRegister={() => setActiveRouteModal('/register')} />
            <About />
            <Tracks />
            <Format onOpenRegister={() => setActiveRouteModal('/register')} />
            <Timeline />
            <WhyParticipate />
            <Prizes />
            <ParticipationDetails onOpenRegister={() => setActiveRouteModal('/register')} />
            <Judging />
            <FAQ onOpenPageModal={handleOpenPageModal} />
            <CTA onOpenRegister={() => setActiveRouteModal('/register')} />
          </>
        )}
      </main>

      <Footer />

      <FloatingEventHUD onOpenRegister={() => setActiveRouteModal('/register')} />

      <InfoModal route={activeRouteModal} onClose={() => setActiveRouteModal(null)} />
    </div>
  );
}
