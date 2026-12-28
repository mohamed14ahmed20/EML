import { useVideoSlider, type VideoSlide } from '../hooks/useVideoSlider';
import { SectionLabel } from './SectionLabel';
import {
  SliderNavControls,
  VideoPlaylistRail,
  VideoSlideStage,
} from './VideoSlider';

const GOAL_SLIDES: VideoSlide[] = [
  {
    id: 'goals-1',
    index: '01',
    title: 'أجمل أهداف البطولة',
    subtitle: 'لقطات من الملاعب',
    durationSeconds: 31,
    src: '/video/EML%20GOALS.mp4',
    previewTime: 0.5,
  },
  {
    id: 'goals-2',
    index: '02',
    title: 'حماس المنافسة والأهداف',
    subtitle: 'من قلب الماتشات',
    durationSeconds: 31,
    src: '/video/EML%20ADV2.mp4',
    previewTime: 2.0,
  },
];

export function BestGoalsSection() {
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
  } = useVideoSlider(GOAL_SLIDES);

  return (
    <section id="goals" className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <SectionLabel index="005" label="أجمل الأهداف" tone="dark" />
            <h2 className="mt-4 font-display font-bold text-[28px] md:text-[38px] leading-[1.2] text-[var(--paper)]">
              أجمل أهداف البطولة.
            </h2>
          </div>

          <SliderNavControls
            currentIndex={currentSlide.index}
            total={GOAL_SLIDES.length}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>

        <VideoSlideStage
          slide={currentSlide}
          direction={direction}
          autoPlayNext={autoPlayNext}
          aspectClassName="aspect-video"
          onEnded={handleVideoEnded}
          onProgressChange={(ratio) => updateProgress(currentSlide.id, ratio)}
        />

        <VideoPlaylistRail
          slides={GOAL_SLIDES}
          activeIndex={activeIndex}
          progressMap={progressMap}
          onSelect={(idx) => goToSlide(idx, true)}
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
        />
      </div>
    </section>
  );
}
