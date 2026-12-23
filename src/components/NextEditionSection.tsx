import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';
import { VideoPlayer } from './VideoPlayer';

export function NextEditionSection() {
  return (
    <section className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Right column (start in RTL): label + statement + meta */}
          <div className="md:col-span-7">
            <div className="mb-8">
              <SectionLabel index="001" label="النسخة الجاية" tone="dark" />
            </div>

            <p className="font-body font-normal text-[20px] md:text-[24px] leading-[1.75] text-[var(--paper)] max-w-[640px]">
              البطولة بتبدأ في يناير وبتستمر على مدار شهر. مجموعات من <Bdi>6</Bdi> فرق،
              وكل فريق ليه <Bdi>5</Bdi> ماتشات في مجموعته، والهدف إنك تخلص الأول أو
              التاني علشان تتأهل.
            </p>

            <div className="mt-8 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4 max-w-[640px]">
              <span className="font-meta-ar text-[var(--muted)]">
                البداية: يناير <Bdi>2027</Bdi>.
              </span>
              <span className="font-meta-ar text-[var(--accent)]">
                إعلان البطولة · <Bdi>29</Bdi> ثانية
              </span>
            </div>
          </div>

          {/* Left column (end in RTL): 9:16 portrait tournament ad video */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-[300px] sm:max-w-[320px]">
              <VideoPlayer
                src="/video/EML%20NEW%20ADV4.mp4"
                ariaLabel="إعلان بطولة EML"
                aspectClassName="aspect-[9/16]"
                previewTime={5}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
