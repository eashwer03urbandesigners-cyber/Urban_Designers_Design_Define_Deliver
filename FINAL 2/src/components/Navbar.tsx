import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { STUDIO_CONTACT, StudioRoute } from '../data/studioData';
import {
  BrandMarkCompact,
  CloseGlyph,
  MenuGlyph,
  NotchArrow,
  SocialIconButton,
} from './BrandLogo';
import { ScrollProgressRuler, STUDIO_EASE, STUDIO_SPRING } from './HomeMotionPrimitives';

/**
 * Single configurable background colour for the sticky Navigation Bar.
 * Edit this one value to change the nav bar colour.
 */
export const NAV_BACKGROUND = '#101010';

interface NavbarProps {
  currentRoute: StudioRoute;
  onNavigate: (route: StudioRoute) => void;
}

const NAV_ITEMS: Array<{ label: string; route: StudioRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work' },
  { label: 'Services', route: '/services' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const go = (route: StudioRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      style={{ backgroundColor: NAV_BACKGROUND }}
      className="sticky top-0 z-40 border-b-2 border-[var(--yellow)] text-[var(--white)] transition-colors duration-300"
    >
      <ScrollProgressRuler />
      <div className="mx-auto flex min-h-[4.75rem] max-w-[1440px] items-center justify-between gap-6 px-5 py-3 sm:min-h-[5.25rem] sm:px-10 sm:py-4 lg:px-14">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          aria-label="Urban Designers home"
          title="Urban Designers"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)]"
        >
          <BrandMarkCompact
            monolithColor="var(--yellow)"
            asteriskColor="var(--yellow)"
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.16em] md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === '/about' &&
                (currentRoute === '/studio' || currentRoute === '/team'));
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)] ${
                  isActive
                    ? 'text-[var(--yellow)]'
                    : 'text-[var(--white)] hover:text-[var(--yellow)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'navActiveUnderline'}
                    transition={STUDIO_SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--yellow)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => go('/contact')}
            data-cursor="action"
            className="hidden cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border-2 border-[var(--yellow)] bg-[var(--yellow)] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--black)] shadow-[4px_4px_0_var(--white)] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--white)] hover:text-[var(--black)] hover:shadow-[6px_6px_0_var(--yellow)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yellow)] sm:inline-flex"
          >
            <span>Start a project</span>
            <NotchArrow className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--yellow)] bg-[var(--yellow)] text-[var(--black)] transition-colors duration-300 hover:bg-[var(--white)] md:hidden"
          >
            {mobileOpen ? <CloseGlyph className="h-4 w-4" /> : <MenuGlyph className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            style={{ backgroundColor: NAV_BACKGROUND }}
            className="overflow-hidden border-t-2 border-[var(--yellow)] px-6 py-6 text-[var(--white)] transition-colors duration-300 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-[var(--white)]/20"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3.5 text-sm font-bold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[var(--yellow)]' : 'text-[var(--white)] hover:text-[var(--yellow)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 space-y-3 border-t-2 border-[var(--yellow)]/40 pt-5 text-xs font-bold uppercase tracking-[0.14em]">
              <a
                href={STUDIO_CONTACT.emailHref}
                className="block max-w-full lowercase tracking-[0.04em] text-[var(--yellow)] underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
                style={{ fontSize: 'clamp(0.7rem, 3.4vw, 0.8rem)' }}
              >
                {STUDIO_CONTACT.email}
              </a>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="block tracking-[0.08em] text-[var(--white)] underline decoration-[var(--yellow)]/60 decoration-2 underline-offset-4"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
              <div className="flex items-center gap-4 pt-1">
                <SocialIconButton
                  platform="instagram"
                  href={STUDIO_CONTACT.instagramHref}
                  surface="dark"
                  shadowTone="white"
                />
                <SocialIconButton
                  platform="whatsapp"
                  href={STUDIO_CONTACT.whatsappHref}
                  surface="dark"
                  shadowTone="white"
                />
              </div>
              <button
                type="button"
                onClick={() => go('/contact')}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[var(--yellow)] bg-[var(--yellow)] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--black)] shadow-[4px_4px_0_var(--white)] transition-colors hover:bg-[var(--white)]"
              >
                <span>Start a project</span>
                <NotchArrow className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
