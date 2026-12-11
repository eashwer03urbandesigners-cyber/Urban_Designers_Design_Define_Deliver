import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ReactNode, useRef } from 'react';

export const STUDIO_EASE = [0.7, 0, 0.2, 1] as const;

export const STUDIO_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 28,
  mass: 0.85,
};

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered editorial reveal using motion/react while honoring reduced motion preferences.
 */
export function MotionReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.45, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Sticky top scroll-down progress indicator powered by motion/react useScroll + useSpring.
 */
export function ScrollProgressRuler() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 -bottom-[2px] left-0 h-[3px] origin-left bg-[var(--cobalt)]"
    />
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  yRange?: [string, string];
  rotateRange?: [number, number];
  className?: string;
}

/**
 * Scroll-scrubbed container driving smooth Y and rotation offsets as the user scrolls down.
 */
export function ScrollParallax({
  children,
  yRange = ['-8%', '10%'],
  rotateRange = [0, 0],
  className = '',
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y, rotate }}>{children}</motion.div>
    </div>
  );
}

/**
 * Pure architectural vector SVG graphics for each of the 4 Home showcase disciplines.
 * Animates on mount/switch and responds subtly on hover.
 */
export function InteractiveDisciplineGraphic({ serviceId }: { serviceId: string }) {
  const prefersReduced = useReducedMotion();

  if (serviceId === 'web-development') {
    return (
      <div className="group/gfx relative overflow-hidden border-2 border-[var(--black)] bg-[var(--neutral)] p-3.5">
        <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]">
          <span>Fluid Web Architecture</span>
          <span>12-Col · React</span>
        </div>
        <motion.svg
          viewBox="0 0 360 118"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full"
        >
          {/* Desktop Viewport Outer Frame */}
          <rect
            x="4"
            y="6"
            width="244"
            height="106"
            fill="var(--white)"
            stroke="var(--black)"
            strokeWidth="2.5"
          />
          <rect x="4" y="6" width="244" height="18" fill="var(--black)" />
          <circle cx="15" cy="15" r="3" fill="var(--yellow)" />
          <circle cx="25" cy="15" r="3" fill="var(--white)" />
          <circle cx="35" cy="15" r="3" fill="var(--cobalt)" />

          {/* Animated Fluid Grid Blocks */}
          <motion.rect
            x="16"
            y="34"
            width="136"
            height="28"
            fill="var(--cobalt)"
            stroke="var(--black)"
            strokeWidth="2"
            initial={prefersReduced ? false : { scaleX: 0.85, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: STUDIO_EASE }}
          />
          <motion.rect
            x="160"
            y="34"
            width="76"
            height="66"
            fill="var(--yellow)"
            stroke="var(--black)"
            strokeWidth="2"
            initial={prefersReduced ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.38, delay: 0.06, ease: STUDIO_EASE }}
          />
          <rect x="16" y="70" width="64" height="30" fill="var(--neutral)" stroke="var(--black)" strokeWidth="2" />
          <rect x="88" y="70" width="64" height="30" fill="var(--neutral)" stroke="var(--black)" strokeWidth="2" />

          {/* Overlapping Mobile Companion Frame */}
          <motion.g
            initial={prefersReduced ? false : { x: 14, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            transition={STUDIO_SPRING}
          >
            <rect
              x="266"
              y="14"
              width="88"
              height="98"
              rx="10"
              fill="var(--cobalt)"
              stroke="var(--black)"
              strokeWidth="2.5"
            />
            <rect x="296" y="21" width="28" height="4" rx="2" fill="var(--yellow)" />
            <rect x="276" y="34" width="68" height="28" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2" />
            <rect x="276" y="70" width="68" height="14" fill="var(--white)" stroke="var(--black)" strokeWidth="2" />
            <rect x="276" y="90" width="44" height="12" fill="var(--white)" stroke="var(--black)" strokeWidth="2" />
          </motion.g>
        </motion.svg>
      </div>
    );
  }

  if (serviceId === 'mobile-app-development') {
    return (
      <div className="group/gfx relative overflow-hidden border-2 border-[var(--black)] bg-[var(--neutral)] p-3.5">
        <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]">
          <span>iOS &amp; Android Motion</span>
          <span>60fps · Native</span>
        </div>
        <motion.svg
          viewBox="0 0 360 118"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full"
        >
          {/* Left Phone Frame */}
          <motion.g
            initial={prefersReduced ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={STUDIO_SPRING}
          >
            <rect x="24" y="10" width="90" height="102" rx="12" fill="var(--white)" stroke="var(--black)" strokeWidth="2.5" />
            <rect x="55" y="17" width="28" height="4" rx="2" fill="var(--black)" />
            <rect x="34" y="29" width="70" height="32" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2" />
            <rect x="34" y="68" width="70" height="14" rx="7" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2" />
            <rect x="34" y="88" width="46" height="14" rx="7" fill="var(--neutral)" stroke="var(--black)" strokeWidth="2" />
          </motion.g>

          {/* Animated Flow Connector */}
          <motion.path
            d="M122 60 H156"
            stroke="var(--cobalt)"
            strokeWidth="3"
            strokeDasharray="5 5"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
          />
          <motion.path
            d="M214 60 H248"
            stroke="var(--cobalt)"
            strokeWidth="3"
            strokeDasharray="5 5"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: STUDIO_EASE }}
          />

          {/* Center Gesture Core */}
          <motion.g
            initial={prefersReduced ? false : { scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={prefersReduced ? undefined : { scale: 1.06 }}
            transition={STUDIO_SPRING}
          >
            <circle cx="185" cy="60" r="34" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2.5" />
            <circle cx="185" cy="60" r="18" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2" />
            <circle cx="185" cy="60" r="6" fill="var(--white)" />
          </motion.g>

          {/* Right Phone Frame */}
          <motion.g
            initial={prefersReduced ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ ...STUDIO_SPRING, delay: 0.08 }}
          >
            <rect x="254" y="10" width="90" height="102" rx="12" fill="var(--black)" stroke="var(--black)" strokeWidth="2.5" />
            <rect x="285" y="17" width="28" height="4" rx="2" fill="var(--yellow)" />
            <rect x="264" y="29" width="70" height="22" rx="6" fill="var(--yellow)" />
            <rect x="264" y="58" width="70" height="20" rx="6" fill="var(--cobalt)" />
            <rect x="264" y="84" width="70" height="16" rx="8" fill="var(--white)" />
          </motion.g>
        </motion.svg>
      </div>
    );
  }

  if (serviceId === 'ui-ux-design') {
    return (
      <div className="group/gfx relative overflow-hidden border-2 border-[var(--black)] bg-[var(--neutral)] p-3.5">
        <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]">
          <span>Token &amp; Hierarchy Grid</span>
          <span>WCAG AA · Figma</span>
        </div>
        <motion.svg
          viewBox="0 0 360 118"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full"
        >
          {/* Modular Spec Cards */}
          <motion.rect
            x="10"
            y="10"
            width="104"
            height="98"
            fill="var(--white)"
            stroke="var(--black)"
            strokeWidth="2.5"
            initial={prefersReduced ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
          />
          <rect x="20" y="20" width="44" height="10" fill="var(--cobalt)" />
          <rect x="20" y="38" width="84" height="28" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2" />
          <rect x="20" y="74" width="84" height="8" fill="var(--black)" />
          <rect x="20" y="88" width="58" height="8" fill="var(--black)" opacity="0.35" />

          {/* Spacing Caliper Lines */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <rect x="128" y="10" width="104" height="44" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2.5" />
            <rect x="138" y="21" width="54" height="8" fill="var(--yellow)" />
            <rect x="138" y="34" width="82" height="8" fill="var(--white)" />

            <rect x="128" y="64" width="104" height="44" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2.5" />
            <circle cx="152" cy="86" r="11" fill="var(--black)" />
            <rect x="172" y="78" width="48" height="7" fill="var(--black)" />
            <rect x="172" y="90" width="32" height="6" fill="var(--cobalt)" />
          </motion.g>

          {/* Interactive Corner Focus Marks */}
          <motion.g
            whileHover={prefersReduced ? undefined : { scale: 1.04 }}
            transition={STUDIO_SPRING}
          >
            <rect x="246" y="10" width="104" height="98" fill="var(--black)" stroke="var(--black)" strokeWidth="2.5" />
            <path d="M262 34V22H274" stroke="var(--yellow)" strokeWidth="3" />
            <path d="M334 34V22H322" stroke="var(--yellow)" strokeWidth="3" />
            <path d="M262 84V96H274" stroke="var(--yellow)" strokeWidth="3" />
            <path d="M334 84V96H322" stroke="var(--yellow)" strokeWidth="3" />
            <circle cx="298" cy="59" r="20" fill="var(--cobalt)" stroke="var(--yellow)" strokeWidth="2.5" />
            <circle cx="298" cy="59" r="7" fill="var(--yellow)" />
          </motion.g>
        </motion.svg>
      </div>
    );
  }

  // 04 Page Handling: Dual Sector Visual (Webpage Handling + Social Media Handling)
  return (
    <div className="group/gfx relative overflow-hidden border-2 border-[var(--black)] bg-[var(--neutral)] p-3.5">
      <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]">
        <span>Dual-Sector Operations</span>
        <span>Web + Social</span>
      </div>
      <motion.svg
        viewBox="0 0 360 118"
        fill="none"
        aria-hidden="true"
        className="h-auto w-full"
      >
        {/* Sector 01: Webpage Handling */}
        <motion.g
          initial={prefersReduced ? false : { x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={prefersReduced ? undefined : { y: -3 }}
          transition={STUDIO_SPRING}
        >
          <rect x="10" y="10" width="152" height="98" fill="var(--white)" stroke="var(--black)" strokeWidth="2.5" />
          <rect x="10" y="10" width="152" height="20" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2.5" />
          <rect x="20" y="17" width="48" height="6" fill="var(--yellow)" />
          <rect x="22" y="40" width="128" height="26" fill="var(--yellow)" stroke="var(--black)" strokeWidth="2" />
          <rect x="22" y="74" width="60" height="24" fill="var(--neutral)" stroke="var(--black)" strokeWidth="2" />
          <rect x="90" y="74" width="60" height="24" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2" />
        </motion.g>

        {/* Sync Link */}
        <motion.path
          d="M166 59 H194"
          stroke="var(--black)"
          strokeWidth="3"
          strokeDasharray="4 4"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, ease: STUDIO_EASE }}
        />

        {/* Sector 02: Social Media Handling */}
        <motion.g
          initial={prefersReduced ? false : { x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={prefersReduced ? undefined : { y: -3 }}
          transition={STUDIO_SPRING}
        >
          <rect x="198" y="10" width="152" height="98" fill="var(--black)" stroke="var(--black)" strokeWidth="2.5" />
          <rect x="210" y="22" width="60" height="74" fill="var(--yellow)" stroke="var(--white)" strokeWidth="2" />
          <rect x="280" y="22" width="58" height="34" fill="var(--cobalt)" stroke="var(--white)" strokeWidth="2" />
          <rect x="280" y="64" width="58" height="32" fill="var(--white)" />
          <circle cx="240" cy="54" r="14" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="2" />
        </motion.g>
      </motion.svg>
    </div>
  );
}
