import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { STUDIO_WORK, StudioWorkItem } from '../data/studioData';
import { CloseGlyph, LogoAsterisk, NotchArrow } from './BrandLogo';
import { ProjectGraphicIllustration } from './WorkSection';

interface CaseStudyModalProps {
  item: StudioWorkItem | null;
  onClose: () => void;
  onSelectWorkItem: (item: StudioWorkItem) => void;
}

const OVERVIEW_MEDIA: Record<
  string,
  {
    src: string;
    alt: string;
    eyebrow: string;
    tag: string;
    caption: string;
  }
> = {
  '1-by-2-studio': {
    src: '/assets/aistudio/Gemini_Generated_Image_vliupbvliupbvliu_2_fe7521c5.jpg',
    alt: 'One By Two Studio desktop website showcasing Stories Woven With Emotion, Recent Stories & Journal, and Instant Booking calendar',
    eyebrow: 'Website Preview',
    tag: '1×2 · Creative Studio',
    caption: 'Stories · Journal · Instant Booking',
  },
  'tn-29-exports-services': {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_9.26.11_PM_d67909f6.jpeg',
    alt: 'TN 29 Attendance and Task Management App showing Home, Attendance, and To-Do mobile screens',
    eyebrow: 'App Preview',
    tag: 'TN29 · Mobile System',
    caption: 'Home · Attendance · To-Do',
  },
};

function getFirstSentence(text: string): string {
  const match = text.match(/^.*?[.!?](?:\s|$)/);
  return match ? match[0].trim() : text;
}

export function CaseStudyModal({
  item,
  onClose,
  onSelectWorkItem,
}: CaseStudyModalProps) {
  const [wipeOverlay, setWipeOverlay] = useState<{
    title: string;
    tone: 'cobalt' | 'yellow';
  } | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevItemIdRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const visibleItems = STUDIO_WORK.filter((w) => w.visible);

  const clearWipeTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearWipeTimers();
  }, []);

  // Trigger big title-scaling color wipe on initial project open
  useEffect(() => {
    const prevId = prevItemIdRef.current;
    prevItemIdRef.current = item?.id ?? null;

    if (item && !prevId) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      clearWipeTimers();
      setWipeOverlay({
        title: item.title,
        tone: item.worldTheme === 'enterprise' ? 'cobalt' : 'yellow',
      });

      const t = window.setTimeout(() => {
        setWipeOverlay(null);
      }, 460);
      timersRef.current.push(t);
    }
  }, [item]);

  const handleCloseWithWipe = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !item) {
      onClose();
      return;
    }

    clearWipeTimers();
    setWipeOverlay({
      title: item.title,
      tone: item.worldTheme === 'enterprise' ? 'yellow' : 'cobalt',
    });

    const tClose = window.setTimeout(() => {
      onClose();
    }, 200);
    const tDone = window.setTimeout(() => {
      setWipeOverlay(null);
    }, 460);
    timersRef.current.push(tClose, tDone);
  }, [item, onClose]);

  useEffect(() => {
    if (!item) return;

    const previousActive = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseWithWipe();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus?.();
    };
  }, [item, handleCloseWithWipe]);

  const currentIdx = item ? visibleItems.findIndex((w) => w.id === item.id) : -1;
  const nextItem =
    currentIdx >= 0 && visibleItems.length > 1
      ? visibleItems[(currentIdx + 1) % visibleItems.length]
      : null;

  const handleStepNext = () => {
    if (!nextItem || wipeOverlay) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onSelectWorkItem(nextItem);
      return;
    }

    clearWipeTimers();
    const tone = nextItem.worldTheme === 'enterprise' ? 'cobalt' : 'yellow';
    setWipeOverlay({ title: nextItem.title, tone });

    const tSwap = window.setTimeout(() => {
      onSelectWorkItem(nextItem);
    }, 220);
    const tDone = window.setTimeout(() => {
      setWipeOverlay(null);
    }, 520);
    timersRef.current.push(tSwap, tDone);
  };

  return (
    <>
      <AnimatePresence>
        {item && (
          <motion.div
            key="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.7, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--black)]/85 p-3 sm:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseWithWipe();
            }}
          >
            <motion.div
              ref={dialogRef}
              key={item.id}
              data-lenis-prevent
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: [0.7, 0, 0.2, 1] }}
              className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto border-2 border-[var(--black)] bg-[var(--neutral)] text-[var(--black)] shadow-[10px_10px_0_var(--yellow)]"
            >
              {/* Cobalt Header Bar with Asterisk Accent & Yellow Close Button */}
              <div
                data-cursor-contrast="cobalt"
                className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-[var(--black)] bg-[var(--cobalt)] px-6 py-4 text-[var(--white)] sm:px-10"
              >
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]">
                  <LogoAsterisk className="animate-spin-slow h-4 w-4 text-[var(--yellow)]" strokeWidth={12} />
                  <span className="text-[var(--yellow)]">{item.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleCloseWithWipe}
                  aria-label="Close case study"
                  className="ud-btn-hard inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-[var(--yellow)] text-[var(--black)] hover:bg-[var(--white)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yellow)]"
                >
                  <CloseGlyph className="h-4 w-4" />
                </button>
              </div>

              {/* Minimal Poster Case Study Body */}
              <div className="p-6 sm:p-11">
                <h2
                  id="case-study-title"
                  className="line-clamp-2 max-w-2xl font-display text-2xl font-black uppercase leading-[1.02] text-[var(--black)] sm:text-4xl"
                >
                  {item.title}
                </h2>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--black)]/85 sm:text-lg">
                  {getFirstSentence(item.summary)}
                </p>

                {item.workflowSteps && item.workflowSteps.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {item.workflowSteps.map((step, idx) => (
                      <span key={step} className="inline-flex items-center gap-2">
                        <span className="rounded-full border-2 border-[var(--black)] bg-[var(--yellow)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--black)] shadow-[3px_3px_0_var(--black)]">
                          {step}
                        </span>
                        {idx < item.workflowSteps!.length - 1 && (
                          <NotchArrow className="h-4 w-4 text-[var(--cobalt)]" />
                        )}
                      </span>
                    ))}
                  </div>
                )}

                {/* Project Visual Preview in Overview */}
                <div className="mt-8">
                  {OVERVIEW_MEDIA[item.id] ? (
                    <div className="border-2 border-[var(--black)] bg-[var(--neutral)] p-4 shadow-[6px_6px_0_var(--black)] sm:p-6">
                      <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--black)] pb-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
                        <span className="inline-flex items-center gap-2 text-[var(--cobalt)]">
                          <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
                          <span>{OVERVIEW_MEDIA[item.id].eyebrow}</span>
                        </span>
                        <span>{OVERVIEW_MEDIA[item.id].tag}</span>
                      </div>

                      <div className="mx-auto aspect-[3/2] w-full max-w-[600px] overflow-hidden border-2 border-[var(--black)] bg-[var(--white)]">
                        <img
                          src={OVERVIEW_MEDIA[item.id].src}
                          alt={OVERVIEW_MEDIA[item.id].alt}
                          className="block h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t-2 border-[var(--black)] pt-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
                        <span>{item.lotLabel}</span>
                        <span className="text-[var(--cobalt)]">{OVERVIEW_MEDIA[item.id].caption}</span>
                      </div>
                    </div>
                  ) : (
                    <ProjectGraphicIllustration
                      item={item}
                      variant={item.worldTheme === 'enterprise' ? 'phone-trio' : 'contact-sheet'}
                    />
                  )}
                </div>

                {/* Clean Numbered Feature List (NO status pills) */}
                {item.features && item.features.length > 0 && (
                  <div className="mt-9 border-t-2 border-[var(--black)] pt-7">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Project Features
                    </div>
                    <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.features.map((feat, idx) => (
                        <li
                          key={feat}
                          className="flex items-baseline gap-3 border-2 border-[var(--black)] bg-[var(--white)] px-4 py-3 text-xs font-bold shadow-[3px_3px_0_var(--black)] sm:text-sm"
                        >
                          <span className="font-condensed text-lg text-[var(--cobalt)] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--black)]/70">
                      Features reflect project scope.
                    </p>
                  </div>
                )}

                <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t-2 border-[var(--black)]/20 pt-7">
                  <button
                    type="button"
                    onClick={handleCloseWithWipe}
                    className="ud-btn-hard cursor-pointer bg-[var(--white)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)] hover:bg-[var(--yellow)]"
                  >
                    Close
                  </button>

                  {nextItem && (
                    <button
                      type="button"
                      onClick={handleStepNext}
                      className="ud-btn-hard inline-flex cursor-pointer items-center gap-2 bg-[var(--cobalt)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-[var(--black)]"
                    >
                      <span>Next project</span>
                      <NotchArrow className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Big Cobalt / Yellow Wipe Transition Curtain with Huge Scaling Project Title */}
      <AnimatePresence>
        {wipeOverlay && (
          <motion.div
            key="case-study-title-wipe"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.32, ease: [0.7, 0, 0.2, 1] }}
            aria-hidden="true"
            className={`pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden px-6 text-center ${
              wipeOverlay.tone === 'cobalt'
                ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                : 'bg-[var(--yellow)] text-[var(--cobalt)]'
            }`}
          >
            <motion.div
              initial={{ scale: 0.72, opacity: 0.4 }}
              animate={{ scale: 1.08, opacity: 1 }}
              exit={{ scale: 1.24, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.7, 0, 0.2, 1] }}
              className="font-display font-black uppercase tracking-[0em]"
              style={{ fontSize: 'clamp(2.2rem, 8.5vw, 7.6rem)', lineHeight: 0.92 }}
            >
              {wipeOverlay.title}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
