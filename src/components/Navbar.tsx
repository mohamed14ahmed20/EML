import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ArrowLeft } from 'lucide-react';
import { getWhatsAppUrl, NAV_LINKS, RESERVATION_NUMBERS } from '../data/tournament';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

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
      <div className="container-shell h-full flex items-center justify-between gap-6">
        <a
          href="#"
          aria-label="EML دوري كبار مصر"
          className="inline-flex items-center shrink-0"
        >
          <img
            src="/images/eml-logo-dark.png"
            alt="EML دوري كبار مصر"
            className="h-[42px] md:h-[48px] w-auto block"
          />
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-meta-ar text-[var(--paper)]/85 hover:text-[var(--accent)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={getWhatsAppUrl(RESERVATION_NUMBERS[0].e164)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[var(--accent)] text-[var(--on-accent)] rounded-full ps-4 pe-1.5 py-1.5 font-display font-bold text-[13px] leading-none hover:opacity-90 transition-opacity duration-200"
          >
            <span>سجل فريقك</span>
            <span className="w-7 h-7 rounded-full bg-[var(--on-accent)] text-[var(--accent)] flex items-center justify-center shrink-0">
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
