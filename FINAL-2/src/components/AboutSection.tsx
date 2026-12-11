import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  ABOUT_BREAKDOWN,
  ABOUT_COMPANY,
  STUDIO_CONTACT,
  STUDIO_SERVICES,
  StudioRoute,
} from '../data/studioData';
import {
  LogoAsterisk,
  NotchArrow,
  PillNotchButton,
  SlitDivider,
  SocialIconButton,
} from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_SPRING } from './HomeMotionPrimitives';

interface AboutSectionProps {
  onNavigate?: (route: StudioRoute) => void;
  showAllDetails?: boolean;
}

const ABOUT_HEADLINE_WORDS = ABOUT_COMPANY.headlineWords;
const TRIO_START_DEG = [-6, 5, -5];
const TRIO_END_DEG = [-2, 1, -1];

export function AboutSection({ onNavigate, showAllDetails = false }: AboutSectionProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trioRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tapTimerRef = useRef<number | null>(null);

  // Visible by default so content never remains hidden if JS or observers fail
  const [headlineVisible, setHeadlineVisible] = useState(true);
  const [trioVisible, setTrioVisible] = useState(true);
  const [rowsVisible, setRowsVisible] = useState<boolean[]>(() =>
    STUDIO_SERVICES.map(() => true),
  );
  const [tappedServiceId, setTappedServiceId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  // Reversible viewport observers for headline, Design/Define/Deliver trio, and per-row Services list
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeadlineVisible(true);
      setTrioVisible(true);
      setRowsVisible(STUDIO_SERVICES.map(() => true));
      return;
    }

    const headlineEl = headlineRef.current;
    const trioEl = trioRef.current;
    const rowEls = rowRefs.current;
    const timers: number[] = [];

    const isInViewport = (el: Element) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      return rect.top < vh * 0.94 && rect.bottom > vh * 0.06;
    };

    const primeEntry = (el: Element | null, setter: (v: boolean) => void) => {
      if (!el) return;
      if (isInViewport(el)) {
        setter(false);
        const id1 = window.requestAnimationFrame(() => {
          const id2 = window.requestAnimationFrame(() => setter(true));
          timers.push(id2);
        });
        timers.push(id1);
      } else {
        setter(false);
      }
    };

    primeEntry(headlineEl, setHeadlineVisible);
    primeEntry(trioEl, setTrioVisible);

    // Prime each service row independently so scrolling past any row replays it on re-entry
    const initialRows = STUDIO_SERVICES.map((_, idx) => {
      const el = rowEls[idx];
      return Boolean(el && isInViewport(el));
    });
    setRowsVisible(STUDIO_SERVICES.map(() => false));
    if (initialRows.some(Boolean)) {
      const id1 = window.requestAnimationFrame(() => {
        const id2 = window.requestAnimationFrame(() => {
          setRowsVisible((prev) => prev.map((val, idx) => (initialRows[idx] ? true : val)));
        });
        timers.push(id2);
      });
      timers.push(id1);
    }

    const headlineObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHeadlineVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.12 },
    );
    if (headlineEl) headlineObserver.observe(headlineEl);

    const trioObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setTrioVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.12 },
    );
    if (trioEl) trioObserver.observe(trioEl);

    const rowObserver = new IntersectionObserver(
      (entries) => {
        setRowsVisible((prev) => {
          let changed = false;
          const next = [...prev];
          for (const entry of entries) {
            const idxAttr = entry.target.getAttribute('data-service-idx');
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
      if (el) rowObserver.observe(el);
    });

    // Safety net so headline never stays invisible if observer callback is delayed
    const safetyTimer = window.setTimeout(() => {
      if (headlineEl && isInViewport(headlineEl)) setHeadlineVisible(true);
      if (trioEl && isInViewport(trioEl)) setTrioVisible(true);
    }, 900);

    return () => {
      headlineObserver.disconnect();
      trioObserver.disconnect();
      rowObserver.disconnect();
      window.clearTimeout(safetyTimer);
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

  const triggerTapFeedback = (id: string) => {
    setTappedServiceId(id);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setTappedServiceId(null);
    }, 520);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--neutral)] text-[var(--black)]"
    >
      {/* Giant "ABOUT" cropped along the edge with scroll parallax */}
      <ScrollParallax
        yRange={['-10%', '14%']}
        className="pointer-events-none absolute -top-6 -left-6 z-0 select-none"
      >
        <div
          aria-hidden="true"
          className="font-display font-black uppercase text-[var(--cobalt)]/[0.08]"
          style={{ fontSize: 'clamp(6rem, 23vw, 20rem)', lineHeight: 0.8 }}
        >
          ABOUT
        </div>
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        {/* Split Header & Description */}
        <div className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className="inline-flex -rotate-1 items-center gap-3 border-2 border-[var(--black)] bg-[var(--yellow)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)] shadow-[4px_4px_0_var(--black)]"
            >
              <LogoAsterisk className="animate-spin-slow h-4 w-4 text-[var(--cobalt)]" strokeWidth={11} />
              <span>{ABOUT_COMPANY.eyebrow}</span>
            </motion.div>

            <h2
              ref={headlineRef}
              className="mt-5 font-display font-black uppercase text-[var(--black)]"
              style={{
                     fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                     lineHeight: 0.98,
                     maxWidth: '100%',
                     overflowWrap: 'break-word',
}}
            >
              {ABOUT_HEADLINE_WORDS.map((word, idx) => (
                <span key={word} className="mr-[0.22em] inline-block overflow-hidden py-0.5">
                  <span
                    className="inline-block transition-[transform,opacity] will-change-transform"
                    style={{
                      transform: headlineVisible
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(0, 108%, 0)',
                      opacity: headlineVisible ? 1 : 0,
                      transitionDuration: '560ms',
                      transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                      transitionDelay: headlineVisible ? `${idx * 80}ms` : '0ms',
                    }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>

            <motion.p
              whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className="mt-5 inline-block -rotate-2 border-2 border-[var(--black)] bg-[var(--white)] px-4 py-1.5 font-script text-2xl font-bold text-[var(--cobalt)] shadow-[4px_4px_0_var(--black)] sm:text-3xl"
            >
              “{ABOUT_COMPANY.stickerTagline}”
            </motion.p>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:pt-2">
            <p className="max-w-2xl text-base font-medium leading-relaxed text-[var(--black)] sm:text-xl">
              {ABOUT_COMPANY.overview}
            </p>

            {/* Nature of Business Official Scope Card */}
            <MotionReveal delay={0.06} className="mt-7">
              <div className="border-2 border-[var(--black)] bg-[var(--white)] p-5 shadow-[6px_6px_0_var(--cobalt)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--black)]/15 pb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                    <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
                    <span>{ABOUT_COMPANY.natureOfBusinessTitle}</span>
                  </span>
                  <span className="border-2 border-[var(--black)] bg-[var(--yellow)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--black)]">
                    Product + Client Delivery
                  </span>
                </div>

                <p className="mt-3.5 text-sm font-semibold leading-relaxed text-[var(--black)] sm:text-base">
                  {ABOUT_COMPANY.natureOfBusiness}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t-2 border-[var(--black)]/15 pt-4 sm:grid-cols-3">
                  {ABOUT_COMPANY.platforms.map((platform) => (
                    <motion.div
                      key={platform.name}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      transition={STUDIO_SPRING}
                      className="border-2 border-[var(--black)] bg-[var(--neutral)] p-3"
                    >
                      <div className="font-display text-xs font-black uppercase text-[var(--cobalt)]">
                        {platform.name}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-[var(--black)]/80">
                        {platform.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </MotionReveal>

            {/* Primary Actions + Icon-only Instagram / WhatsApp Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {onNavigate && (
                <PillNotchButton
                  type="button"
                  variant="cobalt"
                  onClick={() => onNavigate('/contact')}
                  data-cursor="action"
                >
                  Start a project
                </PillNotchButton>
              )}

              <SocialIconButton
                platform="instagram"
                href={STUDIO_CONTACT.instagramHref}
                surface="light"
                shadowTone="black"
              />

              <SocialIconButton
                platform="whatsapp"
                href={STUDIO_CONTACT.whatsappHref}
                surface="light"
                shadowTone="black"
              />

              {!showAllDetails && onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="cursor-pointer py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--cobalt)] underline decoration-2 underline-offset-8 hover:text-[var(--black)]"
                >
                  Full studio overview →
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-bold text-[var(--black)]">
              <a
                href={STUDIO_CONTACT.emailHref}
                className="max-w-full lowercase underline decoration-[var(--cobalt)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--cobalt)] [overflow-wrap:anywhere]"
                style={{ fontSize: 'clamp(0.75rem, 3.6vw, 0.9rem)' }}
              >
                {STUDIO_CONTACT.email}
              </a>
              <span aria-hidden="true" className="text-[var(--cobalt)]">
                ·
              </span>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="whitespace-nowrap underline decoration-[var(--black)]/40 decoration-2 underline-offset-4 transition-colors hover:text-[var(--cobalt)]"
                style={{ fontSize: 'clamp(0.75rem, 3.6vw, 0.9rem)' }}
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Design / Define / Deliver — Three Large Tilted Stickers rising & settling cleanly, replaying on re-entry */}
        <div
          ref={trioRef}
          className="mt-16 grid grid-cols-1 gap-8 border-t-2 border-[var(--black)] pt-14 md:grid-cols-3 lg:gap-10"
        >
          {ABOUT_BREAKDOWN.map((item, idx) => {
            const isCobalt = item.tone === 'cobalt';
            const isYellow = item.tone === 'yellow';
            const startDeg = TRIO_START_DEG[idx % TRIO_START_DEG.length];
            const endDeg = TRIO_END_DEG[idx % TRIO_END_DEG.length];
            const cardDelay = `${idx * 110}ms`;

            return (
              <div
                key={item.index}
                className="transition-[transform,opacity] will-change-transform"
                style={{
                  opacity: trioVisible ? 1 : 0,
                  transform: trioVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 48px, 0)',
                  transitionDuration: '620ms',
                  transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                  transitionDelay: trioVisible ? cardDelay : '0ms',
                }}
              >
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4, scale: 1.015 }}
                  transition={STUDIO_SPRING}
                  className={`h-full p-7 transition-transform hover:!rotate-0 sm:p-8 ${
                    isCobalt
                      ? 'ud-sticker-yellow bg-[var(--cobalt)] text-[var(--white)]'
                      : isYellow
                        ? 'ud-sticker bg-[var(--yellow)] text-[var(--black)]'
                        : 'ud-sticker-yellow bg-[var(--black)] text-[var(--yellow)]'
                  }`}
                  style={{
                    transform: `rotate(${trioVisible ? endDeg : startDeg}deg)`,
                    transitionDuration: '640ms',
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transitionDelay: trioVisible ? cardDelay : '0ms',
                  }}
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em]">
                    <span
                      className={`font-condensed text-3xl leading-none ${
                        isYellow ? 'text-[var(--cobalt)]' : 'text-[var(--yellow)]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <LogoAsterisk
                      className={`animate-spin-slow h-6 w-6 ${
                        isYellow ? 'text-[var(--cobalt)]' : 'text-[var(--yellow)]'
                      }`}
                      strokeWidth={11}
                    />
                  </div>

                  <h3
                    className={`mt-5 font-display text-3xl font-black uppercase ${
                      isYellow ? 'text-[var(--black)]' : 'text-[var(--white)]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-base ${
                      isCobalt
                        ? 'text-[var(--white)]/90'
                        : isYellow
                          ? 'text-[var(--black)]/85'
                          : 'text-[var(--neutral)]/85'
                    }`}
                  >
                    {item.detail}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Stacked Capabilities & Services List — Per-row viewport replay: slit line draws across, then number & title slide up from mask (0.08s stagger) */}
        <div className="mt-16 border-t-2 border-[var(--cobalt)] pt-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-block border-2 border-[var(--black)] bg-[var(--cobalt)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)] shadow-[4px_4px_0_var(--black)]">
              IT Services &amp; Client Capabilities
            </span>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="cursor-pointer text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)] underline decoration-[var(--cobalt)] decoration-2 underline-offset-4 hover:text-[var(--cobalt)]"
              >
                Explore full services →
              </button>
            )}
          </div>

          <div className="border-b-2 border-[var(--black)] bg-[var(--white)] shadow-[8px_8px_0_var(--black)]">
            {STUDIO_SERVICES.map((service, idx) => {
              const isVisible = rowsVisible[idx] ?? true;
              const lineDelay = `${idx * 80}ms`;
              const textDelay = `${idx * 80 + 130}ms`;
              const isTapped = tappedServiceId === service.id;

              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-service-idx={idx}
                  type="button"
                  onTouchStart={() => triggerTapFeedback(service.id)}
                  onClick={() => onNavigate?.('/services')}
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

                  {/* Cobalt Left-to-Right Wipe Layer */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-0 origin-left bg-[var(--cobalt)] transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
                      isTapped ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-6 sm:px-8">
                    <div className="flex min-w-0 items-baseline gap-5">
                      <span className="overflow-hidden">
                        <span
                          className={`inline-block font-condensed text-3xl tabular-nums transition-[transform,opacity,color] will-change-transform ${
                            isTapped
                              ? 'text-[var(--yellow)]'
                              : 'text-[var(--cobalt)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                          }`}
                          style={{
                            transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDuration: '520ms',
                            transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                            transitionDelay: isVisible ? textDelay : '0ms',
                          }}
                        >
                          {service.index}
                        </span>
                      </span>

                      <div className="min-w-0">
                        <div className="overflow-hidden">
                          <h3
                            className={`font-display text-lg font-black uppercase transition-[transform,opacity,color] will-change-transform sm:text-2xl ${
                              isTapped
                                ? 'text-[var(--yellow)]'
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
                          </h3>
                        </div>
                        <p
                          className={`mt-1 text-sm transition-colors duration-300 ${
                            isTapped
                              ? 'text-[var(--white)]/90'
                              : 'text-[var(--black)]/75 group-hover:text-[var(--white)]/90 group-focus-visible:text-[var(--white)]/90'
                          }`}
                        >
                          {service.headline}
                        </p>
                        {service.sectors && service.sectors.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {service.sectors.map((sector) => (
                              <span
                                key={sector.id}
                                className={`inline-block border-2 border-[var(--black)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                                  isTapped
                                    ? 'bg-[var(--yellow)] text-[var(--black)]'
                                    : 'bg-[var(--neutral)] text-[var(--black)] group-hover:bg-[var(--yellow)]'
                                }`}
                              >
                                {sector.title}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Micro-Icons: Sliding NotchArrow + 90deg Rotating Asterisk */}
                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center text-[var(--yellow)] transition-[transform,opacity] duration-300 ${
                          isTapped
                            ? 'translate-x-0 opacity-100'
                            : '-translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                        }`}
                      >
                        <NotchArrow className="h-4 w-4" />
                      </span>
                      <LogoAsterisk
                        className={`h-5 w-5 transition-[transform,color] duration-300 ${
                          isTapped
                            ? 'rotate-90 text-[var(--yellow)]'
                            : 'text-[var(--cobalt)] group-hover:rotate-90 group-hover:text-[var(--yellow)] group-focus-visible:rotate-90 group-focus-visible:text-[var(--yellow)]'
                        }`}
                        strokeWidth={11}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <SlitDivider variant="black" />
    </section>
  );
}
