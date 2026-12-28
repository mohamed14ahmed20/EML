import { useLanguage } from '../hooks/useLanguage';
import { TOURNAMENT_COPY } from '../data/tournament';
import { useVideoSlider } from '../hooks/useVideoSlider';
import { SectionLabel } from './SectionLabel';
import {
  SliderNavControls,
  VideoPlaylistRail,
  VideoSlideStage,
} from './VideoSlider';

export function BestGoalsSection() {
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].bestGoals;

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
  } = useVideoSlider(copy.slides);

  return (
    <section id="goals" className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <SectionLabel index="06" label={copy.label} tone="dark" />
            <h2 className="mt-4 font-display font-bold text-[28px] md:text-[38px] leading-[1.2] text-[var(--paper)]">
              {copy.heading}
            </h2>
          </div>

          <SliderNavControls
            currentIndex={currentSlide.index}
            total={copy.slides.length}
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
          slides={copy.slides}
          activeIndex={activeIndex}
          progressMap={progressMap}
          onSelect={(idx) => goToSlide(idx, true)}
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
        />
      </div>
    </section>
  );
}
