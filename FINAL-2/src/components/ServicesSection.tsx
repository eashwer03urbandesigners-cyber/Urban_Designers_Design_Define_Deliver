import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { STUDIO_SERVICES } from '../data/studioData';
import { LogoAsterisk, NotchArrow, PillNotchButton, SlitDivider } from './BrandLogo';
import {
  InteractiveDisciplineGraphic,
  MotionReveal,
  ScrollParallax,
  STUDIO_EASE,
  STUDIO_SPRING,
} from './HomeMotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (formOption: string) => void;
  compactHeading?: boolean;
}

function InteractiveServiceDemo({ serviceId }: { serviceId: string }) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [mobileScreen, setMobileScreen] = useState(0);
  const [tokenMode, setTokenMode] = useState<'spacious' | 'compact'>('spacious');
  const [handlingSector, setHandlingSector] = useState<'webpage' | 'social'>('webpage');

  if (serviceId === 'web-development') {
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Responsive grid behavior
          </span>
          <div className="flex items-center gap-1 border-2 border-[var(--black)] bg-[var(--black)] p-1">
            {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewportMode(mode)}
                className={`cursor-pointer px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  viewportMode === mode
                    ? 'bg-[var(--yellow)] text-[var(--black)]'
                    : 'text-[var(--white)]/80 hover:text-[var(--yellow)]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center border-2 border-[var(--black)]/20 bg-[var(--white)] p-5">
          <motion.div
            layout
            transition={{ duration: 0.3, ease: [0.7, 0, 0.2, 1] }}
            className={`border-2 border-[var(--cobalt)] bg-[var(--neutral)] p-4 ${
              viewportMode === 'desktop'
                ? 'w-full'
                : viewportMode === 'tablet'
                  ? 'w-3/4'
                  : 'w-44'
            }`}
          >
            <div className="h-2 w-16 bg-[var(--cobalt)]" />
            <div
              className={`mt-3 grid gap-2 ${
                viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              <div className="h-10 bg-[var(--white)] p-2">
                <div className="h-1.5 w-8 bg-[var(--yellow)]" />
              </div>
              <div className="h-10 bg-[var(--white)] p-2">
                <div className="h-1.5 w-10 bg-[var(--black)]/30" />
              </div>
              <div className="h-10 bg-[var(--cobalt)] p-2">
                <div className="h-1.5 w-8 bg-[var(--yellow)]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (serviceId === 'mobile-app-development') {
    const screens = ['Attendance', 'Approval', 'Task'];
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Thumb-zone workflow flow
          </span>
          <div className="flex gap-2">
            {screens.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setMobileScreen(i)}
                className={`cursor-pointer rounded-full border-2 border-[var(--black)] px-3 py-1 text-xs font-bold transition-colors ${
                  mobileScreen === i
                    ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                    : 'bg-[var(--white)] text-[var(--black)]'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-2 border-[var(--black)] bg-[var(--cobalt)] p-6 text-[var(--white)]">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
              0{mobileScreen + 1}
            </div>
            <div className="mt-1 font-display text-lg font-extrabold uppercase">
              {screens[mobileScreen]}
            </div>
          </div>
          <div className="h-9 w-9 rounded-full border-2 border-[var(--black)] bg-[var(--yellow)]" />
        </div>
      </div>
    );
  }

  if (serviceId === 'ui-ux-design') {
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Spacing &amp; token density
          </span>
          <button
            type="button"
            onClick={() => setTokenMode((prev) => (prev === 'spacious' ? 'compact' : 'spacious'))}
            className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--cobalt)] px-4 py-1.5 text-xs font-bold text-[var(--yellow)]"
          >
            {tokenMode === 'spacious' ? 'Editorial Air' : 'Compact Grid'}
          </button>
        </div>
        <div
          className={`border-2 border-[var(--black)] bg-[var(--white)] transition-all ${
            tokenMode === 'spacious' ? 'space-y-4 p-6' : 'space-y-2 p-3'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-extrabold uppercase text-[var(--black)]">
              System Hierarchy
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--cobalt)]">
              WCAG AA
            </span>
          </div>
          <div className="h-2.5 w-full bg-[var(--neutral)]">
            <div className="h-2.5 w-2/3 bg-[var(--yellow)]" />
          </div>
        </div>
      </div>
    );
  }

  const isWebpage = handlingSector === 'webpage';
  return (
    <div className="border-y-2 border-[var(--black)] py-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
          Page Handling Sectors
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHandlingSector('webpage')}
            className={`cursor-pointer rounded-full border-2 border-[var(--black)] px-3.5 py-1 text-xs font-bold transition-colors ${
              isWebpage
                ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                : 'bg-[var(--white)] text-[var(--black)] hover:bg-[var(--yellow)]'
            }`}
          >
            Webpage Handling
          </button>
          <button
            type="button"
            onClick={() => setHandlingSector('social')}
            className={`cursor-pointer rounded-full border-2 border-[var(--black)] px-3.5 py-1 text-xs font-bold transition-colors ${
              !isWebpage
                ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                : 'bg-[var(--white)] text-[var(--black)] hover:bg-[var(--yellow)]'
            }`}
          >
            Social Media Handling
          </button>
        </div>
      </div>

      <div
        className={`flex items-center justify-between gap-4 border-2 border-[var(--black)] p-5 transition-colors ${
          isWebpage ? 'bg-[var(--cobalt)] text-[var(--white)]' : 'bg-[var(--black)] text-[var(--yellow)]'
        }`}
      >
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
            {isWebpage ? 'Sector 01 · Live Website Operations' : 'Sector 02 · Channel Execution'}
          </div>
          <div className="mt-1 font-display text-lg font-black uppercase">
            {isWebpage ? 'Webpage Handling' : 'Social Media Handling'}
          </div>
          <p className="mt-1 text-xs leading-relaxed opacity-90">
            {isWebpage
              ? 'Page updates, new landing sections, speed checks, and live content maintenance.'
              : 'Editorial calendars, visual carousels, launch reels, and daily channel publishing.'}
          </p>
        </div>
        <LogoAsterisk className="h-8 w-8 shrink-0 text-[var(--yellow)]" strokeWidth={11} />
      </div>
    </div>
  );
}

export function ServicesSection({
  onSelectService,
  compactHeading = false,
}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rowsVisible, setRowsVisible] = useState<boolean[]>(() =>
    STUDIO_SERVICES.map(() => true),
  );
  const [tappedId, setTappedId] = useState<string | null>(null);
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tapTimerRef = useRef<number | null>(null);

  const activeService = STUDIO_SERVICES[activeIndex] ?? STUDIO_SERVICES[0];
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRowsVisible(STUDIO_SERVICES.map(() => true));
      return;
    }

    const rowEls = rowRefs.current;
    const vh = window.innerHeight || 800;
    const initiallyVisible = STUDIO_SERVICES.map((_, idx) => {
      const el = rowEls[idx];
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < vh * 0.94 && rect.bottom > vh * 0.06;
    });

    const timers: number[] = [];
    setRowsVisible(STUDIO_SERVICES.map(() => false));
    if (initiallyVisible.some(Boolean)) {
      const id1 = window.requestAnimationFrame(() => {
        const id2 = window.requestAnimationFrame(() => {
          setRowsVisible((prev) => prev.map((v, i) => (initiallyVisible[i] ? true : v)));
        });
        timers.push(id2);
      });
      timers.push(id1);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setRowsVisible((prev) => {
          let changed = false;
          const next = [...prev];
          for (const entry of entries) {
            const idxAttr = entry.target.getAttribute('data-services-row');
            const idx = idxAttr ? Number(idxAttr) : -1;
            if (idx >= 0 && idx < next.length && next[idx] !== entry.isIntersecting) {
              next[idx] = entry.isIntersecting;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { threshold: 0.15 },
    );

    rowEls.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.cancelAnimationFrame(id));
    };
  }, []);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const handleTouchTap = (id: string) => {
    setTappedId(id);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setTappedId(null);
    }, 520);
  };

  return (
    <section id="services" className="relative overflow-hidden bg-[var(--neutral)] text-[var(--black)]">
      {/* Scroll-scrubbed Architectural Watermark Accent */}
      <ScrollParallax
        yRange={['-14%', '16%']}
        rotateRange={[-14, 24]}
        className="pointer-events-none absolute top-12 right-8 z-0 hidden opacity-[0.07] lg:block"
      >
        <LogoAsterisk className="h-52 w-52 text-[var(--cobalt)]" strokeWidth={10} />
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <MotionReveal className="max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
            Capabilities &amp; Craft
          </p>
          <h2
            className="mt-4 font-display font-black uppercase text-[var(--black)]"
            style={{
              fontSize: 'var(--text-h2)',
              lineHeight: 0.94,
            }}
          >
            {compactHeading
              ? 'Four disciplines executed under one roof.'
              : 'Design, code, and page handling built as one unified system.'}
          </h2>
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Studio services"
            className="self-start border-b-2 border-[var(--black)] bg-[var(--white)] shadow-[6px_6px_0_var(--black)] lg:col-span-5"
          >
            {STUDIO_SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const isVisible = rowsVisible[idx] ?? true;
              const isTapped = tappedId === service.id;
              const lineDelay = `${idx * 80}ms`;
              const textDelay = `${idx * 80 + 130}ms`;

              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-services-row={idx}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onTouchStart={() => handleTouchTap(service.id)}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--cobalt)]"
                >
                  {/* Animated Slit Hairline */}
                  <span
                    aria-hidden="true"
                    className="block h-[2px] w-full origin-left bg-[var(--black)] transition-transform will-change-transform"
                    style={{
                      transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                      transitionDuration: '440ms',
                      transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                      transitionDelay: isVisible ? lineDelay : '0ms',
                    }}
                  />

                  {/* Cobalt Left-to-Right Wipe Fill on Hover / Focus / Tap */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-0 origin-left bg-[var(--cobalt)] transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
                      isTapped ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-5">
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span className="overflow-hidden">
                        <span
                          className={`inline-block font-condensed text-2xl tabular-nums transition-[transform,opacity,color] will-change-transform ${
                            isTapped
                              ? 'text-[var(--yellow)]'
                              : isSelected
                                ? 'text-[var(--cobalt)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                                : 'text-[var(--cobalt)]/75 group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                          }`}
                          style={{
                            transform: isVisible
                              ? 'translate3d(0, 0, 0)'
                              : 'translate3d(0, 110%, 0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDuration: '520ms',
                            transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                            transitionDelay: isVisible ? textDelay : '0ms',
                          }}
                        >
                          {service.index}
                        </span>
                      </span>
                      <span className="min-w-0 overflow-hidden">
                        <span
                          className={`inline-block font-display text-base font-extrabold uppercase transition-[transform,opacity,color] will-change-transform sm:text-lg ${
                            isTapped
                              ? 'text-[var(--yellow)]'
                              : isSelected
                                ? 'text-[var(--cobalt)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                                : 'text-[var(--black)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                          }`}
                          style={{
                            transform: isVisible
                              ? 'translate3d(0, 0, 0)'
                              : 'translate3d(0, 110%, 0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDuration: '520ms',
                            transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                            transitionDelay: isVisible ? textDelay : '0ms',
                          }}
                        >
                          {service.title}
                        </span>
                        {service.sectors && service.sectors.length > 0 && (
                          <span
                            className={`mt-1 block text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                              isTapped
                                ? 'text-[var(--yellow)]/90'
                                : 'text-[var(--cobalt)]/80 group-hover:text-[var(--yellow)]/90 group-focus-visible:text-[var(--yellow)]/90'
                            }`}
                          >
                            {service.sectors.map((sector) => sector.title).join(' · ')}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center transition-[transform,opacity,color] duration-300 ${
                          isTapped
                            ? 'translate-x-0 text-[var(--yellow)] opacity-100'
                            : isSelected
                              ? 'translate-x-0 text-[var(--cobalt)] opacity-100 group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                              : '-translate-x-2 text-[var(--yellow)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                        }`}
                      >
                        <NotchArrow className="h-4 w-4" />
                      </span>
                      <LogoAsterisk
                        className={`h-4 w-4 transition-[transform,color] duration-300 ${
                          isTapped
                            ? 'rotate-90 text-[var(--yellow)]'
                            : isSelected
                              ? 'text-[var(--cobalt)] group-hover:rotate-90 group-hover:text-[var(--yellow)] group-focus-visible:rotate-90 group-focus-visible:text-[var(--yellow)]'
                              : 'text-[var(--black)]/40 group-hover:rotate-90 group-hover:text-[var(--yellow)] group-focus-visible:rotate-90 group-focus-visible:text-[var(--yellow)]'
                        }`}
                        strokeWidth={11}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <MotionReveal delay={0.08} className="lg:col-span-7 lg:border-l-2 lg:border-[var(--cobalt)] lg:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: STUDIO_EASE }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[var(--cobalt)]">
                    {activeService.index} · {activeService.title}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase leading-[1.08] text-[var(--black)] sm:text-3xl">
                  {activeService.headline}
                </h3>

                <p className="text-base leading-relaxed text-[var(--black)]/85">
                  {activeService.summary}
                </p>

                <InteractiveServiceDemo serviceId={activeService.id} />

                <InteractiveDisciplineGraphic serviceId={activeService.id} />

                {activeService.sectors && activeService.sectors.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {activeService.sectors.map((sector, sIdx) => (
                      <motion.div
                        key={sector.id}
                        whileHover={prefersReduced ? undefined : { y: -3 }}
                        transition={STUDIO_SPRING}
                        className="flex flex-col justify-between border-2 border-[var(--black)] bg-[var(--white)] p-4 shadow-[4px_4px_0_var(--black)] transition-shadow hover:shadow-[6px_6px_0_var(--cobalt)]"
                      >
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                            Sector 0{sIdx + 1}
                          </div>
                          <h4 className="mt-1 font-display text-base font-extrabold uppercase text-[var(--black)]">
                            {sector.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--black)]/80">
                            {sector.detail}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectService(sector.formOption)}
                          className="mt-3 self-start cursor-pointer text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cobalt)] underline decoration-2 underline-offset-4 hover:text-[var(--black)]"
                        >
                          Scope {sector.title} →
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.08, ease: STUDIO_EASE }}
                  className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Deliverables
                    </div>
                    <p className="mt-2 leading-relaxed text-[var(--black)]/85">
                      {activeService.deliverables.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Primary Stack
                    </div>
                    <p className="mt-2 leading-relaxed text-[var(--black)]/85">
                      {activeService.stack.join(' · ')}
                    </p>
                  </div>
                </motion.div>

                <div className="pt-2">
                  <PillNotchButton
                    type="button"
                    variant="yellow"
                    onClick={() => onSelectService(activeService.formOption)}
                    data-cursor="action"
                  >
                    Scope {activeService.title}
                  </PillNotchButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </MotionReveal>
        </div>
      </div>
      <SlitDivider variant="cobalt" />
    </section>
  );
}
