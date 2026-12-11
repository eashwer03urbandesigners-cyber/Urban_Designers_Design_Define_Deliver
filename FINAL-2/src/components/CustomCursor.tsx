import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { StudioRoute } from '../data/studioData';
import { FilledChatBubbleIcon, LogoAsterisk } from './BrandLogo';

interface CustomCursorProps {
  currentRoute: StudioRoute;
  activeModalId: string | null;
}

type CursorHoverMode = 'default' | 'view' | 'action' | 'explore' | 'message';

export function CustomCursor({ currentRoute, activeModalId }: CustomCursorProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const iconWrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const targetPosRef = useRef({ x: -120, y: -120 });
  const targetScaleRef = useRef(1);
  const labelTextRef = useRef('');
  const hoverModeRef = useRef<CursorHoverMode>('default');
  const contrastModeRef = useRef<'default' | 'cobalt'>('default');
  const hiddenRef = useRef(true);

  const [enabled, setEnabled] = useState(false);
  const [contrastMode, setContrastMode] = useState<'default' | 'cobalt'>('default');
  const [hoverMode, setHoverMode] = useState<CursorHoverMode>('default');

  const resetCursorState = () => {
    targetScaleRef.current = 1;
    labelTextRef.current = '';
    if (labelRef.current) labelRef.current.textContent = '';
    if (hoverModeRef.current !== 'default') {
      hoverModeRef.current = 'default';
      setHoverMode('default');
    }
    if (contrastModeRef.current !== 'default') {
      contrastModeRef.current = 'default';
      setContrastMode('default');
    }
  };

  const syncHoverFromPoint = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    if (!el) {
      resetCursorState();
      return;
    }

    const contrastTarget = el.closest('[data-cursor-contrast="cobalt"]');
    const nextContrast = contrastTarget ? 'cobalt' : 'default';
    if (contrastModeRef.current !== nextContrast) {
      contrastModeRef.current = nextContrast;
      setContrastMode(nextContrast);
    }

    const cursorTarget = el.closest('[data-cursor]') as HTMLElement | null;
    const interactive = el.closest('a, button, [role="button"], select, input, textarea');
    const mode = (cursorTarget?.getAttribute('data-cursor') || '') as CursorHoverMode | '';

    let nextMode: CursorHoverMode = 'default';
    let nextLabel = '';

    if (mode === 'message') {
      nextMode = 'message';
      targetScaleRef.current = 1;
      nextLabel = '';
    } else if (mode === 'view') {
      nextMode = 'view';
      targetScaleRef.current = 2.4;
      nextLabel = 'VIEW';
    } else if (mode === 'action') {
      nextMode = 'action';
      targetScaleRef.current = 2.0;
      nextLabel = 'GO';
    } else if (mode === 'explore') {
      nextMode = 'explore';
      targetScaleRef.current = 2.2;
      nextLabel = 'WORK';
    } else if (interactive) {
      nextMode = 'default';
      targetScaleRef.current = 1.65;
      nextLabel = '';
    } else {
      nextMode = 'default';
      targetScaleRef.current = 1;
      nextLabel = '';
    }

    if (hoverModeRef.current !== nextMode) {
      hoverModeRef.current = nextMode;
      setHoverMode(nextMode);
    }

    if (labelTextRef.current !== nextLabel) {
      labelTextRef.current = nextLabel;
      if (labelRef.current) labelRef.current.textContent = nextLabel;
    }
  };

  // Reset hover mode, label, scale, and contrast immediately whenever modal opens/closes or route changes
  useEffect(() => {
    resetCursorState();

    const { x, y } = targetPosRef.current;
    if (x >= 0 && y >= 0) {
      const id = window.requestAnimationFrame(() => {
        syncHoverFromPoint(x, y);
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [currentRoute, activeModalId]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) {
      document.documentElement.classList.remove('custom-cursor-enabled');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    let currentX = targetPosRef.current.x;
    let currentY = targetPosRef.current.y;
    let currentScale = 1;
    let angle = 0;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetPosRef.current.x = e.clientX;
      targetPosRef.current.y = e.clientY;
      hiddenRef.current = false;
      syncHoverFromPoint(e.clientX, e.clientY);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      targetPosRef.current.x = e.clientX;
      targetPosRef.current.y = e.clientY;
      hiddenRef.current = false;
    };

    const handleMouseLeave = () => {
      hiddenRef.current = true;
      resetCursorState();
    };

    const handleTouchStart = () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      resetCursorState();
      setEnabled(false);
    };

    const tick = () => {
      const tx = targetPosRef.current.x;
      const ty = targetPosRef.current.y;
      const dx = tx - currentX;
      const dy = ty - currentY;

      currentX += dx * 0.24;
      currentY += dy * 0.24;
      currentScale += (targetScaleRef.current - currentScale) * 0.2;
      angle += 0.45 + Math.min(4, Math.hypot(dx, dy) * 0.08);

      if (outerRef.current) {
        outerRef.current.style.opacity = hiddenRef.current ? '0' : '1';
        outerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
      }
      if (iconWrapRef.current) {
        iconWrapRef.current.style.transform =
          hoverModeRef.current === 'message' ? 'rotate(0deg)' : `rotate(${angle.toFixed(1)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true, once: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.cancelAnimationFrame(rafId);
    };
  }, [activeModalId]);

  if (!enabled || typeof document === 'undefined') return null;

  const isCobaltContrast = contrastMode === 'cobalt';
  const isMessageMode = hoverMode === 'message';

  return createPortal(
    <div
      ref={outerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full border-2 transition-[width,height,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        isMessageMode
          ? 'h-16 w-16 border-[var(--black)] bg-[var(--yellow)] shadow-[4px_4px_0_var(--black)]'
          : isCobaltContrast
            ? 'h-8 w-8 border-[var(--black)] bg-[var(--white)] text-[var(--cobalt)]'
            : 'h-8 w-8 border-[var(--cobalt)] bg-[var(--yellow)] text-[var(--cobalt)]'
      }`}
      style={{ transform: 'translate3d(-120px, -120px, 0)', opacity: 0 }}
    >
      <div
        ref={iconWrapRef}
        className="flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      >
        {isMessageMode ? (
          <FilledChatBubbleIcon className="h-8 w-8" />
        ) : (
          <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
        )}
      </div>

      {/* Default mode label badge (VIEW / GO / WORK) */}
      <span
        ref={labelRef}
        className={`absolute -bottom-5 rounded-full bg-[var(--black)] px-1.5 py-0.5 text-[7px] font-bold tracking-widest text-[var(--yellow)] empty:hidden ${
          isMessageMode ? 'hidden' : ''
        }`}
      />

      {/* Spring-in Message label beneath morphed circle */}
      <span
        className={`absolute -bottom-7 rounded-full border-2 border-[var(--black)] bg-[var(--black)] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[var(--yellow)] shadow-[2px_2px_0_var(--white)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isMessageMode ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        Message
      </span>
    </div>,
    document.body,
  );
}
