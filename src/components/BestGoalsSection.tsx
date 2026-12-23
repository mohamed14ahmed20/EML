import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { EML_EASE } from '../data/tournament';
import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';
import { VideoPlayer } from './VideoPlayer';

interface GoalSlide {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  src: string;
  previewTime: number;
}

const GOAL_SLIDES: GoalSlide[] = [
  {
    id: 'goals-1',
    index: '01',
    title: 'أجمل أهداف البطولة',
    subtitle: 'لقطات من الملاعب',
    durationLabel: '31 ثانية',
    src: '/video/EML%20GOALS.mp4',
    previewTime: 0.5,
  },
  {
    id: 'goals-2',
    index: '02',
    title: 'حماس المنافسة والأهداف',
    subtitle: 'من قلب الماتشات',
    durationLabel: '31 ثانية',
    src: '/video/EML%20ADV2.mp4',
    previewTime: 2.0,
  },
];

export function BestGoalsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const prefersReduced = useReducedMotion();

  const currentSlide = GOAL_SLIDES[activeIndex];

  const goToSlide = (nextIdx: number, shouldPlay = false) => {
    if (nextIdx === activeIndex && !shouldPlay) return;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setAutoPlayNext(shouldPlay);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + GOAL_SLIDES.length) % GOAL_SLIDES.length;
    goToSlide(prevIdx, false);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % GOAL_SLIDES.length;
    goToSlide(nextIdx, false);
  };

  const handleVideoEnded = () => {
    // When the first video ends, advance directly to the second video and start playing
    if (activeIndex < GOAL_SLIDES.length - 1) {
      goToSlide(activeIndex + 1, true);
    }
  };

  return (
    <section id="goals" className="bg-[var(--surface)] section-pad">
      <div className="container-shell">
        {/* Header & slider arrows */}
        <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <SectionLabel index="005" label="أجمل الأهداف" tone="dark" />
            <h2 className="mt-4 font-display font-bold text-[28px] md:text-[38px] leading-[1.2] text-[var(--paper)]">
              أجمل أهداف البطولة.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Bdi className="font-meta-mono text-[var(--muted)]">
              {currentSlide.index} / 0{GOAL_SLIDES.length}
            </Bdi>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="الفيديو السابق"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="الفيديو التالي"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Main 16:9 Video Slider Viewport */}
        <div className="relative overflow-hidden rounded-[var(--radius)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction > 0 ? -36 : 36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction > 0 ? 36 : -36 }
              }
              transition={{ duration: prefersReduced ? 0 : 0.36, ease: EML_EASE }}
            >
              <VideoPlayer
                src={currentSlide.src}
                ariaLabel={currentSlide.title}
                previewTime={currentSlide.previewTime}
                autoPlayOnMount={autoPlayNext}
                badge={`${currentSlide.index} · ${currentSlide.title}`}
                onProgressChange={(ratio) =>
                  setProgressMap((prev) => ({ ...prev, [currentSlide.id]: ratio }))
                }
                onEnded={handleVideoEnded}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Cohesive 2-Video Playlist Rail beneath the stage */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {GOAL_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const progress = progressMap[slide.id] ?? 0;

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx, true)}
                aria-pressed={isActive}
                className={clsx(
                  'relative overflow-hidden rounded-[var(--radius)] border px-5 py-4 text-start transition-colors duration-200 cursor-pointer',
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
                    <span className="font-display font-bold text-[17px] md:text-[19px]">
                      {slide.title}
                    </span>
                  </div>

                  <span className="font-meta-ar text-[12px] shrink-0 opacity-75">
                    <Bdi>{slide.durationLabel.split(' ')[0]}</Bdi>{' '}
                    {slide.durationLabel.split(' ').slice(1).join(' ')}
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
      </div>
    </section>
  );
}
