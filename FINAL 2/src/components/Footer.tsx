import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT, StudioRoute } from '../data/studioData';
import { LogoAsterisk, MailGlyph, PhoneGlyph, SocialIconButton } from './BrandLogo';
import { STUDIO_SPRING } from './HomeMotionPrimitives';

interface FooterProps {
  onNavigate?: (route: StudioRoute) => void;
}

export function Footer({}: FooterProps) {
  const year = new Date().getFullYear();
  const prefersReduced = useReducedMotion();

  return (
    <footer
      data-cursor-contrast="cobalt"
      className="relative overflow-hidden bg-[var(--cobalt)] pt-16 pb-24 text-[var(--white)] sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Oversized Poster Motto */}
        <div className="border-b-2 border-[var(--yellow)] pb-12">
          <div className="flex items-center justify-between gap-4">
            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: 1.5, y: -2, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className="inline-block -rotate-1 cursor-default border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--black)] shadow-[4px_4px_0_var(--black)]"
            >
              URBAN DESIGNERS
            </motion.span>
            <LogoAsterisk className="animate-spin-slow h-8 w-8 text-[var(--yellow)] sm:h-11 sm:w-11" strokeWidth={11} />
          </div>

          <div
            className="mt-6 font-display font-black uppercase text-[var(--white)]"
            style={{
              fontSize: 'clamp(2.6rem, 8.6vw, 7.6rem)',
              lineHeight: 0.9,
            }}
          >
            Design. <span className="text-[var(--yellow)]">Define.</span> Deliver.
          </div>
        </div>

        {/* Direct Real Contact Strip */}
        <div className="mt-10 border-t-2 border-[var(--white)]/30 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--white)]">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={STUDIO_CONTACT.emailHref}
                className="group inline-flex max-w-full items-center gap-2.5 lowercase tracking-[0.04em] text-[var(--yellow)] hover:text-[var(--white)] [overflow-wrap:anywhere]"
                style={{ fontSize: 'clamp(0.72rem, 3.4vw, 0.8rem)' }}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--black)] bg-[var(--yellow)] text-[var(--black)] shadow-[3px_3px_0_var(--black)] transition-colors group-hover:border-[var(--yellow)] group-hover:bg-[var(--black)] group-hover:text-[var(--yellow)]">
                  <MailGlyph className="h-4 w-4" />
                </span>
                <span className="underline decoration-2 underline-offset-4">
                  {STUDIO_CONTACT.email}
                </span>
              </a>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="group inline-flex items-center gap-2.5 hover:text-[var(--yellow)]"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--black)] bg-[var(--yellow)] text-[var(--black)] shadow-[3px_3px_0_var(--black)] transition-colors group-hover:border-[var(--yellow)] group-hover:bg-[var(--black)] group-hover:text-[var(--yellow)]">
                  <PhoneGlyph className="h-4 w-4" />
                </span>
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            <div className="ml-auto flex items-center gap-3.5">
              <SocialIconButton
                platform="instagram"
                href={STUDIO_CONTACT.instagramHref}
                surface="dark"
                shadowTone="black"
              />
              <SocialIconButton
                platform="whatsapp"
                href={STUDIO_CONTACT.whatsappHref}
                surface="dark"
                shadowTone="black"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end border-t border-[var(--white)]/15 pt-4">
            <span className="text-[var(--white)]/80">© {year} URBAN DESIGNERS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
