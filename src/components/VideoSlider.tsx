import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '../hooks/useLanguage';
import { EML_EASE, TOURNAMENT_COPY } from '../data/tournament';
import type { VideoSlide } from '../hooks/useVideoSlider';
import { Bdi } from './Bdi';
import { VideoPlayer } from './VideoPlayer';

export function SliderNavControls({
  currentIndex,
  total,
  onPrev,
  onNext,
}: {
  currentIndex: string;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const { lang, isRtl } = useLanguage();
  const media = TOURNAMENT_COPY[lang].media;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="flex items-center gap-4">
      <Bdi className="font-meta-mono text-[var(--muted)]">
        {currentIndex} / 0{total}
      </Bdi>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label={media.prevVideo}
          className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
        >
          <PrevIcon className="w-4 h-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={media.nextVideo}
          className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
        >
          <NextIcon className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

export function VideoSlideStage({
  slide,
  direction,
  autoPlayNext,
  aspectClassName = 'aspect-video',
  onEnded,
  onProgressChange,
}: {
  slide: VideoSlide;
  direction: number;
  autoPlayNext: boolean;
  aspectClassName?: string;
  onEnded: () => void;
  onProgressChange: (ratio: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const { isRtl } = useLanguage();
  const slideDir = isRtl ? -direction : direction;

  return (
    <div className="relative overflow-hidden rounded-[var(--radius)]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slide.id}
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { opacity: 0, x: slideDir > 0 ? 36 : -36 }
          }
          animate={{ opacity: 1, x: 0 }}
          exit={
            prefersReduced
              ? { opacity: 1 }
              : { opacity: 0, x: slideDir > 0 ? -36 : 36 }
          }
          transition={{ duration: prefersReduced ? 0 : 0.36, ease: EML_EASE }}
        >
          <VideoPlayer
            src={slide.src}
            ariaLabel={slide.title}
            aspectClassName={aspectClassName}
            previewTime={slide.previewTime}
            autoPlayOnMount={autoPlayNext}
            badge={`${slide.index} · ${slide.title}`}
            onProgressChange={onProgressChange}
            onEnded={onEnded}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function VideoPlaylistRail({
  slides,
  activeIndex,
  progressMap,
  onSelect,
  className = 'grid grid-cols-1 sm:grid-cols-2 gap-3',
}: {
  slides: VideoSlide[];
  activeIndex: number;
  progressMap: Record<string, number>;
  onSelect: (index: number) => void;
  className?: string;
}) {
  const { lang } = useLanguage();
  const secondsUnit = TOURNAMENT_COPY[lang].media.secondsUnit;

  return (
    <div className={className}>
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        const progress = progressMap[slide.id] ?? 0;

        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelect(idx)}
            aria-pressed={isActive}
            className={clsx(
              'relative overflow-hidden rounded-[var(--radius)] border px-5 py-3.5 text-start transition-colors duration-200 cursor-pointer',
              isActive
                ? 'border-[var(--accent)] bg-[var(--ink)] text-[var(--paper)]'
                : 'border-[var(--line)] bg-[var(--ink)]/55 text-[var(--muted)] hover:border-[var(--paper)]/35 hover:text-[var(--paper)]',
            )}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <Bdi
                  className={clsx(
                    'font-meta-mono',
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]',
                  )}
                >
                  {slide.index}
                </Bdi>
                <span className="font-display font-bold text-[16px] md:text-[18px]">
                  {slide.title}
                </span>
              </div>

              <span className="font-meta-ar text-[12px] shrink-0 opacity-75">
                <Bdi>{slide.durationSeconds}</Bdi> {secondsUnit}
              </span>
            </div>

            <p className="mt-1 font-meta-ar text-[13px] opacity-70 ps-7">
              {slide.subtitle}
            </p>

            {/* Active / played hairline progress along bottom edge */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--line)]">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-150"
                style={{ width: isActive ? `${Math.max(progress * 100, 4)}%` : `${progress * 100}%` }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
