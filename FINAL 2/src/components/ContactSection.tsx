import gsap from 'gsap';
import { motion, useReducedMotion } from 'motion/react';
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { SERVICE_OPTIONS, STUDIO_CONTACT } from '../data/studioData';
import {
  LogoAsterisk,
  NotchArrow,
  PillNotchButton,
  SlitDivider,
  SocialIconButton,
} from './BrandLogo';
import { MotionReveal, ScrollParallax, STUDIO_SPRING } from './HomeMotionPrimitives';

interface ContactSectionProps {
  preselectedService: string;
  preselectedBrief: string;
  variant?: 'section' | 'page';
  onOpenContactPage?: () => void;
  showFormGrid?: boolean;
}

interface SubmissionReceipt {
  inquiryId: string;
  delivery: 'email' | 'recorded';
  receivedAt: string;
  summary: {
    name: string;
    service: string;
    budget: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export function ContactSection({
  preselectedService,
  preselectedBrief,
  variant = 'section',
  onOpenContactPage,
  showFormGrid = true,
}: ContactSectionProps) {
  const isPage = variant === 'page';

  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [canRetrySubmit, setCanRetrySubmit] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const prefersReduced = useReducedMotion();

  // Page entrance animation for /contact: headline words slide up from mask, form fields stagger in
  useEffect(() => {
    if (!isPage) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = sectionRef.current?.querySelectorAll('[data-contact-word]');
      if (words && words.length > 0) {
        gsap.from(words, {
          yPercent: 108,
          opacity: 0,
          duration: 0.62,
          stagger: 0.09,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const fields = sectionRef.current?.querySelectorAll('[data-contact-field]');
      if (fields && fields.length > 0) {
        gsap.from(fields, {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isPage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(STUDIO_CONTACT.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = STUDIO_CONTACT.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    }
  };

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setReceipt(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedBrief) {
      setMessage(preselectedBrief);
      setReceipt(null);
    }
  }, [preselectedBrief]);

  const submitBrief = useCallback(async () => {
    setErrorMessage(null);
    setCanRetrySubmit(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    const trimmedBudget = budget.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      document.getElementById('contact-name')?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work email address.');
      document.getElementById('contact-email')?.focus();
      return;
    }
    if (
  !/^\+?[\d\s().-]+$/.test(trimmedPhone) ||
  phoneDigits.length < 7 ||
  phoneDigits.length > 15 ||
  trimmedPhone.length > 25
) {
  setErrorMessage('Please enter a valid phone number.');
  document.getElementById('contact-phone')?.focus();
  return;
}
    if (trimmedMessage.length < 15) {
      setErrorMessage('Please share a brief overview of your project (15+ characters).');
      document.getElementById('contact-message')?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          service,
          budget: trimmedBudget,
          message: trimmedMessage,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMessage(payload.error || 'Unable to send your brief right now. Please try again.');
        setCanRetrySubmit(true);
        return;
      }

      setReceipt({
        inquiryId: payload.inquiryId,
        delivery: payload.delivery,
        receivedAt: payload.receivedAt,
        summary: payload.summary,
      });
      setName('');
      setEmail('');
      setPhone('');
      setBudget('');
      setMessage('');
    } catch {
      setErrorMessage('Network error while submitting your brief. Please check your connection.');
      setCanRetrySubmit(true);
    } finally {
      setSubmitting(false);
    }
  }, [budget, email, message, name, phone,service]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitBrief();
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative overflow-hidden ${
        isPage
          ? 'bg-[var(--yellow)] text-[var(--black)]'
          : 'bg-[var(--black)] text-[var(--white)]'
      }`}
    >
      {/* Cropped oversized poster background accent with scroll parallax */}
      <ScrollParallax
        yRange={['-10%', '14%']}
        className="pointer-events-none absolute -top-10 -right-8 z-0 select-none"
      >
        <div
          aria-hidden="true"
          className={`font-display font-black uppercase ${
            isPage ? 'text-[var(--cobalt)]/[0.08]' : 'text-[var(--yellow)]/[0.06]'
          }`}
          style={{ fontSize: 'clamp(7rem, 24vw, 21rem)', lineHeight: 0.8 }}
        >
          TALK
        </div>
      </ScrollParallax>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        {/* Giant "Let's talk." Poster Header */}
        <div
          className={`flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            showFormGrid
              ? `mb-14 border-b-2 pb-12 ${isPage ? 'border-[var(--black)]' : 'border-[var(--yellow)]'}`
              : ''
          }`}
        >
          <div className="min-w-0">
            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
              transition={STUDIO_SPRING}
              className={`inline-block -rotate-1 border-2 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] ${
                isPage
                  ? 'border-[var(--black)] bg-[var(--cobalt)] text-[var(--yellow)] shadow-[4px_4px_0_var(--black)]'
                  : 'border-[var(--black)] bg-[var(--yellow)] text-[var(--black)] shadow-[4px_4px_0_var(--cobalt)]'
              }`}
            >
              Start a Project
            </motion.span>

            {isPage ? (
              <h1
                className="mt-5 font-display font-black text-[var(--black)]"
                style={{
                  fontSize: 'clamp(2.8rem, 9.5vw, 8.2rem)',
                  lineHeight: 0.92,
                  overflowWrap: 'break-word',
                }}
              >
                <span className="mr-[0.2em] inline-block overflow-hidden py-1">
                  <span data-contact-word className="inline-block">
                    Let&apos;s
                  </span>
                </span>
                <span className="inline-block overflow-hidden py-1">
                  <span data-contact-word className="inline-block text-[var(--cobalt)]">
                    talk.
                  </span>
                </span>
              </h1>
            ) : (
              <h2
                className="mt-5 font-display font-black uppercase text-[var(--white)]"
                style={{
                  fontSize: 'clamp(2.8rem, 9.5vw, 8.2rem)',
                  lineHeight: 0.9,
                  overflowWrap: 'break-word',
                }}
              >
                Let&apos;s <span className="text-[var(--yellow)]">talk.</span>
              </h2>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4">
            {!isPage && onOpenContactPage && (
              <button
                type="button"
                onClick={onOpenContactPage}
                className="cursor-pointer py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--yellow)] underline decoration-2 underline-offset-8 transition-colors hover:text-[var(--white)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)]"
              >
                Open contact page →
              </button>
            )}

            <PillNotchButton
              type="button"
              variant={isPage ? 'cobalt' : 'yellow'}
              size="lg"
              onClick={() => {
                if (showFormGrid) {
                  const input = document.getElementById('contact-name');
                  input?.focus();
                } else {
                  onOpenContactPage?.();
                }
              }}
              data-cursor="action"
            >
              Write your brief
            </PillNotchButton>
          </div>
        </div>

        {showFormGrid && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Official Email + Copy Button, Phone, and Icon-Only Instagram / WhatsApp */}
          <MotionReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <motion.p
                whileHover={prefersReduced ? undefined : { rotate: 0, scale: 1.03 }}
                transition={STUDIO_SPRING}
                className={`inline-block -rotate-2 border-2 px-4 py-1.5 font-script text-3xl font-bold ${
                  isPage
                    ? 'border-[var(--black)] bg-[var(--white)] text-[var(--cobalt)] shadow-[4px_4px_0_var(--black)]'
                    : 'border-[var(--yellow)] bg-[var(--cobalt)] text-[var(--yellow)] shadow-[4px_4px_0_var(--yellow)]'
                }`}
              >
                “Design. Define. Deliver.”
              </motion.p>
              <p
                className={`mt-6 max-w-md text-base leading-relaxed sm:text-lg ${
                  isPage ? 'font-medium text-[var(--black)]' : 'text-[var(--neutral)]'
                }`}
              >
                Send your project brief or reach us directly. We respond with clear scope options
                and next steps.
              </p>
            </div>

            <div
              className={`mt-10 space-y-6 border-t-2 pt-8 text-sm ${
                isPage ? 'border-[var(--black)]/25' : 'border-[var(--neutral)]/25'
              }`}
            >
              <div>
                <div
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                    isPage ? 'text-[var(--cobalt)]' : 'text-[var(--yellow)]'
                  }`}
                >
                  Direct studio email
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className={`max-w-full font-bold underline decoration-2 underline-offset-4 transition-colors [overflow-wrap:anywhere] ${
                      isPage
                        ? 'text-[var(--black)] decoration-[var(--cobalt)] hover:text-[var(--cobalt)]'
                        : 'text-[var(--white)] decoration-[var(--yellow)] hover:text-[var(--yellow)]'
                    }`}
                    style={{ fontSize: 'clamp(0.8rem, 3.8vw, 1rem)' }}
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                  <motion.button
                    type="button"
                    whileHover={prefersReduced ? undefined : { scale: 1.05 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    transition={STUDIO_SPRING}
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? 'Email copied to clipboard' : 'Copy studio email'}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isPage
                        ? copiedEmail
                          ? 'border-[var(--black)] bg-[var(--cobalt)] text-[var(--yellow)] focus-visible:outline-[var(--cobalt)]'
                          : 'border-[var(--black)] bg-[var(--white)] text-[var(--black)] hover:bg-[var(--cobalt)] hover:text-[var(--yellow)] focus-visible:outline-[var(--cobalt)]'
                        : copiedEmail
                          ? 'border-[var(--yellow)] bg-[var(--yellow)] text-[var(--black)] focus-visible:outline-[var(--yellow)]'
                          : 'border-[var(--yellow)] bg-transparent text-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-[var(--black)] focus-visible:outline-[var(--yellow)]'
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        >
                          <path d="M3 8.5l3.2 3.2L13 4.8" />
                        </svg>
                        <span>Copied</span>
                      </>
                    ) : (
                      <span>Copy</span>
                    )}
                  </motion.button>
                  <span className="sr-only" aria-live="polite">
                    {copiedEmail ? 'Email copied to clipboard' : ''}
                  </span>
                </div>
              </div>

              <div>
                <div
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                    isPage ? 'text-[var(--cobalt)]' : 'text-[var(--yellow)]'
                  }`}
                >
                  Direct phone
                </div>
                <div className="mt-2">
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className={`text-base font-bold underline decoration-2 underline-offset-4 transition-colors ${
                      isPage
                        ? 'text-[var(--black)] decoration-[var(--black)]/45 hover:text-[var(--cobalt)]'
                        : 'text-[var(--white)] decoration-[var(--cobalt)] hover:text-[var(--yellow)]'
                    }`}
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div
                className={`border-t-2 pt-6 ${
                  isPage ? 'border-[var(--black)]/25' : 'border-[var(--neutral)]/25'
                }`}
              >
                <div
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                    isPage ? 'text-[var(--cobalt)]' : 'text-[var(--yellow)]'
                  }`}
                >
                  Direct channels
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <SocialIconButton
                    platform="instagram"
                    href={STUDIO_CONTACT.instagramHref}
                    surface={isPage ? 'light' : 'dark'}
                    shadowTone={isPage ? 'black' : 'cobalt'}
                  />
                  <SocialIconButton
                    platform="whatsapp"
                    href={STUDIO_CONTACT.whatsappHref}
                    surface={isPage ? 'light' : 'dark'}
                    shadowTone={isPage ? 'black' : 'cobalt'}
                  />
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Single Shared Inquiry Form (name, email, service, budget, message -> /api/contact) */}
          <div
            className={`border-2 bg-[var(--white)] p-6 text-[var(--black)] sm:p-10 lg:col-span-7 ${
              isPage
                ? 'border-[var(--black)] shadow-[10px_10px_0_var(--cobalt)]'
                : 'border-[var(--yellow)] shadow-[10px_10px_0_var(--cobalt)]'
            }`}
          >
            {receipt ? (
              <div role="status" aria-live="polite" className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--black)]">
                  <LogoAsterisk className="h-3.5 w-3.5 text-[var(--cobalt)]" strokeWidth={12} />
                  <span>Brief received</span>
                </div>

                <h3 className="font-display text-2xl font-black uppercase text-[var(--black)] sm:text-3xl">
                  Message sent. We&apos;ll get back to you soon.
                </h3>

                <p className="max-w-lg text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                  Thank you, {receipt.summary.name}. Your inquiry for{' '}
                  <span className="font-bold text-[var(--cobalt)]">{receipt.summary.service}</span>
                  {receipt.summary.budget && receipt.summary.budget !== 'Not specified'
                    ? ` (${receipt.summary.budget})`
                    : ''}{' '}
                  is in our studio queue.
                </p>

                <div className="border-y-2 border-[var(--black)] py-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--black)]">
                  Reference ID:{' '}
                  <span className="text-[var(--cobalt)]">{receipt.inquiryId}</span>
                  {' · '}
                  Status:{' '}
                  {receipt.delivery === 'email'
                    ? 'Dispatched via Email'
                    : 'Recorded in Studio Queue'}
                </div>

                <PillNotchButton
                  type="button"
                  variant="cobalt"
                  onClick={() => setReceipt(null)}
                >
                  Send another brief
                </PillNotchButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex flex-wrap items-center justify-between gap-3 border-2 border-[var(--black)] bg-[var(--yellow)] px-4 py-3 text-sm font-bold text-[var(--black)]"
                  >
                    <div className="flex items-start gap-2.5">
                      <LogoAsterisk
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cobalt)]"
                        strokeWidth={12}
                      />
                      <span>{errorMessage}</span>
                    </div>
                    {canRetrySubmit && (
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void submitBrief()}
                        className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--black)] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--yellow)] transition-colors hover:bg-[var(--cobalt)] hover:text-[var(--white)] disabled:opacity-50"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}

                <div data-contact-field className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] placeholder:text-[var(--black)]/40 transition-colors focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="mt-1.5 w-full rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] placeholder:text-[var(--black)]/40 transition-colors focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </div>

<div className="sm:col-span-2">
  <label
    htmlFor="contact-phone"
    className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
  >
    Phone number
  </label>
  <input
    id="contact-phone"
    name="phone"
    type="tel"
    autoComplete="tel"
    required
    maxLength={25}
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="Your phone number (with country code)"
    className="mt-1.5 w-full rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] placeholder:text-[var(--black)]/40 transition-colors focus:border-[var(--cobalt)] focus:outline-none"
  />
</div>

                </div>

                <div data-contact-field className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
                    >
                      Primary discipline
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] transition-colors focus:border-[var(--cobalt)] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[var(--white)] text-[var(--black)]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
                    >
                      Your budget
                    </label>
                    <input
                      id="contact-budget"
                      name="budget"
                      type="text"
                      maxLength={100}
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="Enter your budget"
                      className="mt-1.5 w-full rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] placeholder:text-[var(--black)]/40 transition-colors focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </div>
                </div>

                <div data-contact-field>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cobalt)]"
                  >
                    Project brief
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project"
                    className="mt-1.5 w-full resize-y rounded-none border-0 border-b-2 border-[var(--black)]/35 bg-transparent px-0 py-3 text-base font-medium text-[var(--black)] placeholder:text-[var(--black)]/40 transition-colors focus:border-[var(--cobalt)] focus:outline-none"
                  />
                </div>

                <div
                  data-contact-field
                  className="flex flex-wrap items-center justify-between gap-4 pt-4"
                >
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--black)]/70"
                    aria-live="polite"
                  >
                    {submitting
                      ? 'Submitting your project brief...'
                      : 'Protected endpoint · Direct studio response'}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    aria-busy={submitting}
                    data-cursor="action"
                    className="ud-btn-hard group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap shrink-0 border-[var(--black)] bg-[var(--yellow)] px-8 py-4 text-sm font-extrabold tracking-[0.04em] text-[var(--black)] hover:bg-[var(--white)] hover:text-[var(--cobalt)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cobalt)] disabled:cursor-not-allowed disabled:opacity-65 sm:px-9 sm:text-base"
                  >
                    {submitting ? (
                      <>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className="h-4 w-4 animate-spin text-[var(--cobalt)]"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="9"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeOpacity="0.25"
                          />
                          <path
                            d="M21 12a9 9 0 0 0-9-9"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send project brief</span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/25 transition-transform duration-300 group-hover:translate-x-1">
                          <NotchArrow className="h-3.5 w-3.5" />
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        )}
      </div>
      <SlitDivider variant={isPage ? 'black' : 'yellow'} />
    </section>
  );
}
