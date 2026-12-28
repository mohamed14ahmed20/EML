import { useLanguage } from '../hooks/useLanguage';
import { TOURNAMENT_COPY } from '../data/tournament';
import { Bdi, MixedText } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function RoadSection() {
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].road;

  return (
    <section className="bg-[var(--ink)] section-pad">
      <div className="container-shell">
        <div className="mb-10 md:mb-14">
          <SectionLabel index="04" label={copy.label} tone="dark" />
        </div>

        <div className="border-t border-[var(--line)]">
          {copy.steps.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 md:py-9 border-b border-[var(--line)] items-baseline"
            >
              <div className="md:col-span-2">
                <Bdi className="font-meta-mono text-[var(--accent)]">{step.num}</Bdi>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-display font-bold text-[24px] md:text-[30px] leading-[1.3] text-[var(--paper)]">
                  {step.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="font-body text-[var(--paper)]/80">
                  <MixedText parts={step.descParts} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
