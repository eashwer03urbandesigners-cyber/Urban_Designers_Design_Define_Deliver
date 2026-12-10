import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { STUDIO_STORY } from '../data/studioData';
import { NotchArrow, StudioLogoLockup } from './BrandLogo';
import { HERO_BACKGROUND } from './HeroSection';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function CinematicIntro({ visible, onComplete }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const flipSourceRef = useRef<HTMLDivElement>(null);
  const uGroupRef = useRef<SVGGElement>(null);
  const dGroupRef = useRef<SVGGElement>(null);
  const urbanTextRef = useRef<SVGTextElement>(null);
  const designersTextRef = useRef<SVGTextElement>(null);
  const asteriskTrRef = useRef<SVGGElement>(null);
  const asteriskBlRef = useRef<SVGGElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!visible) return;

    const previousActive = document.activeElement as HTMLElement | null;
    skipBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        skipBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousActive?.focus?.();
    };
  }, [visible, onComplete]);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const fadeTimer = window.setTimeout(() => {
        onComplete();
      }, 240);
      return () => window.clearTimeout(fadeTimer);
    }

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const startTimeline = async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Proceed even if font readiness promise rejects
      }
      if (cancelled || !rootRef.current || !flipSourceRef.current) return;

      // Guarantee top scroll position so FLIP target coordinates are stable
      window.scrollTo(0, 0);

      ctx = gsap.context(() => {
        gsap.set(uGroupRef.current, { y: 120, opacity: 0 });
        gsap.set(dGroupRef.current, { x: 96, opacity: 0 });
        gsap.set([asteriskTrRef.current, asteriskBlRef.current], {
          scale: 0,
          rotation: -180,
          opacity: 0,
        });
        gsap.set(urbanTextRef.current, { y: 14, opacity: 0 });
        gsap.set(designersTextRef.current, { y: -14, opacity: 0 });
        gsap.set(taglineRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });
        gsap.set(backdropRef.current, { opacity: 1 });
        gsap.set(flipSourceRef.current, { x: 0, y: 0, scale: 1 });

        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) onComplete();
          },
        });

        tl.to(
          uGroupRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
          },
          0.45,
        )
          .to(
            dGroupRef.current,
            {
              x: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
            },
            1.25,
          )
          .to(
            urbanTextRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power3.out',
            },
            2.05,
          )
          .to(
            designersTextRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power3.out',
            },
            2.12,
          )
          .to(
            [asteriskTrRef.current, asteriskBlRef.current],
            {
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.08,
              ease: 'back.out(1.4)',
            },
            2.14,
          )
          .to(
            taglineRef.current,
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.68,
              ease: 'power2.inOut',
            },
            2.28,
          )
          .to(
            [taglineRef.current, skipBtnRef.current],
            {
              opacity: 0,
              duration: 0.22,
              ease: 'power2.out',
            },
            3.78,
          )
          .add(() => {
            const sourceEl = flipSourceRef.current;
            const targetEl = document.querySelector('[data-hero-logo-slot]') as HTMLElement | null;
            if (!sourceEl || !targetEl || cancelled) return;

            const fromRect = sourceEl.getBoundingClientRect();
            const toRect = targetEl.getBoundingClientRect();
            if (fromRect.width <= 0 || toRect.width <= 0) return;

            const dx =
              toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
            const dy =
              toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
            const targetScale = toRect.width / fromRect.width;

            gsap.to(sourceEl, {
              x: dx,
              y: dy,
              scale: targetScale,
              duration: 0.66,
              ease: 'power3.inOut',
            });

            if (backdropRef.current) {
              gsap.to(backdropRef.current, {
                opacity: 0,
                duration: 0.44,
                delay: 0.18,
                ease: 'power2.out',
              });
            }
          }, 3.82)
          .to({}, { duration: 0.68 }, 3.82);
      }, rootRef);
    };

    startTimeline();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Urban Designers Studio Intro"
      data-cursor-contrast="cobalt"
      className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden p-4 select-none sm:p-8"
    >
      {/* Flat Brand Cobalt Backdrop Layer identical to HERO_BACKGROUND so FLIP handoff has zero colour jump */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        style={{ backgroundColor: HERO_BACKGROUND }}
        className="pointer-events-none fixed inset-0"
      />

      {/* Skip Control */}
      <div className="fixed top-5 right-5 z-30 sm:top-8 sm:right-10">
        <button
          ref={skipBtnRef}
          type="button"
          onClick={onComplete}
          className="ud-btn-hard inline-flex cursor-pointer items-center gap-2 bg-[var(--yellow)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)] hover:bg-[var(--white)] hover:text-[var(--black)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)]"
        >
          <span>Skip</span>
          <NotchArrow className="h-3.5 w-3.5" />
        </button>
      </div>

      <span className="sr-only">Urban Designers — Design. Define. Deliver.</span>

      {/* Exact Shared Canonical Lockup — identical colours & geometry to Hero [data-hero-logo-slot] */}
      <div
        ref={flipSourceRef}
        className="relative z-20 aspect-[550/378] w-[84vw] max-w-[660px] will-change-transform sm:w-[68vw] lg:w-[52vw]"
      >
        <StudioLogoLockup
          data-testid="intro-lockup"
          monolithColor="var(--yellow)"
          asteriskColor="var(--yellow)"
          spinAsterisks={false}
          className="h-full w-full"
          refs={{
            uGroup: uGroupRef,
            dGroup: dGroupRef,
            urbanText: urbanTextRef,
            designersText: designersTextRef,
            asteriskTr: asteriskTrRef,
            asteriskBl: asteriskBlRef,
          }}
        />
      </div>

      {/* Handwritten Tagline shown only during Intro build, omitted in Hero */}
      <div className="relative z-20 mt-4 flex justify-center sm:mt-6">
        <div
          ref={taglineRef}
          style={{ clipPath: 'inset(0 100% 0 0)' }}
          className="font-script -rotate-2 text-3xl font-bold tracking-wide text-[var(--white)] sm:text-5xl"
        >
          “{STUDIO_STORY.tagline}”
        </div>
      </div>
    </div>
  );
}
