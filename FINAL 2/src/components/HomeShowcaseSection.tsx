import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  PROCESS_STAGES,
  STUDIO_SERVICES,
  STUDIO_STORY,
  StudioRoute,
} from '../data/studioData';
import { BrandMarkCompact, LogoAsterisk, NotchArrow, PillNotchButton, SlitDivider } from './BrandLogo';
import {
  InteractiveDisciplineGraphic,
  MotionReveal,
  ScrollParallax,
  STUDIO_EASE,
  STUDIO_SPRING,
} from './HomeMotionPrimitives';

interface HomeShowcaseSectionProps {
  onNavigate: (route: StudioRoute) => void;
  onSelectService: (serviceOption: string) => void;
}

const STUDIO_PRINCIPLES = [
  {
    index: '01',
    label: 'Direct Collaboration',
    detail: 'Work directly with the designers and engineers building your product—no account-manager relays.',
  },
  {
    index: '02',
    label: 'Custom Systems Only',
    detail: 'Zero recycled templates. Typography, spacing, motion, and code architecture fit your brand.',
  },
  {
    index: '03',
    label: 'Complete Handover',
    detail: 'Full ownership of clean TypeScript repositories, Figma tokens, and deployment pipelines.',
  },
];

export function HomeShowcaseSection({
  onNavigate,
  onSelectService,
}: HomeShowcaseSectionProps) {
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const activeDiscipline = STUDIO_SERVICES[activeDisciplineIdx] ?? STUDIO_SERVICES[0];
  const activeStage = PROCESS_STAGES[activeStageIdx] ?? PROCESS_STAGES[0];
  const stageProgressRatio = ((activeStageIdx + 1) / PROCESS_STAGES.length) * 100;

  return (
    <>
      {/* Band 1: Core Disciplines Showcase (Black surface after Neutral marquee) */}
      <section
        aria-label="Core studio disciplines"
        className="relative overflow-hidden bg-[var(--black)] text-[var(--white)]"
      >
        {/* Scroll-scrubbed background geometric accent */}
        <ScrollParallax
          yRange={['-12%', '14%']}
          rotateRange={[-18, 22]}
          className="pointer-events-none absolute -top-10 -right-10 hidden text-[var(--yellow)]/[0.06] lg:block"
        >
          <LogoAsterisk className="h-72 w-72" strokeWidth={5} />
        </ScrollParallax>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 border-b-2 border-[var(--white)]/20 pb-10 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)]">
                  <LogoAsterisk className="animate-spin-slow h-3.5 w-3.5" strokeWidth={12} />
                  <span>What We Build</span>
                </div>
                <h2
                  className="mt-4 font-display font-black uppercase text-[var(--white)]"
                  style={{
                    fontSize: 'var(--text-h2)',
                    lineHeight: 0.94,
                  }}
                >
                  Digital products engineered for speed and clarity.
                </h2>
              </div>

              <div className="shrink-0">
                <PillNotchButton
                  type="button"
                  variant="yellow"
                  onClick={() => onNavigate('/services')}
                  data-cursor="explore"
                >
                  Explore all services
                </PillNotchButton>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Interactive 4-Discipline Selector Cards with Tactile Hover Lift */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {STUDIO_SERVICES.map((service, idx) => {
                const isActive = idx === activeDisciplineIdx;
                return (
                  <motion.button
                    key={service.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveDisciplineIdx(idx)}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : {
                            x: -3,
                            y: -3,
                            boxShadow: isActive
                              ? '8px 8px 0 var(--yellow)'
                              : '6px 6px 0 var(--yellow)',
                          }
                    }
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    transition={{ ...STUDIO_SPRING, delay: prefersReduced ? 0 : idx * 0.05 }}
                    className={`group flex cursor-pointer flex-col justify-between border-2 p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yellow)] ${
                      isActive
                        ? 'border-[var(--yellow)] bg-[var(--cobalt)] text-[var(--white)] shadow-[6px_6px_0_var(--yellow)]'
                        : 'border-[var(--white)]/25 bg-[var(--black)] text-[var(--white)] hover:border-[var(--yellow)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-condensed text-3xl tabular-nums transition-transform duration-300 group-hover:scale-105 ${
                            isActive ? 'text-[var(--yellow)]' : 'text-[var(--yellow)]/85'
                          }`}
                        >
                          {service.index}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'border-[var(--yellow)] bg-[var(--yellow)] text-[var(--black)]'
                              : 'border-[var(--white)]/25 text-[var(--white)]/70 group-hover:translate-x-1 group-hover:border-[var(--yellow)] group-hover:text-[var(--yellow)]'
                          }`}
                        >
                          <NotchArrow className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-extrabold uppercase text-[var(--white)] sm:text-xl">
                        {service.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isActive ? 'text-[var(--white)]/95' : 'text-[var(--white)]/75'
                        }`}
                      >
                        {service.headline}
                      </p>
                    </div>

                    {service.sectors && service.sectors.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--white)]/20 pt-4">
                        {service.sectors.map((sector) => (
                          <span
                            key={sector.id}
                            className={`border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-transform duration-200 group-hover:-translate-y-0.5 ${
                              isActive
                                ? 'border-[var(--black)] bg-[var(--yellow)] text-[var(--black)]'
                                : 'border-[var(--yellow)]/50 bg-[var(--black)] text-[var(--yellow)]'
                            }`}
                          >
                            {sector.title}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--white)]/20 pt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--yellow)]">
                        {service.stack.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="border border-[var(--white)]/25 px-2.5 py-1 whitespace-nowrap text-[var(--white)]/90 transition-colors group-hover:border-[var(--yellow)]/50"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Active Discipline Breakdown Panel + Live Vector Graphic */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: STUDIO_EASE }}
                  className="border-2 border-[var(--black)] bg-[var(--white)] p-7 text-[var(--black)] shadow-[6px_6px_0_var(--yellow)] sm:p-8"
                >
                  <div className="flex items-center justify-between border-b-2 border-[var(--black)] pb-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      {activeDiscipline.index} · {activeDiscipline.shortLabel}
                    </span>
                    <LogoAsterisk className="animate-spin-slow h-4 w-4 text-[var(--cobalt)]" strokeWidth={11} />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-black uppercase leading-tight text-[var(--black)]">
                    {activeDiscipline.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                    {activeDiscipline.summary}
                  </p>

                  {/* Custom Interactive Vector Graphic per Discipline */}
                  <div className="mt-5">
                    <InteractiveDisciplineGraphic serviceId={activeDiscipline.id} />
                  </div>

                  {activeDiscipline.sectors && activeDiscipline.sectors.length > 0 && (
                    <div className="mt-5 space-y-3 border-t-2 border-[var(--black)]/15 pt-5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                        Two Dedicated Sectors
                      </div>
                      {activeDiscipline.sectors.map((sector, sIdx) => (
                        <motion.div
                          key={sector.id}
                          whileHover={
                            prefersReduced
                              ? undefined
                              : { x: -2, y: -2, boxShadow: '4px 4px 0 var(--cobalt)' }
                          }
                          transition={STUDIO_SPRING}
                          className="border-2 border-[var(--black)] bg-[var(--neutral)] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-extrabold uppercase text-[var(--black)]">
                              0{sIdx + 1} · {sector.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectService(sector.formOption)}
                              className="cursor-pointer whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--cobalt)] underline decoration-2 underline-offset-4 hover:text-[var(--black)]"
                            >
                              Scope →
                            </button>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--black)]/80">
                            {sector.detail}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 border-t-2 border-[var(--black)]/15 pt-5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Core Deliverables
                    </div>
                    <ul className="mt-3 space-y-2">
                      {activeDiscipline.deliverables.map((item, dIdx) => (
                        <motion.li
                          key={item}
                          initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: prefersReduced ? 0 : dIdx * 0.05,
                            ease: STUDIO_EASE,
                          }}
                          className="group/del flex items-start gap-2.5 text-sm font-medium text-[var(--black)]/90"
                        >
                          <LogoAsterisk
                            className="mt-1 h-3 w-3 shrink-0 text-[var(--cobalt)] transition-transform duration-300 group-hover/del:rotate-90"
                            strokeWidth={12}
                          />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <PillNotchButton
                      type="button"
                      variant="cobalt"
                      onClick={() => onSelectService(activeDiscipline.formOption)}
                      data-cursor="action"
                    >
                      Scope {activeDiscipline.shortLabel}
                    </PillNotchButton>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="cursor-pointer whitespace-nowrap text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)] underline decoration-[var(--cobalt)] decoration-2 underline-offset-4 transition-transform hover:translate-x-0.5 hover:text-[var(--cobalt)]"
                    >
                      Full details →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <SlitDivider variant="yellow" />
      </section>

      {/* Band 2: Studio Craft & Design · Define · Deliver Cadence (Warm Neutral surface) */}
      <section
        aria-label="Studio perspective and execution cadence"
        className="bg-[var(--neutral)] text-[var(--black)]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          {/* Top Balanced 12-Column Header: Headline Left, Story + CTAs Right */}
          <MotionReveal>
            <div className="grid grid-cols-1 gap-8 border-b-2 border-[var(--black)] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
                  Why URBAN DESIGNERS
                </p>
                <h2
                  className="mt-3 font-display font-black uppercase text-[var(--black)]"
                  style={{
                    fontSize: 'var(--text-h2)',
                    lineHeight: 0.94,
                  }}
                >
                  Thoughtful art direction meets disciplined code.
                </h2>
              </div>

              <div className="flex flex-col justify-end gap-5 lg:col-span-5">
                <p className="text-base leading-relaxed text-[var(--black)]/85 sm:text-lg">
                  {STUDIO_STORY.story}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <PillNotchButton
                    type="button"
                    variant="cobalt"
                    onClick={() => onNavigate('/about')}
                    data-cursor="explore"
                  >
                    About the studio
                  </PillNotchButton>
                  <PillNotchButton
                    type="button"
                    variant="outline-black"
                    onClick={() => onNavigate('/work')}
                    data-cursor="explore"
                  >
                    View client work
                  </PillNotchButton>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Flush-Aligned Two-Column Grid: Execution Rhythm (Left) & 4-Pillar Grid (Right) */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Interactive Execution Rhythm Card */}
            <MotionReveal delay={0.05} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border-2 border-[var(--black)] bg-[var(--white)] p-6 shadow-[6px_6px_0_var(--black)] sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b-2 border-[var(--black)] pb-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                        Execution Rhythm
                      </div>
                      <div className="mt-1 font-display text-lg font-black uppercase text-[var(--black)]">
                        {STUDIO_STORY.tagline}
                      </div>
                    </div>
                    <motion.div
                      whileHover={prefersReduced ? undefined : { rotate: -5, scale: 1.08 }}
                      transition={STUDIO_SPRING}
                      className="border-2 border-[var(--black)] bg-[var(--cobalt)] px-3 py-2 shadow-[3px_3px_0_var(--black)]"
                    >
                      <BrandMarkCompact
                        monolithColor="var(--yellow)"
                        slitColor="var(--cobalt)"
                        asteriskColor="var(--yellow)"
                        className="w-12"
                      />
                    </motion.div>
                  </div>

                  {/* Animated Progress Ruler */}
                  <div className="mt-5 h-1.5 w-full overflow-hidden border border-[var(--black)] bg-[var(--neutral)]">
                    <motion.div
                      animate={{ width: `${stageProgressRatio}%` }}
                      transition={{ duration: 0.35, ease: STUDIO_EASE }}
                      className="h-full bg-[var(--cobalt)]"
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {PROCESS_STAGES.map((stage, idx) => {
                      const isSelected = idx === activeStageIdx;
                      return (
                        <motion.button
                          key={stage.phase}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setActiveStageIdx(idx)}
                          whileHover={prefersReduced ? undefined : { y: -2 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                          transition={STUDIO_SPRING}
                          className={`cursor-pointer border-2 border-[var(--black)] px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-[var(--cobalt)] text-[var(--yellow)] shadow-[3px_3px_0_var(--black)]'
                              : 'bg-[var(--neutral)] text-[var(--black)] hover:bg-[var(--yellow)]'
                          }`}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-85">
                            {stage.index}
                          </div>
                          <div className="mt-0.5 font-display text-sm font-black uppercase">
                            {stage.phase}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.index}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: STUDIO_EASE }}
                      className="mt-6 border-t-2 border-[var(--black)]/20 pt-5"
                    >
                      <h3 className="font-display text-lg font-extrabold uppercase leading-snug text-[var(--black)]">
                        {activeStage.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/85">
                        {activeStage.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 border-t-2 border-[var(--black)]/20 pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                    Stage Artifacts
                  </div>
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[var(--black)]/85">
                    {activeStage.artifacts.join(' · ')}
                  </p>
                </div>
              </div>
            </MotionReveal>

            {/* Right Column: 4-Pillar Studio Commitments with Hover Lift & Rotating Asterisks */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {STUDIO_STORY.approach.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { x: -3, y: -3, boxShadow: '9px 9px 0 var(--cobalt)' }
                  }
                  transition={{ ...STUDIO_SPRING, delay: prefersReduced ? 0 : idx * 0.06 }}
                  className="group flex flex-col justify-between border-2 border-[var(--black)] bg-[var(--white)] p-6 shadow-[6px_6px_0_var(--black)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-condensed text-3xl tabular-nums text-[var(--cobalt)] transition-transform duration-300 group-hover:scale-105">
                        {pillar.index}
                      </span>
                      <LogoAsterisk
                        className="h-4 w-4 text-[var(--cobalt)] transition-transform duration-300 group-hover:rotate-90"
                        strokeWidth={11}
                      />
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold uppercase text-[var(--black)] transition-colors group-hover:text-[var(--cobalt)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--black)]/80">
                      {pillar.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <SlitDivider variant="black" />
      </section>

      {/* Band 3: Studio Partnership Invitation Banner (Yellow surface transitioning into Cobalt Footer) */}
      <section
        aria-label="Start a project with URBAN DESIGNERS"
        className="relative overflow-hidden bg-[var(--yellow)] text-[var(--black)]"
      >
        {/* Scroll-linked rotating architectural background mark */}
        <ScrollParallax
          yRange={['-10%', '12%']}
          rotateRange={[-24, 24]}
          className="pointer-events-none absolute -top-12 -right-12 hidden text-[var(--cobalt)]/[0.09] lg:block"
        >
          <LogoAsterisk className="h-64 w-64" strokeWidth={5} />
        </ScrollParallax>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
          <MotionReveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
                  <LogoAsterisk className="animate-spin-slow h-4 w-4" strokeWidth={12} />
                  <span>Ready When You Are</span>
                </div>
                <h2
                  className="mt-4 font-display font-black uppercase text-[var(--black)]"
                  style={{
                    fontSize: 'var(--text-h2)',
                    lineHeight: 0.94,
                  }}
                >
                  Turn your next product idea into a flagship launch.
                </h2>
                <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-[var(--black)]/85 sm:text-lg">
                  {STUDIO_STORY.mission}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
                <PillNotchButton
                  type="button"
                  variant="cobalt"
                  onClick={() => onNavigate('/contact')}
                  data-cursor="action"
                >
                  Start a project
                </PillNotchButton>
                <PillNotchButton
                  type="button"
                  variant="outline-black"
                  onClick={() => onNavigate('/work')}
                  data-cursor="explore"
                >
                  Explore work
                </PillNotchButton>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 border-t-2 border-[var(--black)] pt-8 md:grid-cols-3">
            {STUDIO_PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -4, boxShadow: '5px 5px 0 var(--black)' }
                }
                transition={{ ...STUDIO_SPRING, delay: prefersReduced ? 0 : idx * 0.06 }}
                className="group space-y-2 border-2 border-[var(--black)] bg-[var(--neutral)] p-5 shadow-[3px_3px_0_var(--black)]"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                  <span>
                    {item.index} · {item.label}
                  </span>
                  <LogoAsterisk
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90"
                    strokeWidth={12}
                  />
                </div>
                <p className="text-sm leading-relaxed text-[var(--black)]/85">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <SlitDivider variant="cobalt" />
      </section>
    </>
  );
}
