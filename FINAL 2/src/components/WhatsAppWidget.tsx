import { useEffect, useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import { FilledChatBubbleIcon, LogoAsterisk } from './BrandLogo';

interface WhatsAppWidgetProps {
  hidden?: boolean;
}

export function WhatsAppWidget({ hidden = false }: WhatsAppWidgetProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed right-[max(20px,env(safe-area-inset-right))] bottom-[max(20px,env(safe-area-inset-bottom))] z-40">
      <a
        href={STUDIO_CONTACT.whatsappInquiryHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        data-cursor="message"
        className="group relative flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cobalt)]"
      >
        {/* Keyboard focus tooltip */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-0 bottom-[calc(100%+12px)] translate-y-1 whitespace-nowrap rounded-full border-2 border-[var(--black)] bg-[var(--black)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--yellow)] opacity-0 shadow-[4px_4px_0_var(--yellow)] transition-all duration-200 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          Message us on WhatsApp
        </span>

        <span
          className={`items-center gap-2 rounded-full border-2 border-[var(--black)] bg-[var(--white)] px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--black)] shadow-[4px_4px_0_var(--black)] transition-transform duration-300 group-hover:scale-105 ${
            scrolled ? 'inline-flex' : 'hidden md:inline-flex'
          }`}
        >
          <LogoAsterisk
            className="h-3.5 w-3.5 text-[var(--cobalt)] transition-transform duration-300 group-hover:rotate-90"
            strokeWidth={12}
          />
          <span>Message us</span>
        </span>

        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--black)] bg-[var(--yellow)] shadow-[4px_4px_0_var(--black)] transition-transform duration-300 group-hover:scale-105 md:h-16 md:w-16">
          <FilledChatBubbleIcon className="h-7 w-7 md:h-8 md:w-8" />
        </span>
      </a>
    </div>
  );
}
