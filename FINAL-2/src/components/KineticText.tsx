import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';
import { STUDIO_SERVICES } from '../data/studioData';
import { LogoAsterisk, SlitDivider } from './BrandLogo';
import { STUDIO_SPRING } from './HomeMotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

/**
 * Services Tilted Double Marquee:
 * Cobalt (#1645FF) and Black (#101010) strips crossing at opposite angles with spinning asterisks between words.
 * Keeps running continuously, speeds up slightly with scroll velocity, and reverses direction on scroll up.
 */
export function ScrollKineticBand() {
  const containerRef = useRef<HTMLElement>(null);
  const trackOneRef = useRef<HTMLDivElement>(null);
  const trackTwoRef = useRef<HTMLDivElement>(null);
  const hoverSpeedRef = useRef(1);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !trackOneRef.current || !trackTwoRef.current) return;

    let offsetOne = 0;
    let offsetTwo = -25;
    let scrollDir = -1;
    let velocityBoost = 0;
    let currentSpeedFactor = 1;
    let rafId = 0;

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (self.direction !== 0) {
          scrollDir = self.direction === 1 ? -1 : 1;
        }
        velocityBoost = Math.min(6.5, Math.abs(self.getVelocity()) / 220);
      },
    });

    if (import.meta.env.DEV) {
      console.assert(Boolean(st), 'ScrollKineticBand ScrollTrigger failed to initialise');
    }

    const tick = () => {
      velocityBoost *= 0.93;
      currentSpeedFactor += (hoverSpeedRef.current - currentSpeedFactor) * 0.08;
      const baseSpeed = (0.065 + velocityBoost * 0.075) * currentSpeedFactor;

      offsetOne += baseSpeed * scrollDir;
      offsetTwo -= baseSpeed * 0.85 * scrollDir;

      if (offsetOne <= -50) offsetOne += 50;
      if (offsetOne >= 0) offsetOne -= 50;
      if (offsetTwo <= -50) offsetTwo += 50;
      if (offsetTwo >= 0) offsetTwo -= 50;

      if (trackOneRef.current) {
        trackOneRef.current.style.transform = `translate3d(${offsetOne.toFixed(3)}%, 0, 0)`;
      }
      if (trackTwoRef.current) {
        trackTwoRef.current.style.transform = `translate3d(${offsetTwo.toFixed(3)}%, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      st.kill();
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const serviceTitles = STUDIO_SERVICES.flatMap((s) =>
    s.sectors && s.sectors.length > 0
      ? [s.title.toUpperCase(), ...s.sectors.map((sec) => sec.title.toUpperCase())]
      : [s.title.toUpperCase()],
  );
  const repeatedOne = [...serviceTitles, ...serviceTitles];
  const repeatedTwo = [...serviceTitles.slice().reverse(), ...serviceTitles.slice().reverse()];

  return (
    <section
      ref={containerRef}
      aria-label="Services showcase marquee"
      className="relative overflow-hidden bg-[var(--neutral)] py-16 text-[var(--black)] select-none sm:py-24"
    >
      <div className="mx-auto mb-10 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 sm:px-10 lg:px-14">
        <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
          <LogoAsterisk className="animate-spin-slow h-4 w-4 text-[var(--cobalt)]" strokeWidth={11} />
          <span>Services in motion</span>
        </span>
        <motion.span
          whileHover={prefersReduced ? undefined : { rotate: 1.5, scale: 1.05, y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={STUDIO_SPRING}
          className="inline-block cursor-default border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)] shadow-[3px_3px_0_var(--black)]"
        >
          Design · Code · Brand
        </motion.span>
      </div>

      {/* Tilted Double Crossing Marquee Strips (slows gently on hover for easy scanning) */}
      <div
        onMouseEnter={() => {
          hoverSpeedRef.current = 0.35;
        }}
        onMouseLeave={() => {
          hoverSpeedRef.current = 1;
        }}
        className="relative flex min-h-[15rem] flex-col items-center justify-center sm:min-h-[20rem]"
      >
        {/* Strip 1: Cobalt tilted -2.5deg */}
        <div
          data-cursor-contrast="cobalt"
          className="relative z-10 w-[118%] -translate-y-2 -rotate-[2.5deg] overflow-hidden border-y-2 border-[var(--black)] bg-[var(--cobalt)] py-4 text-[var(--white)] shadow-[0_6px_0_var(--black)] sm:py-5"
        >
          <div
            ref={trackOneRef}
            className="flex w-max items-center gap-7 pr-7 will-change-transform sm:gap-11 sm:pr-11"
          >
            {repeatedOne.map((label, idx) => (
              <span
                key={`strip1-${label}-${idx}`}
                className="inline-flex items-center gap-7 whitespace-nowrap sm:gap-11"
              >
                <span
                  className={`font-condensed uppercase tracking-normal ${
                    idx % 2 === 0 ? 'text-[var(--yellow)]' : 'text-[var(--white)]'
                  }`}
                  style={{ fontSize: 'clamp(2.35rem, 5.8vw, 5.2rem)', lineHeight: 0.94 }}
                >
                  {label}
                </span>
                <LogoAsterisk
                  className="animate-spin-slow h-6 w-6 text-[var(--yellow)] sm:h-8 sm:w-8"
                  strokeWidth={11}
                />
              </span>
            ))}
          </div>
        </div>

        {/* Strip 2: Black tilted +2.5deg crossing Cobalt */}
        <div className="relative z-20 w-[118%] translate-y-2 rotate-[2.5deg] overflow-hidden border-y-2 border-[var(--cobalt)] bg-[var(--black)] py-4 text-[var(--yellow)] shadow-[0_6px_0_var(--cobalt)] sm:py-5">
          <div
            ref={trackTwoRef}
            className="flex w-max items-center gap-7 pr-7 will-change-transform sm:gap-11 sm:pr-11"
          >
            {repeatedTwo.map((label, idx) => (
              <span
                key={`strip2-${label}-${idx}`}
                className="inline-flex items-center gap-7 whitespace-nowrap sm:gap-11"
              >
                <span
                  className={`font-condensed uppercase tracking-normal ${
                    idx % 2 === 0 ? 'text-[var(--white)]' : 'text-[var(--yellow)]'
                  }`}
                  style={{ fontSize: 'clamp(2.35rem, 5.8vw, 5.2rem)', lineHeight: 0.94 }}
                >
                  {label}
                </span>
                <LogoAsterisk
                  className="animate-spin-slow h-6 w-6 text-[var(--cobalt)] sm:h-8 sm:w-8"
                  strokeWidth={11}
                />
              </span>
            ))}
          </div>
        </div>
      </div>

      <SlitDivider variant="black" className="mt-16 sm:mt-24" />
    </section>
  );
}

const LEAD_WORDS = ['We', 'design', 'and', 'build', 'digital', 'products', 'with', 'a'];
const HIGHLIGHT_WORDS = ['point', 'of', 'view.'];

/**
 * Fully reversible scroll-scrubbed statement (~200vh section with sticky centered frame):
 * - Scrolling down fills words sequentially from 18% opacity to 100% solid ink (cobalt + black on highlight).
 * - After the last word fills, the #FFDF55 highlight behind "point of view." wipes scaleX(0 -> 1, origin left).
 * - Scrolling back up smoothly reverses both the marker wipe and every word fill.
 */
export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsWrapRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const bracketRotate = useTransform(scrollYProgress, [0, 1], [-8, 12]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const wordsEl = wordsWrapRef.current;
    const markerEl = markerRef.current;
    if (!sectionEl || !wordsEl || !markerEl) return;

    const fills = Array.from(wordsEl.querySelectorAll<HTMLElement>('[data-word-fill]'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(fills, { opacity: 1 });
      gsap.set(markerEl, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(fills, { opacity: 0.18 });
      gsap.set(markerEl, { scaleX: 0, transformOrigin: 'left center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 55%',
          end: 'bottom 88%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      if (import.meta.env.DEV) {
        console.assert(
          Boolean(tl.scrollTrigger),
          'StatementSection ScrollTrigger failed to initialise',
        );
      }

      // Word-by-word sequential solid fill (18% -> 100%)
      tl.to(fills, {
        opacity: 1,
        duration: 0.28,
        stagger: 0.12,
        ease: 'none',
      })
        // Yellow marker highlight behind "point of view." wipes in cleanly after the last word fills
        .to(
          markerEl,
          {
            scaleX: 1,
            duration: 0.45,
            ease: 'none',
          },
          '>+0.04',
        );
    }, sectionRef);

    // Recompute trigger bounds cleanly once web fonts settle
    document.fonts?.ready?.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[200vh] overflow-x-clip bg-[var(--neutral)] text-[var(--black)]"
    >
      {/* Sticky full-viewport frame (top clears sticky 2px-bordered navbar; outer section uses overflow-x-clip so sticky never breaks) */}
      <div className="sticky top-[4.75rem] flex h-[calc(100dvh-4.75rem)] flex-col justify-between overflow-hidden sm:top-[5.25rem] sm:h-[calc(100dvh-5.25rem)]">
        {/* Oversized cropped background display accent with subtle scroll parallax */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: watermarkY }}
          className="pointer-events-none absolute -top-8 -right-8 font-display font-black uppercase text-[var(--cobalt)]/[0.06] select-none"
        >
          <span style={{ fontSize: 'clamp(8rem, 26vw, 22rem)', lineHeight: 0.8 }}>UD</span>
        </motion.div>

        {/* Floating geometric brand asterisk graphic */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { rotate: bracketRotate }}
          className="pointer-events-none absolute right-8 bottom-10 hidden text-[var(--cobalt)]/20 lg:block"
        >
          <LogoAsterisk className="h-24 w-24" strokeWidth={7} />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div
            ref={wordsWrapRef}
            className="max-w-[20ch] font-display font-black tracking-[0.01em]"
            style={{
              fontSize: 'clamp(1.95rem, 5.8vw, 5.5rem)',
              lineHeight: 1.06,
            }}
          >
            {LEAD_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="mr-[0.26em] inline-block py-0.5">
                <span
                  data-word-fill
                  className="inline-block text-[var(--cobalt)]"
                >
                  {word}
                </span>
              </span>
            ))}

            {/* Single inline-block wrapper for "point of view." with yellow highlight wipe behind solid dark ink */}
            <span className="relative inline-block max-w-full px-2.5 py-0.5 align-baseline [box-decoration-break:clone] sm:px-3.5">
              <span
                ref={markerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 origin-left border-b-4 border-[var(--black)] bg-[var(--yellow)]"
              />
              <span className="relative z-10 inline-flex flex-wrap gap-x-[0.26em]">
                {HIGHLIGHT_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    data-word-fill
                    className="inline-block text-[var(--black)]"
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
            <motion.span
              whileHover={
                prefersReduced
                  ? undefined
                  : { rotate: 1.5, y: -3, boxShadow: '7px 7px 0 var(--cobalt)' }
              }
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={STUDIO_SPRING}
              className="inline-block -rotate-1 cursor-default border-2 border-[var(--black)] bg-[var(--white)] px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-[var(--black)] shadow-[4px_4px_0_var(--black)] sm:text-sm"
            >
              UI/UX · Web · Mobile · Brand systems
            </motion.span>
          </div>
        </div>

        <SlitDivider variant="cobalt" />
      </div>
    </section>
  );
}
