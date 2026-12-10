import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_STORY, StudioRoute } from '../data/studioData';
import { BrandMarkCompact, LogoAsterisk, NotchArrow, PillNotchButton, SlitDivider } from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_EASE, STUDIO_SPRING } from './HomeMotionPrimitives';

interface StudioSectionProps {
  onNavigate?: (route: StudioRoute) => void;
  showFullDetails?: boolean;
}

export function StudioSection({ onNavigate, showFullDetails = false }: StudioSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="studio" className="relative overflow-hidden bg-[var(--white)] text-[var(--black)]">
      {/* Scroll-scrubbed Architectural Watermark Accent */}
      <ScrollParallax
        yRange={['-14%', '16%']}
        rotateRange={[-12, 22]}
        className="pointer-events-none absolute top-14 right-8 z-0 hidden opacity-[0.06] lg:block"
      >
        <LogoAsterisk className="h-52 w-52 text-[var(--cobalt)]" strokeWidth={10} />
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <MotionReveal className="lg:col-span-5">
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={STUDIO_SPRING}
              className="group rounded-none border-2 border-[var(--black)] bg-[var(--cobalt)] p-8 text-[var(--yellow)] shadow-[8px_8px_0_var(--black)] transition-shadow hover:shadow-[11px_11px_0_var(--yellow)]"
            >
              <div className="flex items-center justify-between border-b-2 border-[var(--yellow)]/35 pb-4 text-[11px] font-bold uppercase tracking-[0.2em]">
                <span>Studio Identity</span>
                <LogoAsterisk
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
                  strokeWidth={11}
                />
              </div>

              <motion.div
                className="my-10 flex justify-center"
                whileHover={prefersReduced ? undefined : { scale: 1.04 }}
                transition={STUDIO_SPRING}
              >
                <BrandMarkCompact
                  monolithColor="var(--yellow)"
                  slitColor="var(--cobalt)"
                  asteriskColor="var(--yellow)"
                  className="w-full max-w-[230px]"
                />
              </motion.div>

              <div className="border-t-2 border-[var(--yellow)]/35 pt-4 font-script text-2xl font-bold text-[var(--white)]">
                “{STUDIO_STORY.tagline}”
              </div>
            </motion.div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
              Studio Philosophy
            </p>
            <h2
              className="mt-4 font-display font-black uppercase text-[var(--black)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.94,
              }}
            >
              Clarity before complexity. Craft built to last.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--black)]/85 sm:text-lg">
              {STUDIO_STORY.story}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t-2 border-[var(--black)] pt-8 sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                  Vision
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                  {STUDIO_STORY.vision}
                </p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                  Mission
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                  {STUDIO_STORY.mission}
                </p>
              </div>
            </div>

            {!showFullDetails && onNavigate && (
              <div className="mt-9">
                <PillNotchButton
                  type="button"
                  variant="cobalt"
                  onClick={() => onNavigate('/about')}
                  data-cursor="action"
                >
                  Explore studio overview
                </PillNotchButton>
              </div>
            )}
          </MotionReveal>
        </div>

        {/* 4-Pillar Approach Strip */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t-2 border-[var(--cobalt)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_STORY.approach.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.42, delay: idx * 0.07, ease: STUDIO_EASE }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group"
            >
              <div className="flex items-center justify-between">
                <span className="font-condensed text-3xl text-[var(--cobalt)]">{pillar.index}</span>
                <NotchArrow className="h-4 w-4 text-[var(--cobalt)] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold uppercase text-[var(--black)]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/80">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <SlitDivider variant="yellow" />
    </section>
  );
}
