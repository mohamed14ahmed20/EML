import { useLanguage } from '../hooks/useLanguage';
import { TOURNAMENT_COPY } from '../data/tournament';
import { useVideoSlider } from '../hooks/useVideoSlider';
import { Bdi, MixedText } from './Bdi';
import { SectionLabel } from './SectionLabel';
import {
  SliderNavControls,
  VideoPlaylistRail,
  VideoSlideStage,
} from './VideoSlider';

export function NextEditionSection() {
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].nextEdition;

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
    <section className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Start column: label + statement + 3-ad playlist */}
          <div className="lg:col-span-7">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <SectionLabel index="02" label={copy.label} tone="dark" />
              <SliderNavControls
                currentIndex={currentSlide.index}
                total={copy.slides.length}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </div>

            <p className="font-body font-normal text-[20px] md:text-[24px] leading-[1.75] text-[var(--paper)] max-w-[640px]">
              <MixedText parts={copy.statementParts} />
            </p>

            <div className="mt-8 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4 max-w-[640px]">
              <span className="font-meta-ar text-[var(--muted)]">
                {copy.startPrefix} {copy.startMonth} <Bdi>{copy.startYear}</Bdi>.
              </span>
              <span className="font-meta-ar text-[var(--accent)]">
                {copy.adsCountPrefix} <Bdi>{copy.adsCountNum}</Bdi> {copy.adsCountSuffix}
              </span>
            </div>

            <VideoPlaylistRail
              slides={copy.slides}
              activeIndex={activeIndex}
              progressMap={progressMap}
              onSelect={(idx) => goToSlide(idx, true)}
              className="mt-6 grid grid-cols-1 gap-3 max-w-[640px]"
            />
          </div>

          {/* End column: 9:16 portrait tournament ad slider stage */}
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
