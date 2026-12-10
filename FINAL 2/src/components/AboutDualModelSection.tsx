import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ABOUT_COMPANY, ABOUT_OPERATING_TRACKS, StudioRoute } from '../data/studioData';
import { LogoAsterisk, PillNotchButton, SlitDivider } from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_EASE, STUDIO_SPRING } from './HomeMotionPrimitives';

interface AboutDualModelSectionProps {
  onNavigate?: (route: StudioRoute) => void;
}

function StoreEcosystemGraphic({ activeTrackId }: { activeTrackId: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="border-2 border-[var(--black)] bg-[var(--white)] p-5 text-[var(--black)] shadow-[6px_6px_0_var(--yellow)]">
      <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--black)]/15 pb-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span className="text-[var(--cobalt)]">Multi-Store &amp; Web Distribution</span>
        <span>Play Store · App Store · WWW</span>
      </div>

      <svg
        viewBox="0 0 420 156"
        fill="none"
        role="img"
        aria-label="Illustration of self-developed software publishing across Google Play Store, Apple App Store, and Web platforms"
        className="h-auto w-full"
      >
        {/* Core Studio Product Engine */}
        <motion.g
          whileHover={prefersReduced ? undefined : { y: -3 }}
          transition={STUDIO_SPRING}
        >
          <rect
            x="10"
            y="24"
            width="132"
            height="108"
            fill="var(--black)"
            stroke="var(--black)"
            strokeWidth="2.5"
          />
          <rect x="20" y="34" width="46" height="8" fill="var(--yellow)" />
          <text
            x="20"
            y="68"
            fill="var(--white)"
            fontFamily="Unbounded, sans-serif"
            fontWeight="900"
            fontSize="13"
          >
            IN-HOUSE
          </text>
          <text
            x="20"
            y="86"
            fill="var(--yellow)"
            fontFamily="Unbounded, sans-serif"
            fontWeight="900"
            fontSize="13"
          >
            PRODUCT
          </text>
          <rect x="20" y="98" width="112" height="22" fill="var(--cobalt)" />
          <text
            x="28"
            y="113"
            fill="var(--white)"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="10"
          >
            UI/UX · CODE · QA
          </text>
        </motion.g>

        {/* Animated Connector Lines */}
        <motion.path
          d="M144 48 H194"
          stroke="var(--cobalt)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, ease: STUDIO_EASE }}
        />
        <motion.path
          d="M144 78 H194"
          stroke="var(--cobalt)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: STUDIO_EASE }}
        />
        <motion.path
          d="M144 108 H194"
          stroke="var(--cobalt)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.16, ease: STUDIO_EASE }}
        />

        {/* Target Distribution Platforms */}
        <motion.g
          whileHover={prefersReduced ? undefined : { x: 4 }}
          transition={STUDIO_SPRING}
        >
          <rect
            x="198"
            y="14"
            width="212"
            height="36"
            fill={activeTrackId === 'store-publishing' ? 'var(--yellow)' : 'var(--neutral)'}
            stroke="var(--black)"
            strokeWidth="2.5"
          />
          <circle cx="218" cy="32" r="8" fill="var(--cobalt)" />
          <path d="M215 28 L223 32 L215 36 Z" fill="var(--yellow)" />
          <text
            x="236"
            y="36"
            fill="var(--black)"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            GOOGLE PLAY STORE
          </text>
        </motion.g>

        <motion.g
          whileHover={prefersReduced ? undefined : { x: 4 }}
          transition={STUDIO_SPRING}
        >
          <rect
            x="198"
            y="60"
            width="212"
            height="36"
            fill={activeTrackId === 'in-house-products' ? 'var(--yellow)' : 'var(--neutral)'}
            stroke="var(--black)"
            strokeWidth="2.5"
          />
          <rect x="211" y="69" width="14" height="18" rx="3" fill="var(--black)" />
          <circle cx="218" cy="83" r="1.5" fill="var(--yellow)" />
          <text
            x="236"
            y="82"
            fill="var(--black)"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            APPLE APP STORE
          </text>
        </motion.g>

        <motion.g
          whileHover={prefersReduced ? undefined : { x: 4 }}
          transition={STUDIO_SPRING}
        >
          <rect
            x="198"
            y="106"
            width="212"
            height="36"
            fill={activeTrackId === 'client-it-services' ? 'var(--yellow)' : 'var(--neutral)'}
            stroke="var(--black)"
            strokeWidth="2.5"
          />
          <circle cx="218" cy="124" r="8" fill="var(--cobalt)" stroke="var(--black)" strokeWidth="1.5" />
          <path d="M210 124 H226 M218 116 V132" stroke="var(--white)" strokeWidth="1.5" />
          <text
            x="236"
            y="128"
            fill="var(--black)"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            WEB APPS &amp; CLIENT WWW
          </text>
        </motion.g>
      </svg>
    </div>
  );
}

export function AboutDualModelSection({ onNavigate }: AboutDualModelSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = ABOUT_OPERATING_TRACKS[selectedIdx] ?? ABOUT_OPERATING_TRACKS[0];
  const progressRatio = ((selectedIdx + 1) / ABOUT_OPERATING_TRACKS.length) * 100;
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="business-model"
      data-cursor-contrast="cobalt"
      className="relative overflow-hidden bg-[var(--cobalt)] text-[var(--white)]"
    >
      {/* Scroll-scrubbed Yellow Asterisk Accent */}
      <ScrollParallax
        yRange={['-14%', '16%']}
        rotateRange={[-15, 25]}
        className="pointer-events-none absolute top-10 right-8 z-0 hidden opacity-[0.09] lg:block"
      >
        <LogoAsterisk className="h-56 w-56 text-[var(--yellow)]" strokeWidth={10} />
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <MotionReveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)]">
              <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
              <span>Dual Operating Model</span>
            </div>
            <h2
              className="mt-4 font-display font-black uppercase text-[var(--white)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.94,
              }}
            >
              Product-Built. <span className="text-[var(--yellow)]">Store-Published.</span> Client-Ready.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--white)]/90 sm:text-base">
            {ABOUT_COMPANY.productFirstNote}
          </p>
        </MotionReveal>

        {/* Continuous Yellow Slit Progress Ruler & Track Tabs */}
        <MotionReveal delay={0.08} className="mt-14">
          <div className="h-[2px] w-full bg-[var(--white)]/25">
            <motion.div
              animate={{ width: `${progressRatio}%` }}
              transition={{ duration: 0.35, ease: STUDIO_EASE }}
              className="h-[2px] bg-[var(--yellow)]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {ABOUT_OPERATING_TRACKS.map((track, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <motion.button
                  key={track.id}
                  type="button"
                  aria-pressed={isActive}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={STUDIO_SPRING}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)] ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-95'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
                    <span>{track.index}</span>
                  </div>
                  <div className="mt-2 font-condensed text-3xl uppercase text-[var(--white)] sm:text-4xl">
                    {track.label}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </MotionReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="mt-12 grid grid-cols-1 items-start gap-8 border-t-2 border-[var(--white)]/30 pt-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--white)] sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--white)]/90">
                {current.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {current.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--black)] shadow-[3px_3px_0_var(--black)]"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t-2 border-[var(--white)]/20 pt-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
                  Core Scope
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--white)]">
                  {current.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <StoreEcosystemGraphic activeTrackId={current.id} />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4 Advantages of a Product-Based Company Doing Client Work */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t-2 border-[var(--yellow)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_COMPANY.advantages.map((adv, idx) => (
            <motion.div
              key={adv.index}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.42, delay: idx * 0.07, ease: STUDIO_EASE }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="border-2 border-[var(--black)] bg-[var(--white)] p-6 text-[var(--black)] shadow-[5px_5px_0_var(--yellow)] transition-shadow hover:shadow-[7px_7px_0_var(--black)]"
            >
              <span className="font-condensed text-3xl leading-none text-[var(--cobalt)]">
                {adv.index}
              </span>
              <h3 className="mt-3 font-display text-lg font-black uppercase text-[var(--black)]">
                {adv.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--black)]/80">{adv.detail}</p>
            </motion.div>
          ))}
        </div>

        {onNavigate && (
          <MotionReveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-4">
            <PillNotchButton
              type="button"
              variant="yellow"
              onClick={() => onNavigate('/services')}
              data-cursor="action"
            >
              Explore IT &amp; Product Services
            </PillNotchButton>
            <PillNotchButton
              type="button"
              variant="outline-white"
              onClick={() => onNavigate('/work')}
              data-cursor="explore"
            >
              View Client Work
            </PillNotchButton>
          </MotionReveal>
        )}
      </div>

      <SlitDivider variant="yellow" />
    </section>
  );
}
