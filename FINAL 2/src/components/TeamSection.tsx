import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { StudioRoute, TEAM_PRACTICES } from '../data/studioData';
import {
  LogoAsterisk,
  MinusGlyph,
  PillNotchButton,
  PlusGlyph,
  SlitDivider,
  SocialIconButton,
} from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_EASE, STUDIO_SPRING } from './HomeMotionPrimitives';

interface TeamSectionProps {
  onNavigate?: (route: StudioRoute) => void;
  compact?: boolean;
}

export function TeamSection({ onNavigate, compact = false }: TeamSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(TEAM_PRACTICES[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <section id="team" className="relative overflow-hidden bg-[var(--neutral)] text-[var(--black)]">
      {/* Scroll-scrubbed Architectural Watermark Accent */}
      <ScrollParallax
        yRange={['-14%', '16%']}
        rotateRange={[-12, 24]}
        className="pointer-events-none absolute top-10 right-8 z-0 hidden opacity-[0.07] lg:block"
      >
        <LogoAsterisk className="h-48 w-48 text-[var(--cobalt)]" strokeWidth={10} />
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <MotionReveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
              Studio Practices
            </p>
            <h2
              className="mt-4 font-display font-black uppercase text-[var(--black)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.94,
              }}
            >
              {compact
                ? 'Designers and engineers working as one unit.'
                : 'Four specialized practices behind every release.'}
            </h2>
          </div>

          {compact && onNavigate && (
            <PillNotchButton
              type="button"
              variant="cobalt"
              onClick={() => onNavigate('/team')}
              data-cursor="action"
            >
              Explore practices
            </PillNotchButton>
          )}
        </MotionReveal>

        <div className="mt-14 divide-y-2 divide-[var(--black)]/20 border-y-2 border-[var(--black)]">
          {TEAM_PRACTICES.map((pod, idx) => {
            const isExpanded = expandedId === pod.id;
            return (
              <motion.div
                key={pod.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.42, delay: idx * 0.07, ease: STUDIO_EASE }}
                className="py-6 sm:py-8"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : pod.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cobalt)]"
                >
                  <div className="grid w-full grid-cols-1 items-baseline gap-2 md:grid-cols-12 md:gap-8">
                    <span className="font-condensed text-2xl text-[var(--cobalt)] tabular-nums md:col-span-1">
                      {pod.index}
                    </span>
                    <span className="font-display text-xl font-extrabold uppercase text-[var(--black)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--cobalt)] sm:text-2xl md:col-span-6">
                      {pod.name}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)]/65 md:col-span-5">
                      {pod.role}
                    </span>
                  </div>

                  <motion.span
                    whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                    transition={STUDIO_SPRING}
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      isExpanded
                        ? 'border-[var(--black)] bg-[var(--cobalt)] text-[var(--yellow)]'
                        : 'border-[var(--black)] bg-transparent text-[var(--black)] group-hover:bg-[var(--yellow)]'
                    }`}
                    aria-hidden="true"
                  >
                    {isExpanded ? <MinusGlyph className="h-4 w-4" /> : <PlusGlyph className="h-4 w-4" />}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: STUDIO_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                        <div className="hidden md:col-span-1 md:block" />
                        <div className="md:col-span-6">
                          <p className="text-base leading-relaxed text-[var(--black)]/85">{pod.focus}</p>
                        </div>
                        <div className="space-y-4 text-sm md:col-span-5">
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                              Core Capabilities
                            </div>
                            <p className="mt-1.5 text-[var(--black)]/85">
                              {pod.capabilities.join(' · ')}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 pt-1">
                            {pod.handles.map((handle) => (
                              <SocialIconButton
                                key={handle.label}
                                platform={
                                  handle.label.toLowerCase() === 'instagram'
                                    ? 'instagram'
                                    : 'whatsapp'
                                }
                                href={handle.href}
                                surface="light"
                                shadowTone="black"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
      <SlitDivider variant="black" />
    </section>
  );
}
