import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function BestGoalsSection() {
  return (
    <section id="goals" className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <SectionLabel index="005" label="أجمل الأهداف" tone="dark" />
            <h2 className="mt-4 font-display font-bold text-[28px] md:text-[38px] leading-[1.2] text-[var(--paper)]">
              أجمل أهداف البطولة.
            </h2>
          </div>

          <p className="font-meta-ar text-[var(--muted)]">
            لقطات من الملاعب · <Bdi>31</Bdi> ثانية
          </p>
        </div>

        <div className="w-full aspect-video rounded-[var(--radius)] overflow-hidden border border-[var(--line)] bg-[var(--ink)]">
          <video
            src="/video/EML%20GOALS.mp4#t=0.5"
            controls
            playsInline
            preload="metadata"
            aria-label="أجمل أهداف بطولة EML"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>
    </section>
  );
}
