import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { STUDIO_WORK, StudioWorkItem } from '../data/studioData';
import {
  LogoAsterisk,
  NotchArrow,
  PillNotchButton,
  SlitDivider,
} from './BrandLogo';
import {
  MotionReveal,
  ScrollParallax,
  STUDIO_EASE,
  STUDIO_SPRING,
} from './HomeMotionPrimitives';

interface WorkSectionProps {
  onSelectWorkItem: (item: StudioWorkItem) => void;
  onCommissionDirection?: (item: StudioWorkItem) => void;
  showAllFilters?: boolean;
  onViewAllClick?: () => void;
}

const CATEGORIES: Array<'All' | StudioWorkItem['category']> = [
  'All',
  'Web Development',
  'Mobile Apps',
];

/**
 * Pure brand-graphic SVG Illustrations (zero fake screenshots, zero mock UI dashboards, zero stock photos).
 * Clearly labeled "Illustration".
 */
export function ProjectGraphicIllustration({
  item,
  variant = 'contact-sheet',
  compact = false,
}: {
  item: StudioWorkItem;
  variant?: 'contact-sheet' | 'phone-trio';
  compact?: boolean;
}) {
  if (variant === 'phone-trio') {
    return (
      <div
        className={`relative overflow-hidden border-2 border-[var(--black)] bg-[var(--neutral)] text-[var(--black)] shadow-[6px_6px_0_var(--black)] ${
          compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
        }`}
      >
        <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--black)] pb-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
          <span className="inline-flex items-center gap-2 text-[var(--cobalt)]">
            <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
            <span>Illustration</span>
          </span>
          <span>TN29 · Mobile System</span>
        </div>

        {/* Clean SVG Phone Silhouettes with Pure Geometric Brand Graphics */}
        <svg
          viewBox="0 0 520 300"
          fill="none"
          role="img"
          aria-label="Illustration of TN 29 Exports and Services mobile app frames"
          className="h-auto w-full"
        >
          {/* Background tilted yellow poster tag */}
          <rect
            x="24"
            y="30"
            width="472"
            height="236"
            fill="var(--yellow)"
            stroke="var(--black)"
            strokeWidth="3"
          />

          {/* Large bold background numeral */}
          <text
            x="38"
            y="240"
            fill="var(--cobalt)"
            opacity="0.16"
            fontFamily="Anton, sans-serif"
            fontSize="190"
          >
            02
          </text>

          {/* Left Phone Silhouette */}
          <g transform="translate(86, 18)">
            <rect
              x="6"
              y="6"
              width="148"
              height="260"
              rx="24"
              fill="var(--black)"
            />
            <rect
              x="0"
              y="0"
              width="148"
              height="260"
              rx="24"
              fill="var(--white)"
              stroke="var(--black)"
              strokeWidth="4"
            />
            {/* Speaker pill */}
            <rect x="49" y="14" width="50" height="8" rx="4" fill="var(--black)" />
            {/* Pure brand blocks inside phone frame */}
            <rect
              x="16"
              y="38"
              width="116"
              height="74"
              rx="14"
              fill="var(--cobalt)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <text
              x="30"
              y="84"
              fill="var(--yellow)"
              fontFamily="Unbounded, sans-serif"
              fontWeight="900"
              fontSize="24"
            >
              TN29
            </text>
            <rect
              x="16"
              y="128"
              width="116"
              height="34"
              rx="17"
              fill="var(--yellow)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <rect
              x="16"
              y="174"
              width="82"
              height="30"
              rx="15"
              fill="var(--neutral)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <circle cx="116" cy="189" r="14" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="3" />
            <rect x="44" y="236" width="60" height="6" rx="3" fill="var(--black)" />
          </g>

          {/* Right Overlapping Tilted Phone Silhouette */}
          <g transform="translate(278, 22) rotate(3)">
            <rect x="6" y="6" width="148" height="254" rx="24" fill="var(--black)" />
            <rect
              x="0"
              y="0"
              width="148"
              height="254"
              rx="24"
              fill="var(--cobalt)"
              stroke="var(--black)"
              strokeWidth="4"
            />
            <rect x="49" y="14" width="50" height="8" rx="4" fill="var(--yellow)" />
            {/* Asterisk emblem inside cobalt phone frame */}
            <g stroke="var(--yellow)" strokeWidth="9" strokeLinecap="round" transform="translate(39, 44) scale(0.7)">
              <line x1="50" y1="12" x2="50" y2="88" />
              <line x1="17" y1="31" x2="83" y2="69" />
              <line x1="83" y1="31" x2="17" y2="69" />
            </g>
            <rect
              x="18"
              y="136"
              width="112"
              height="36"
              rx="18"
              fill="var(--white)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <rect
              x="18"
              y="184"
              width="112"
              height="36"
              rx="18"
              fill="var(--yellow)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <rect x="44" y="232" width="60" height="6" rx="3" fill="var(--white)" />
          </g>
        </svg>

        <div className="mt-4 flex items-center justify-between border-t-2 border-[var(--black)] pt-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
          <span>{item.lotLabel}</span>
          <span className="text-[var(--cobalt)]">Brand Graphic Composition</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border-2 border-[var(--neutral)] bg-[var(--black)] text-[var(--neutral)] shadow-[6px_6px_0_var(--yellow)] ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--neutral)]/30 pb-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span className="inline-flex items-center gap-2 text-[var(--yellow)]">
          <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
          <span>Illustration</span>
        </span>
        <span>Contact Sheet · Viewfinder</span>
      </div>

      {/* Contact-Sheet / Viewfinder Pure SVG Brand Composition */}
      <svg
        viewBox="0 0 520 300"
        fill="none"
        role="img"
        aria-label="Illustration of 1 by 2 Studio viewfinder and contact sheet frame"
        className="h-auto w-full"
      >
        {/* Contact-sheet film sprocket strip top & bottom */}
        <rect x="8" y="8" width="504" height="284" fill="#101010" stroke="var(--neutral)" strokeWidth="2.5" />
        {[36, 92, 148, 204, 260, 316, 372, 428, 484].map((x) => (
          <g key={x}>
            <rect x={x - 10} y="16" width="18" height="10" rx="2" fill="var(--neutral)" opacity="0.55" />
            <rect x={x - 10} y="274" width="18" height="10" rx="2" fill="var(--neutral)" opacity="0.55" />
          </g>
        ))}

        {/* Left Film Crop Frame (Neutral) */}
        <rect
          x="26"
          y="42"
          width="276"
          height="216"
          fill="var(--neutral)"
          stroke="var(--yellow)"
          strokeWidth="3"
        />

        {/* Right Accent Film Frame (Cobalt) */}
        <rect
          x="320"
          y="42"
          width="174"
          height="216"
          fill="var(--cobalt)"
          stroke="var(--neutral)"
          strokeWidth="3"
        />

        {/* Viewfinder Corner Crop Marks inside Neutral Frame */}
        <path d="M52 84V64H72" stroke="var(--black)" strokeWidth="4" />
        <path d="M276 84V64H256" stroke="var(--black)" strokeWidth="4" />
        <path d="M52 216V236H72" stroke="var(--black)" strokeWidth="4" />
        <path d="M276 216V236H256" stroke="var(--black)" strokeWidth="4" />

        {/* Viewfinder Aperture Circle + Crosshair */}
        <circle cx="164" cy="150" r="64" fill="var(--yellow)" stroke="var(--black)" strokeWidth="4" />
        <circle cx="164" cy="150" r="34" fill="var(--black)" />
        <circle cx="164" cy="150" r="12" fill="var(--cobalt)" />
        <line x1="164" y1="70" x2="164" y2="96" stroke="var(--black)" strokeWidth="3" />
        <line x1="164" y1="204" x2="164" y2="230" stroke="var(--black)" strokeWidth="3" />
        <line x1="84" y1="150" x2="110" y2="150" stroke="var(--black)" strokeWidth="3" />
        <line x1="218" y1="150" x2="244" y2="150" stroke="var(--black)" strokeWidth="3" />

        {/* Cobalt Right Frame Geometric Typography & Asterisk */}
        <text
          x="340"
          y="108"
          fill="var(--yellow)"
          fontFamily="Anton, sans-serif"
          fontSize="68"
        >
          1×2
        </text>
        <g stroke="var(--white)" strokeWidth="9" strokeLinecap="round" transform="translate(368, 134) scale(0.76)">
          <line x1="50" y1="12" x2="50" y2="88" />
          <line x1="17" y1="31" x2="83" y2="69" />
          <line x1="83" y1="31" x2="17" y2="69" />
        </g>
        <rect x="340" y="218" width="132" height="22" rx="11" fill="var(--yellow)" />
      </svg>

      <div className="mt-4 flex items-center justify-between border-t-2 border-[var(--neutral)]/30 pt-2.5 text-[10px] font-bold uppercase tracking-[0.18em]">
        <span>{item.lotLabel}</span>
        <span className="text-[var(--yellow)]">Brand Graphic Composition</span>
      </div>
    </div>
  );
}

/**
 * Floating Preview Directory on /work
 */
function WorkIndexDirectory({
  items,
  onSelectWorkItem,
}: {
  items: StudioWorkItem[];
  onSelectWorkItem: (item: StudioWorkItem) => void;
}) {
  const [hoveredItem, setHoveredItem] = useState<StudioWorkItem | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${currentX + 24}px, ${currentY - 120}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const prefersReduced = useReducedMotion();

  return (
    <div className="relative bg-[var(--black)] py-20 text-[var(--white)] sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <MotionReveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)]">
              Client Index
            </p>
            <h3 className="mt-2 font-display text-3xl font-black uppercase text-[var(--white)] sm:text-5xl">
              Selected Client Projects
            </h3>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--neutral)]/75">
            Select a project to inspect scope
          </p>
        </MotionReveal>

        <div className="divide-y-2 divide-[var(--neutral)]/20 border-y-2 border-[var(--yellow)]">
          {items.map((item, idx) => {
            const isHovered = hoveredItem?.id === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.42, delay: idx * 0.08, ease: STUDIO_EASE }}
                whileTap={prefersReduced ? undefined : { scale: 0.992 }}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                onFocus={() => setHoveredItem(item)}
                onBlur={() => setHoveredItem(null)}
                onClick={() => onSelectWorkItem(item)}
                data-cursor="view"
                className="group flex w-full cursor-pointer flex-col justify-between gap-4 py-8 text-left transition-colors sm:flex-row sm:items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)]"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-condensed text-4xl text-[var(--yellow)] tabular-nums">
                    {item.index}
                  </span>
                  <span
                    className={`font-display text-2xl font-black uppercase transition-transform duration-300 sm:text-4xl lg:text-5xl ${
                      isHovered ? 'translate-x-2 text-[var(--yellow)]' : 'text-[var(--white)]'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                <div className="flex items-center gap-6 pl-12 sm:pl-0">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--neutral)]/80">
                    {item.discipline}
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isHovered
                        ? 'scale-110 border-[var(--yellow)] bg-[var(--yellow)] text-[var(--black)]'
                        : 'border-[var(--neutral)]/40 text-[var(--white)]'
                    }`}
                  >
                    <NotchArrow className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating Poster Graphic Preview on Fine Pointer */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-80 transition-opacity duration-200 lg:block ${
          hoveredItem ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredItem && (
          <ProjectGraphicIllustration
            item={hoveredItem}
            variant={hoveredItem.worldTheme === 'enterprise' ? 'phone-trio' : 'contact-sheet'}
            compact
          />
        )}
      </div>
    </div>
  );
}

/**
 * Home Portfolio Teaser Showpiece showcasing ONLY the 2 real client projects in dual poster styles.
 */
function HomeWorkTeaser({
  items,
  onSelectWorkItem,
  onViewAllClick,
}: {
  items: StudioWorkItem[];
  onSelectWorkItem: (item: StudioWorkItem) => void;
  onViewAllClick?: () => void;
}) {
  return (
    <section id="work" className="relative overflow-hidden bg-[var(--black)] text-[var(--white)]">
      {/* Oversized cropped background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-10 font-display font-black uppercase text-[var(--white)]/[0.04] select-none"
        style={{ fontSize: 'clamp(6rem, 22vw, 18rem)', lineHeight: 0.85 }}
      >
        WORK
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="flex flex-col justify-between gap-8 border-b-2 border-[var(--yellow)] pb-10 md:flex-row md:items-end">
          <div>
            <div className="inline-block -rotate-1 border-2 border-[var(--yellow)] bg-[var(--cobalt)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)] shadow-[4px_4px_0_var(--yellow)]">
              Selected Client Work
            </div>
            <h2
              className="mt-5 font-display font-black uppercase text-[var(--white)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.92,
              }}
            >
              Two Built Systems
            </h2>
          </div>

          {onViewAllClick && (
            <PillNotchButton
              type="button"
              variant="yellow"
              onClick={onViewAllClick}
              data-cursor="explore"
            >
              Open full work exhibition
            </PillNotchButton>
          )}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {items.map((item) => {
            const isEnterprise = item.worldTheme === 'enterprise';
            return (
              <article
                key={item.id}
                className={`relative flex flex-col justify-between border-2 p-6 sm:p-9 ${
                  isEnterprise
                    ? 'border-[var(--black)] bg-[var(--cobalt)] text-[var(--white)] shadow-[8px_8px_0_var(--yellow)]'
                    : 'border-[var(--black)] bg-[var(--neutral)] text-[var(--black)] shadow-[8px_8px_0_var(--cobalt)]'
                }`}
              >
                <div>
                  {/* Big Poster Numeral + Sticker Label */}
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-condensed text-7xl leading-[0.82] tabular-nums sm:text-8xl ${
                        isEnterprise ? 'text-[var(--yellow)]' : 'text-[var(--cobalt)]'
                      }`}
                    >
                      {item.index}
                    </span>

                    <span
                      className={`rotate-2 border-2 border-[var(--black)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] shadow-[3px_3px_0_var(--black)] ${
                        isEnterprise
                          ? 'bg-[var(--yellow)] text-[var(--black)]'
                          : 'bg-[var(--black)] text-[var(--yellow)]'
                      }`}
                    >
                      {item.lotLabel}
                    </span>
                  </div>

                  {/* Brand-Graphic SVG Illustration */}
                  <div className="mt-6">
                    <ProjectGraphicIllustration
                      item={item}
                      variant={isEnterprise ? 'phone-trio' : 'contact-sheet'}
                      compact
                    />
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-black uppercase leading-tight sm:text-3xl">
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-base ${
                      isEnterprise ? 'text-[var(--white)]/90' : 'text-[var(--black)]/85'
                    }`}
                  >
                    {item.summary}
                  </p>

                  {item.workflowSteps && item.workflowSteps.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {item.workflowSteps.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-2">
                          <span className="rounded-full border-2 border-[var(--black)] bg-[var(--yellow)] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[var(--black)] shadow-[3px_3px_0_var(--black)]">
                            {step}
                          </span>
                          {i < item.workflowSteps!.length - 1 && (
                            <NotchArrow className="h-3.5 w-3.5 text-[var(--yellow)]" />
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Clean Numbered List (NO "Scope" status pills) */}
                  {item.features && item.features.length > 0 && (
                    <ol className="mt-6 space-y-2 border-t-2 border-current/25 pt-5 text-xs sm:text-sm">
                      {item.features.map((feat, fIdx) => (
                        <li key={feat} className="flex items-baseline gap-3">
                          <span
                            className={`font-condensed text-base tabular-nums ${
                              isEnterprise ? 'text-[var(--yellow)]' : 'text-[var(--cobalt)]'
                            }`}
                          >
                            0{fIdx + 1}
                          </span>
                          <span className="font-semibold">{feat}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-current/25 pt-6">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                      isEnterprise ? 'text-[var(--yellow)]' : 'text-[var(--black)]/70'
                    }`}
                  >
                    Features reflect project scope.
                  </span>

                  <PillNotchButton
                    type="button"
                    variant={isEnterprise ? 'yellow' : 'cobalt'}
                    onClick={() => onSelectWorkItem(item)}
                    data-cursor="view"
                  >
                    Inspect project
                  </PillNotchButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <SlitDivider variant="yellow" />
    </section>
  );
}

/**
 * Unified, symmetric project card rendered side-by-side in the /work Exhibition grid
 * so index headers, summaries, SVG illustrations, workflow steps, feature grids, and CTAs align across columns.
 */
function AlignedProjectCard({
  item,
  index = 0,
  onSelectWorkItem,
  onCommissionDirection,
}: {
  item: StudioWorkItem;
  index?: number;
  onSelectWorkItem: (item: StudioWorkItem) => void;
  onCommissionDirection?: (item: StudioWorkItem) => void;
}) {
  const isEnterprise = item.worldTheme === 'enterprise';
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      data-cursor-contrast={isEnterprise ? 'cobalt' : undefined}
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay: index * 0.1, ease: STUDIO_EASE }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      className={`group/card flex h-full flex-col border-2 border-[var(--black)] p-6 transition-shadow duration-300 sm:p-8 ${
        isEnterprise
          ? 'bg-[var(--cobalt)] text-[var(--white)] shadow-[8px_8px_0_var(--black)] hover:shadow-[11px_11px_0_var(--black)]'
          : 'bg-[var(--black)] text-[var(--white)] shadow-[8px_8px_0_var(--cobalt)] hover:shadow-[11px_11px_0_var(--cobalt)]'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--white)]/25 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center border-2 border-[var(--black)] bg-[var(--yellow)] px-2.5 font-condensed text-xl leading-none text-[var(--black)] tabular-nums transition-transform duration-300 group-hover/card:scale-105">
            {item.index}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--yellow)]">
            {item.year}
          </span>
        </div>

        <span
          className={`shrink-0 border-2 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap ${
            isEnterprise
              ? 'border-[var(--yellow)] bg-[var(--black)] text-[var(--yellow)]'
              : 'border-[var(--yellow)] bg-[var(--neutral)] text-[var(--black)]'
          }`}
        >
          {item.lotLabel}
        </span>
      </div>

      {/* Discipline Eyebrow, Title & Summary (uniform minimum height on desktop so illustrations align horizontally) */}
      <div className="mt-6 flex flex-col justify-start lg:min-h-[12rem]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--yellow)]">
          {item.discipline}
        </p>
        <h2 className="mt-2 font-display text-2xl font-black uppercase leading-tight text-[var(--white)] sm:text-3xl">
          {item.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--white)]/90 sm:text-base">
          {item.summary}
        </p>
      </div>

      {/* SVG Brand Graphic Illustration (matching 520x300 aspect ratio) */}
      <motion.div
        className="mt-6"
        whileHover={prefersReduced ? undefined : { scale: 1.015 }}
        transition={STUDIO_SPRING}
      >
        <ProjectGraphicIllustration
          item={item}
          variant={isEnterprise ? 'phone-trio' : 'contact-sheet'}
          compact
        />
      </motion.div>

      {/* Symmetric 3-Step Workflow Strip */}
      {item.workflowSteps && item.workflowSteps.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-2.5">
          {item.workflowSteps.map((step, idx) => (
            <motion.div
              key={step}
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
              transition={STUDIO_SPRING}
              className="group/step flex items-center justify-between border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-2.5 text-[var(--black)]"
            >
              <div className="min-w-0">
                <span className="block font-condensed text-xs leading-none opacity-75">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block truncate font-display text-xs font-black uppercase sm:text-sm">
                  {step}
                </span>
              </div>
              <LogoAsterisk
                className="h-3.5 w-3.5 shrink-0 text-[var(--black)] transition-transform duration-300 group-hover/step:rotate-90"
                strokeWidth={12}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Scope Features 2-Column Sub-Grid */}
      {item.features && item.features.length > 0 && (
        <ol className="mt-6 grid flex-1 grid-cols-1 content-start gap-2.5 sm:grid-cols-2">
          {item.features.map((feat, idx) => (
            <motion.li
              key={feat}
              whileHover={prefersReduced ? undefined : { x: 3 }}
              transition={STUDIO_SPRING}
              className="flex items-baseline gap-2.5 border-2 border-[var(--black)] bg-[var(--neutral)] px-3.5 py-2.5 text-[var(--black)]"
            >
              <span className="font-condensed text-base leading-none text-[var(--cobalt)] tabular-nums">
                0{idx + 1}
              </span>
              <span className="text-xs font-bold leading-snug">{feat}</span>
            </motion.li>
          ))}
        </ol>
      )}

      {/* Bottom Action Bar pinned flush across both cards */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--white)]/25 pt-5">
        <PillNotchButton
          type="button"
          variant="yellow"
          onClick={() => onSelectWorkItem(item)}
          data-cursor="view"
        >
          Open overview
        </PillNotchButton>
        {onCommissionDirection && (
          <motion.button
            type="button"
            whileHover={prefersReduced ? undefined : { x: 3 }}
            transition={STUDIO_SPRING}
            onClick={() => onCommissionDirection(item)}
            className="cursor-pointer whitespace-nowrap py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--yellow)] underline decoration-2 underline-offset-4 hover:text-[var(--white)]"
          >
            Build something similar →
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}

export function WorkSection({
  onSelectWorkItem,
  onCommissionDirection,
  showAllFilters = true,
  onViewAllClick,
}: WorkSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | StudioWorkItem['category']>(
    'All',
  );
  const [viewMode, setViewMode] = useState<'exhibition' | 'index'>('exhibition');

  const visibleItems = useMemo(() => STUDIO_WORK.filter((item) => item.visible), []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return visibleItems;
    return visibleItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, visibleItems]);

  const prefersReduced = useReducedMotion();

  if (!showAllFilters) {
    return (
      <HomeWorkTeaser
        items={visibleItems}
        onSelectWorkItem={onSelectWorkItem}
        onViewAllClick={onViewAllClick}
      />
    );
  }

  return (
    <section id="work" className="relative overflow-hidden bg-[var(--neutral)] text-[var(--black)]">
      {/* Scroll-scrubbed Architectural Watermark Accent */}
      <ScrollParallax
        yRange={['-10%', '18%']}
        rotateRange={[-12, 26]}
        className="pointer-events-none absolute top-10 right-6 z-0 hidden opacity-[0.08] lg:block"
      >
        <LogoAsterisk className="h-52 w-52 text-[var(--cobalt)]" strokeWidth={10} />
      </ScrollParallax>

      {/* Work Poster Header */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-16 pb-12 sm:px-10 lg:px-14 lg:pt-24 lg:pb-16">
        <MotionReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className="inline-block -rotate-1 border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--black)] shadow-[4px_4px_0_var(--black)]"
            >
              Client Portfolio · Digital Products
            </motion.span>
            <h1
              className="mt-5 font-display font-black uppercase text-[var(--black)]"
              style={{
                fontSize: 'var(--text-poster)',
                lineHeight: 0.86,
              }}
            >
              WORK
            </h1>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border-2 border-[var(--black)] bg-[var(--white)] p-1 shadow-[4px_4px_0_var(--black)]">
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={() => setViewMode('exhibition')}
              className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                viewMode === 'exhibition'
                  ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                  : 'text-[var(--black)] hover:text-[var(--cobalt)]'
              }`}
            >
              Exhibition
            </motion.button>
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={() => setViewMode('index')}
              className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                viewMode === 'index'
                  ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                  : 'text-[var(--black)] hover:text-[var(--cobalt)]'
              }`}
            >
              Index List
            </motion.button>
          </div>
        </MotionReveal>

        {/* Filter Pills */}
        <MotionReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-10 flex flex-wrap gap-3 border-t-2 border-[var(--black)] pt-6"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={STUDIO_SPRING}
                  onClick={() => setSelectedCategory(category)}
                  className={`ud-btn-hard cursor-pointer px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap ${
                    isSelected
                      ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                      : 'bg-[var(--white)] text-[var(--black)] hover:bg-[var(--yellow)]'
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>
        </MotionReveal>
      </div>

      <SlitDivider variant="black" />

      {viewMode === 'index' ? (
        <WorkIndexDirectory items={filteredItems} onSelectWorkItem={onSelectWorkItem} />
      ) : (
        <>
          <div className="bg-[var(--white)]">
            <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
                {filteredItems.map((item, idx) => (
                  <AlignedProjectCard
                    key={item.id}
                    item={item}
                    index={idx}
                    onSelectWorkItem={onSelectWorkItem}
                    onCommissionDirection={onCommissionDirection}
                  />
                ))}
              </div>
            </div>
            <SlitDivider variant="yellow" />
          </div>

          <WorkIndexDirectory items={filteredItems} onSelectWorkItem={onSelectWorkItem} />
        </>
      )}
    </section>
  );
}
