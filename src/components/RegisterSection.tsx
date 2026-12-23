import { ArrowLeft } from 'lucide-react';
import { getWhatsAppUrl, RESERVATION_NUMBERS } from '../data/tournament';
import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function RegisterSection() {
  const [primary, secondary] = RESERVATION_NUMBERS;

  return (
    <section id="register" className="bg-[var(--ink)] py-4">
      <div className="mx-[16px] rounded-[var(--panel-radius)] bg-[var(--accent)] text-[var(--on-accent)] section-pad">
        <div className="container-shell">
          <div className="mb-10 md:mb-12">
            <SectionLabel index="006" label="التسجيل" tone="accent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-display font-bold text-[22px] md:text-[28px] leading-[1.45] text-[var(--on-accent)]">
                خصم <Bdi>30%</Bdi> على اشتراك الفريق حالياً.
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-5">
                <span className="font-display font-black text-[clamp(52px,8vw,104px)] leading-[1.05] text-[var(--on-accent)]">
                  <Bdi>7,000</Bdi>{' '}
                  <span className="text-[28px] md:text-[40px] font-bold">ج</span>
                </span>

                <span className="font-display font-medium text-[22px] md:text-[28px] text-[var(--on-accent)]/60 line-through decoration-2">
                  <Bdi>10,000</Bdi> ج
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(primary.e164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[var(--ink)] text-[var(--paper)] rounded-full ps-6 pe-2.5 py-2.5 font-display font-bold text-[15px] hover:opacity-90 transition-opacity duration-200"
                >
                  <span>احجز على واتساب</span>
                  <span className="w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--on-accent)] flex items-center justify-center shrink-0">
                    <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
                  </span>
                </a>

                <a
                  href={getWhatsAppUrl(secondary.e164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--on-accent)]/35 px-6 py-3 font-display font-medium text-[15px] text-[var(--on-accent)] hover:border-[var(--on-accent)] transition-colors duration-200"
                >
                  واتساب الرقم التاني
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-meta-ar text-[var(--on-accent)] lg:justify-end">
                <span className="opacity-75">أرقام الحجز:</span>
                {RESERVATION_NUMBERS.map((num, idx) => (
                  <span key={num.id} className="inline-flex items-center gap-4">
                    <a
                      href={getWhatsAppUrl(num.e164)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-meta-mono text-[13px] underline underline-offset-4 hover:opacity-75 transition-opacity"
                    >
                      <Bdi>{num.display}</Bdi>
                    </a>
                    {idx === 0 && <span aria-hidden="true" className="opacity-45">·</span>}
                  </span>
                ))}
              </div>

              <p className="font-meta-ar text-[var(--on-accent)]/85 lg:text-end">
                الرسوم للفريق كامل. زي البطولة بيتسلم لكل فريق.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
