import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getWhatsAppUrl, RESERVATION_NUMBERS, TOURNAMENT_COPY } from '../data/tournament';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, isRtl, toggleLanguage } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].nav;
  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-40 h-[70px] transition-colors duration-300',
        scrolled
          ? 'bg-[var(--ink)] border-b border-[var(--line)]'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="container-shell h-full flex items-center justify-between gap-4 md:gap-6">
        <a
          href="#"
          aria-label={copy.logoAlt}
          className="inline-flex items-center shrink-0"
        >
          <img
            src="/images/eml-logo-dark.png"
            alt={copy.logoAlt}
            className="h-[40px] md:h-[48px] w-auto block"
          />
        </a>

        <div className="flex items-center gap-3 md:gap-7">
          <nav aria-label={copy.ariaLabel} className="hidden md:flex items-center gap-7">
            {copy.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-meta-ar text-[var(--paper)]/85 hover:text-[var(--accent)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={copy.switchAria}
            className={clsx(
              'inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--ink)]/70 px-3 py-1.5 text-[var(--paper)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer shrink-0',
              lang === 'ar' ? 'font-meta-mono text-[11px]' : 'font-meta-ar text-[12px] leading-none',
            )}
          >
            {copy.switchLabel}
          </button>

          <a
            href={getWhatsAppUrl(RESERVATION_NUMBERS[0].e164, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[var(--accent)] text-[var(--on-accent)] rounded-full ps-4 pe-1.5 py-1.5 font-display font-bold text-[13px] leading-none hover:opacity-90 transition-opacity duration-200 shrink-0"
          >
            <span>{copy.cta}</span>
            <span className="w-7 h-7 rounded-full bg-[var(--on-accent)] text-[var(--accent)] flex items-center justify-center shrink-0">
              <CtaArrow className="w-3.5 h-3.5" strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
