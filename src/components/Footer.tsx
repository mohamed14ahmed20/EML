import { useLanguage } from '../hooks/useLanguage';
import { getWhatsAppUrl, RESERVATION_NUMBERS, TOURNAMENT_COPY } from '../data/tournament';
import { Bdi, MixedText } from './Bdi';
import { PixelFootballer } from './PixelFootballer';

export function Footer() {
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].footer;
  const heroMeta = TOURNAMENT_COPY[lang].hero.metaParts;
  const logoAlt = TOURNAMENT_COPY[lang].nav.logoAlt;

  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] pt-20 md:pt-28 overflow-hidden">
      <div className="container-shell pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <img
              src="/images/eml-logo-dark.png"
              alt={logoAlt}
              className="h-[68px] md:h-[82px] w-auto block"
            />
            <p className="mt-4 font-meta-ar text-[var(--muted)]">
              <MixedText parts={heroMeta} />
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2 font-meta-ar text-[var(--paper)]/85">
            <span>{copy.arena}</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {RESERVATION_NUMBERS.map((num) => (
                <a
                  key={num.id}
                  href={getWhatsAppUrl(num.e164, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-meta-mono text-[12px] text-[var(--paper)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <Bdi>{num.display}</Bdi>
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label={copy.navAria}
            className="md:col-span-3 flex items-center md:justify-end gap-6 font-meta-ar text-[var(--muted)]"
          >
            {copy.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--paper)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Footballer resting beside his ball at the end of the line */}
      <PixelFootballer mode="rest" />

      {/* Giant cropped EML wordmark */}
      <div className="container-shell overflow-hidden pt-4 md:pt-6">
        <div
          aria-hidden="true"
          className="font-display font-black text-[var(--paper)] whitespace-nowrap select-none text-center leading-[0.76] translate-y-[16%]"
          style={{
            fontSize: 'clamp(110px, 33vw, 460px)',
            letterSpacing: 0,
          }}
        >
          <Bdi>EML</Bdi>
        </div>
      </div>
    </footer>
  );
}
