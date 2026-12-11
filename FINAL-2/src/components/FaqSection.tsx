import { motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import { STUDIO_FAQS } from '../data/studioData';
import { LogoAsterisk, SlitDivider } from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_EASE, STUDIO_SPRING } from './HomeMotionPrimitives';

interface FaqSectionProps {
  tone?: 'yellow' | 'neutral';
}

export function FaqSection({ tone = 'yellow' }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(STUDIO_FAQS[0]?.id ?? null);
  const baseId = useId();
  const isNeutral = tone === 'neutral';
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="faq"
      className={`relative overflow-hidden text-[#101010] ${
        isNeutral ? 'bg-[var(--neutral)]' : 'bg-[var(--yellow)]'
      }`}
    >
      {/* Scroll-scrubbed Architectural Watermark Accent */}
      <ScrollParallax
        yRange={['-14%', '18%']}
        rotateRange={[-12, 26]}
        className="pointer-events-none absolute -bottom-10 -left-10 z-0 hidden opacity-[0.07] lg:block"
      >
        <LogoAsterisk
          className={`h-52 w-52 ${isNeutral ? 'text-[var(--cobalt)]' : 'text-[var(--black)]'}`}
          strokeWidth={10}
        />
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div
          className="grid grid-cols-1 items-start min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          style={{ gap: 'clamp(2rem, 4vw, 4rem)' }}
        >
          {/* Left Column: Heading lives strictly in its own column and never sits under the FAQ card */}
          <MotionReveal className="min-w-0">
            <motion.p
              whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className={`inline-block -rotate-1 border-2 border-[#101010] px-4 py-1.5 text-[0.8125rem] font-bold uppercase tracking-[0.16em] shadow-[4px_4px_0_#101010] ${
                isNeutral
                  ? 'bg-[var(--yellow)] text-[#101010]'
                  : 'bg-[var(--white)] text-[var(--cobalt)]'
              }`}
            >
              Questions &amp; clarity
            </motion.p>
            <h2
              className="mt-6 font-display font-black text-[#101010]"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 4.25rem)',
                lineHeight: 1.05,
                letterSpacing: 'normal',
                overflowWrap: 'break-word',
              }}
            >
              Common answers before kickoff.
            </h2>
            <p
              className="mt-5 max-w-prose font-medium text-[#101010]"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.6,
              }}
            >
              Clear answers on design and source code ownership, direct previews, and ongoing
              support.
            </p>
          </MotionReveal>

          {/* Right Column: High-contrast White FAQ Card */}
          <MotionReveal delay={0.08} className="min-w-0">
            <div className="divide-y-2 divide-[#101010]/15 border-2 border-[#101010] bg-[var(--white)] px-5 shadow-[8px_8px_0_var(--cobalt)] sm:px-8">
              {STUDIO_FAQS.map((faq, idx) => {
                const isOpen = openId === faq.id;
                const triggerId = `${baseId}-trigger-${faq.id}`;
                const panelId = `${baseId}-panel-${faq.id}`;

                return (
                  <motion.div
                    key={faq.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.38, delay: idx * 0.06, ease: STUDIO_EASE }}
                    className="min-w-0"
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cobalt)] sm:gap-6"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                        <span className="shrink-0 font-condensed text-3xl leading-none text-[var(--cobalt)] tabular-nums sm:text-4xl">
                          0{idx + 1}
                        </span>
                        <span
                          className="min-w-0 font-display font-bold text-[#101010] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--cobalt)]"
                          style={{
                            fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                            lineHeight: 1.25,
                            overflowWrap: 'break-word',
                          }}
                        >
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#101010] transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                          isOpen
                            ? 'rotate-180 bg-[var(--cobalt)] text-[var(--yellow)]'
                            : 'rotate-0 bg-[var(--yellow)] text-[#101010] group-hover:bg-[var(--cobalt)] group-hover:text-[var(--yellow)]'
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path
                            d="M4 12h16"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="square"
                          />
                          <path
                            d="M12 4v16"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="square"
                            className={`origin-center transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                              isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                            }`}
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="pb-6 pl-0 pr-2 font-normal text-[#101010] sm:pl-12 sm:pr-4"
                          style={{
                            fontSize: 'clamp(1.0625rem, 1.3vw, 1.125rem)',
                            lineHeight: 1.7,
                          }}
                        >
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </div>
      <SlitDivider variant={isNeutral ? 'yellow' : 'black'} />
    </section>
  );
}
