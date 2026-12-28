import { useVideoSlider, type VideoSlide } from '../hooks/useVideoSlider';
import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';
import {
  SliderNavControls,
  VideoPlaylistRail,
  VideoSlideStage,
} from './VideoSlider';

const AD_SLIDES: VideoSlide[] = [
  {
    id: 'ad-1',
    index: '01',
    title: 'إعلان النسخة الجاية',
    subtitle: 'الإعلان الرسمي للبطولة',
    durationSeconds: 29,
    src: '/video/EML%20NEW%20ADV4.mp4',
    previewTime: 5.0,
  },
  {
    id: 'ad-2',
    index: '02',
    title: 'البطولة بتبدأ قريب',
    subtitle: 'سجل فريقك واستعد للمنافسة',
    durationSeconds: 45,
    src: '/video/EML%20NEW%20AD%201.mp4',
    previewTime: 3.0,
  },
  {
    id: 'ad-3',
    index: '03',
    title: 'تحدي المجموعات والدرع',
    subtitle: 'شهر كامل من كورة الخماسي',
    durationSeconds: 31,
    src: '/video/EML%20NEW%20AD%202%20.mp4',
    previewTime: 3.0,
  },
];

export function NextEditionSection() {
  const {
    activeIndex,
    direction,
    autoPlayNext,
    progressMap,
    currentSlide,
    goToSlide,
    handlePrev,
    handleNext,
    handleVideoEnded,
    updateProgress,
  } = useVideoSlider(AD_SLIDES);

  return (
    <section className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Right column (start in RTL): label + statement + 3-ad playlist */}
                <div className="lg:col-span-7">
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <SectionLabel index="001" label="النسخة الجاية" tone="dark" />
                    <SliderNavControls
                      currentIndex={currentSlide.index}
                      total={AD_SLIDES.length}
                      onPrev={handlePrev}
                      onNext={handleNext}
                    />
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
                      إعلانات البطولة · <Bdi>3</Bdi> فيديوهات
                    </span>
                  </div>

                  <VideoPlaylistRail
                    slides={AD_SLIDES}
                    activeIndex={activeIndex}
                    progressMap={progressMap}
                    onSelect={(idx) => goToSlide(idx, true)}
                    className="mt-6 grid grid-cols-1 gap-3 max-w-[640px]"
                  />
                </div>

                      {/* Left column (end in RTL): 9:16 portrait tournament ad slider stage */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
                      <div className="w-full max-w-[320px] sm:max-w-[340px]">
                        <VideoSlideStage
                          slide={currentSlide}
                          direction={direction}
                          autoPlayNext={autoPlayNext}
                          aspectClassName="aspect-[9/16]"
                          onEnded={handleVideoEnded}
                          onProgressChange={(ratio) => updateProgress(currentSlide.id, ratio)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              );
}
