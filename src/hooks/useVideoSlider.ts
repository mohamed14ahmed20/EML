import { useState } from 'react';

export interface VideoSlide {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  durationSeconds: number;
  src: string;
  previewTime: number;
}

export function useVideoSlider(slides: VideoSlide[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  const currentSlide = slides[activeIndex];

  const goToSlide = (nextIdx: number, shouldPlay = false) => {
    if (nextIdx === activeIndex && !shouldPlay) return;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setAutoPlayNext(shouldPlay);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIdx, false);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % slides.length;
    goToSlide(nextIdx, false);
  };

  const handleVideoEnded = () => {
    if (activeIndex < slides.length - 1) {
      goToSlide(activeIndex + 1, true);
    }
  };

  const updateProgress = (slideId: string, ratio: number) => {
    setProgressMap((prev) => ({ ...prev, [slideId]: ratio }));
  };

  return {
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
  };
}
