import { AnimatePresence, motion } from 'motion/react';
import { BrandMarkCompact } from './BrandLogo';

interface PageWipeCurtainProps {
  active: boolean;
  tone: 'cobalt' | 'yellow';
  label?: string;
}

/**
 * Full-screen brand colour wipe transition for route navigation and project stepping.
 */
export function PageWipeCurtain({ active, tone, label }: PageWipeCurtainProps) {
  const isCobalt = tone === 'cobalt';

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="page-wipe"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.48, ease: [0.7, 0, 0.2, 1] }}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 ${
            isCobalt ? 'bg-[var(--cobalt)] text-[var(--yellow)]' : 'bg-[var(--yellow)] text-[var(--cobalt)]'
          }`}
        >
          <BrandMarkCompact
            monolithColor={isCobalt ? 'var(--yellow)' : 'var(--cobalt)'}
            slitColor={isCobalt ? 'var(--cobalt)' : 'var(--yellow)'}
            asteriskColor={isCobalt ? 'var(--yellow)' : 'var(--cobalt)'}
            className="h-14 w-auto"
          />
          {label && (
            <span className="font-display text-xs font-extrabold uppercase tracking-[0.22em]">
              {label}
            </span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
