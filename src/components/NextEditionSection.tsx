import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function NextEditionSection() {
  return (
    <section className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Right column (start in RTL): 1/3 width label */}
          <div className="md:col-span-4">
            <SectionLabel index="001" label="النسخة الجاية" tone="dark" />
          </div>

          {/* Left column (end in RTL): starts at 1/3, statement at 24px + meta */}
          <div className="md:col-span-8">
            <p className="font-body font-normal text-[20px] md:text-[24px] leading-[1.75] text-[var(--paper)] max-w-[680px]">
              البطولة بتبدأ في يناير وبتستمر على مدار شهر. مجموعات من <Bdi>6</Bdi> فرق،
              وكل فريق ليه <Bdi>5</Bdi> ماتشات في مجموعته، والهدف إنك تخلص الأول أو
              التاني علشان تتأهل.
            </p>
            <p className="mt-8 pt-4 border-t border-[var(--line)] font-meta-ar text-[var(--muted)]">
              البداية: يناير <Bdi>2027</Bdi>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
