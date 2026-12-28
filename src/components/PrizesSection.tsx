import clsx from 'clsx';
import { useLanguage } from '../hooks/useLanguage';
import { TOURNAMENT_COPY } from '../data/tournament';
import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function PrizesSection() {
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].prizes;

  return (
    <section id="prizes" className="bg-[var(--ink)] section-pad pt-0 md:pt-0">
      <div className="container-shell">
        <div className="mb-10 md:mb-14">
          <SectionLabel index="05" label={copy.label} tone="dark" />
        </div>

        <div className="border-t border-[var(--line)]">
          {copy.items.map((prize) => (
            <div
              key={prize.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[var(--line)] items-baseline"
            >
              <div className="md:col-span-4">
                <h3 className="font-display font-bold text-[22px] md:text-[26px] text-[var(--paper)]">
                  {prize.place}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="font-body text-[var(--paper)]/80">{prize.reward}</p>
              </div>

              <div className="md:col-span-4 md:text-end">
                <div
                  className={clsx(
                    'font-display font-black leading-[1.1] inline-flex items-baseline gap-2.5 flex-wrap',
                    prize.highlight ? 'text-[var(--accent)]' : 'text-[var(--paper)]',
                  )}
                >
                  <Bdi className="text-[36px] md:text-[52px]">{prize.amount}</Bdi>
                  <span className="font-meta-ar text-[14px] font-normal opacity-85">
                    {prize.currencySuffix}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
