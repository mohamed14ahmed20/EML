import { Bdi } from './Bdi';

export function OneLineSection() {
  return (
    <section className="bg-[var(--ink)] section-pad">
      <div className="container-shell">
        <div className="max-w-[760px] mx-auto text-center">
          <p className="font-display font-medium text-[22px] md:text-[26px] leading-[1.6] text-[var(--paper)]">
            <Bdi>30</Bdi> دقيقة لعب تفرق بين فريق بيشارك وفريق بيرفع الدرع.
          </p>
          <p className="mt-5 font-meta-mono text-[var(--muted)]">
            <Bdi>EML</Bdi>
          </p>
        </div>
      </div>
    </section>
  );
}
