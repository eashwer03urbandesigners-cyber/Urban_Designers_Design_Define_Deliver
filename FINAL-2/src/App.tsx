/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutDualModelSection } from './components/AboutDualModelSection';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CinematicIntro } from './components/CinematicIntro';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeShowcaseSection } from './components/HomeShowcaseSection';
import { ScrollKineticBand, StatementSection } from './components/KineticText';
import { Navbar } from './components/Navbar';
import { PageWipeCurtain } from './components/PageWipeCurtain';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection } from './components/StudioSection';
import { TeamSection } from './components/TeamSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { WorkSection } from './components/WorkSection';
import { StudioRoute, StudioWorkItem } from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

const VALID_ROUTES = new Set<StudioRoute>([
  '/',
  '/work',
  '/about',
  '/services',
  '/studio',
  '/team',
  '/contact',
]);

const INTRO_SESSION_KEY = 'ud_intro_seen_v3';

function normalizeRoute(pathname: string): StudioRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(cleaned as StudioRoute) ? (cleaned as StudioRoute) : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<StudioRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/',
  );
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const isHome = normalizeRoute(window.location.pathname) === '/';
    const alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isHome && !alreadySeen && !reduced;
  });

  const [selectedWork, setSelectedWork] = useState<StudioWorkItem | null>(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedBrief, setPreselectedBrief] = useState('');
  const [wipeState, setWipeState] = useState<{
    active: boolean;
    tone: 'cobalt' | 'yellow';
    label?: string;
  }>({ active: false, tone: 'cobalt' });

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced to GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer1 = window.setTimeout(refresh, 60);
    const timer2 = window.setTimeout(refresh, 320);
    const timer3 = window.setTimeout(refresh, 640);
    document.fonts?.ready?.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
      window.clearTimeout(timer3);
      window.removeEventListener('load', refresh);
    };
  }, [currentRoute, showIntro]);

  // Stop Lenis and lock body scroll without layout shift while case study modal or intro overlay is active
  useEffect(() => {
    if (!selectedWork && !showIntro) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    lenisRef.current?.stop();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      lenisRef.current?.start();
    };
  }, [selectedWork, showIntro]);

  const handleCompleteIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  const navigate = useCallback((route: StudioRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateWithWipe = useCallback(
    (route: StudioRoute, tone: 'cobalt' | 'yellow' = 'cobalt', label?: string) => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        navigate(route);
        return;
      }
      setWipeState({ active: true, tone, label });
      window.setTimeout(() => {
        navigate(route);
      }, 360);
      window.setTimeout(() => {
        setWipeState((prev) => ({ ...prev, active: false }));
      }, 760);
    },
    [navigate],
  );

  const navigateRoute = useCallback(
    (route: StudioRoute) => {
      if (route === '/work') {
        navigateWithWipe('/work', 'yellow', 'SELECTED WORK');
        return;
      }
      if (route === '/contact') {
        navigateWithWipe('/contact', 'cobalt', 'CONTACT');
        return;
      }
      if(route === '/about'){
        navigateWithWipe('/about','cobalt','ABOUT');
        return;
      }
      if(route === '/services'){
        navigateWithWipe('/services','cobalt','SERVICES');
        return;
      }
      navigate(route);
    },
    [navigate, navigateWithWipe],
  );

  const handleSelectService = useCallback(
    (serviceOption: string) => {
      setPreselectedService(serviceOption);
      setPreselectedBrief(`We are looking to scope a ${serviceOption} engagement.`);
      navigateWithWipe('/contact', 'cobalt', 'CONTACT');
    },
    [navigateWithWipe],
  );

  const handleStartSimilar = useCallback(
    (item: StudioWorkItem) => {
      const mappedService =
        item.category === 'Mobile Apps'
          ? 'Mobile App Development'
          : item.category === 'UI/UX Design'
            ? 'UI/UX Design'
            : item.category === 'Digital Branding'
              ? 'Page Handling'
              : 'Website Development';

      setPreselectedService(mappedService);
      setPreselectedBrief(`We are interested in exploring a ${item.title} direction.`);
      setSelectedWork(null);
      navigateWithWipe('/contact', 'cobalt', 'CONTACT');
    },
    [navigateWithWipe],
  );

  const scrollToWork = useCallback(() => {
    const el = document.getElementById('work');
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el);
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateWithWipe('/work', 'yellow', 'WORK ARCHIVE');
    }
  }, [navigateWithWipe]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--neutral)] text-[var(--black)]">
        <CustomCursor
          currentRoute={currentRoute}
          activeModalId={selectedWork?.id ?? null}
        />
        <CinematicIntro visible={showIntro} onComplete={handleCompleteIntro} />
        <PageWipeCurtain active={wipeState.active} tone={wipeState.tone} label={wipeState.label} />
        <Navbar currentRoute={currentRoute} onNavigate={navigateRoute} />

        <AnimatePresence mode="wait">
          <motion.main
            key={currentRoute}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.7, 0, 0.2, 1] }}
            onAnimationComplete={() => ScrollTrigger.refresh()}
          >
            {/* Home Poster Rhythm: Hero (Cobalt) -> Statement (Neutral) -> Tilted Double Marquee (Neutral) -> HomeShowcase (Black/White/Yellow) -> Footer (Cobalt) */}
            {currentRoute === '/' && (
              <>
                <HeroSection
                  introActive={showIntro}
                  onNavigate={navigateRoute}
                  onViewWork={scrollToWork}
                  onReplayIntro={handleReplayIntro}
                />
                <StatementSection />
                <ScrollKineticBand />
                <HomeShowcaseSection
                  onNavigate={navigateRoute}
                  onSelectService={handleSelectService}
                />
              </>
            )}

            {currentRoute === '/work' && (
              <div>
                <WorkSection
                  onSelectWorkItem={setSelectedWork}
                  onCommissionDirection={handleStartSimilar}
                  showAllFilters
                />
                <ContactSection
                  preselectedService={preselectedService}
                  preselectedBrief={preselectedBrief}
                  variant="section"
                  onOpenContactPage={() => navigateRoute('/contact')}
                  showFormGrid={false}
                />
              </div>
            )}

            {currentRoute === '/about' && (
              <div>
                <AboutSection onNavigate={navigateRoute} showAllDetails />
                <AboutDualModelSection onNavigate={navigateRoute} />
                <FaqSection />
              </div>
            )}

            {currentRoute === '/services' && (
              <div>
                <ServicesSection onSelectService={handleSelectService} />
              </div>
            )}

            {currentRoute === '/studio' && (
              <div>
                <StudioSection onNavigate={navigateRoute} showFullDetails />
                <ProcessSection />
                <TeamSection />
                <FaqSection />
                <ContactSection
                  preselectedService={preselectedService}
                  preselectedBrief={preselectedBrief}
                  variant="section"
                  onOpenContactPage={() => navigateRoute('/contact')}
                />
              </div>
            )}

            {currentRoute === '/team' && (
              <div>
                <TeamSection />
                <AboutSection onNavigate={navigateRoute} showAllDetails />
                <ContactSection
                  preselectedService={preselectedService}
                  preselectedBrief={preselectedBrief}
                  variant="section"
                  onOpenContactPage={() => navigateRoute('/contact')}
                />
              </div>
            )}

            {currentRoute === '/contact' && (
              <div>
                <ContactSection
                  preselectedService={preselectedService}
                  preselectedBrief={preselectedBrief}
                  variant="page"
                />
                <FaqSection tone="neutral" />
              </div>
            )}
          </motion.main>
        </AnimatePresence>

        <Footer onNavigate={navigateRoute} />
        <WhatsAppWidget hidden={Boolean(selectedWork) || showIntro} />

        <CaseStudyModal
          item={selectedWork}
          onClose={() => setSelectedWork(null)}
          onSelectWorkItem={setSelectedWork}
        />
      </div>
    </MotionConfig>
  );
}
