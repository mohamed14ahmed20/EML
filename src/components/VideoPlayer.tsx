import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useLanguage } from '../hooks/useLanguage';
import { TOURNAMENT_COPY } from '../data/tournament';

interface VideoPlayerProps {
  src: string;
  ariaLabel: string;
  aspectClassName?: string;
  previewTime?: number;
  autoPlayOnMount?: boolean;
  onEnded?: () => void;
  onProgressChange?: (progress: number) => void;
  badge?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoPlayer({
  src,
  ariaLabel,
  aspectClassName = 'aspect-video',
  previewTime = 0.5,
  autoPlayOnMount = false,
  onEnded,
  onProgressChange,
  badge,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const { lang } = useLanguage();
  const media = TOURNAMENT_COPY[lang].media;

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(autoPlayOnMount);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);

  const srcWithPreview = !autoPlayOnMount && previewTime > 0 ? `${src}#t=${previewTime}` : src;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setCurrentTime(0);
    setBuffered(0);
    setHasStarted(autoPlayOnMount);

    if (autoPlayOnMount) {
      const attemptPlay = () => {
        if (video.currentTime > 0.25) {
          video.currentTime = 0;
        }
        video.play().catch(() => {
          setIsPlaying(false);
        });
      };
      if (video.readyState >= 2) {
        attemptPlay();
      } else {
        video.addEventListener('canplay', attemptPlay, { once: true });
        return () => video.removeEventListener('canplay', attemptPlay);
      }
    }
  }, [src, autoPlayOnMount]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (!hasStarted && previewTime > 0 && Math.abs(video.currentTime - previewTime) < 1) {
        video.currentTime = 0;
      }
      setHasStarted(true);
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [hasStarted, previewTime]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement === container) {
      document.exitFullscreen().catch(() => {});
    } else {
      container.requestFullscreen().catch(() => {});
    }
  }, []);

  const seekToClientX = useCallback(
    (clientX: number) => {
      const video = videoRef.current;
      const bar = progressBarRef.current;
      if (!video || !bar || !duration) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const nextTime = ratio * duration;
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
      setHasStarted(true);
      onProgressChange?.(ratio);
    },
    [duration, onProgressChange],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsSeeking(true);
    seekToClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSeeking) return;
    seekToClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsSeeking(false);
  };

  const progressRatio = hasStarted && duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const bufferedRatio = hasStarted && duration > 0 ? Math.min(1, buffered / duration) : 0;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key.toLowerCase() === 'k') {
          e.preventDefault();
          togglePlay();
        } else if (e.key.toLowerCase() === 'm') {
          e.preventDefault();
          toggleMute();
        } else if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          toggleFullscreen();
        }
      }}
      className={clsx(
        'group relative w-full overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--ink)] outline-none focus-visible:border-[var(--accent)] select-none',
        isFullscreen ? 'h-screen w-screen rounded-none border-0 flex flex-col justify-center' : aspectClassName,
      )}
    >
      <video
        ref={videoRef}
        src={srcWithPreview}
        playsInline
        preload="metadata"
        aria-label={ariaLabel}
        onClick={togglePlay}
        onPlay={() => {
          setIsPlaying(true);
          setHasStarted(true);
        }}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (Number.isFinite(v.duration)) setDuration(v.duration);
        }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setCurrentTime(v.currentTime);
          if (v.duration > 0) {
            onProgressChange?.(Math.min(1, v.currentTime / v.duration));
          }
          if (v.buffered.length > 0) {
            setBuffered(v.buffered.end(v.buffered.length - 1));
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          onProgressChange?.(1);
          onEnded?.();
        }}
        className="w-full h-full object-cover block cursor-pointer"
      />

      {/* Top editorial badge (when provided) */}
      {badge && (
        <div className="pointer-events-none absolute top-3 start-3 z-10 rounded-full bg-[var(--ink)]/90 border border-[var(--line)] px-3 py-1 font-meta-ar text-[12px] text-[var(--paper)]">
          {badge}
        </div>
      )}

      {/* Center play trigger when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={media.playVideo}
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#131417]/25 transition-colors duration-200 hover:bg-[#131417]/35 cursor-pointer"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[var(--accent)] text-[var(--on-accent)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor" aria-hidden="true">
              <path d="M3 2.5L20 12L3 21.5V2.5Z" />
            </svg>
          </span>
        </button>
      )}

      {/* Bottom control bar */}
      <div
        className={clsx(
          'absolute inset-x-0 bottom-0 z-20 bg-[var(--ink)] border-t border-[var(--line)] px-3 md:px-4 pt-2 pb-2.5 transition-opacity duration-200',
          isPlaying ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100' : 'opacity-100',
        )}
      >
        {/* Scrubbing progress bar */}
        <div
          ref={progressBarRef}
          dir="ltr"
          role="slider"
          aria-label={media.seekBar}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative h-3 flex items-center cursor-pointer touch-none mb-1.5"
        >
          <div className="relative w-full h-1 rounded-full bg-[var(--paper)]/20 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[var(--paper)]/35"
              style={{ width: `${bufferedRatio * 100}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 bg-[var(--accent)]"
              style={{ width: `${progressRatio * 100}%` }}
            />
          </div>
        </div>

        {/* Controls row */}
        <div dir="ltr" className="flex items-center justify-between gap-3 text-[var(--paper)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? media.pause : media.play}
              className="w-7 h-7 flex items-center justify-center rounded text-[var(--paper)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <rect x="2" y="1.5" width="3.5" height="11" rx="0.75" />
                  <rect x="8.5" y="1.5" width="3.5" height="11" rx="0.75" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M2.5 1.5L12.5 7L2.5 12.5V1.5Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? media.unmute : media.mute}
              className="w-7 h-7 flex items-center justify-center rounded text-[var(--paper)]/85 hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {isMuted ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2.5 6H5.5L9.5 2.5V13.5L5.5 10H2.5V6Z" strokeLinejoin="round" />
                  <path d="M12 5.5L14.5 10.5M14.5 5.5L12 10.5" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2.5 6H5.5L9.5 2.5V13.5L5.5 10H2.5V6Z" strokeLinejoin="round" />
                  <path d="M11.8 5.3C12.6 6.1 13 7 13 8C13 9 12.6 9.9 11.8 10.7" strokeLinecap="round" />
                </svg>
              )}
            </button>

            <span className="font-meta-mono text-[11px] text-[var(--paper)]/80">
              {formatTime(hasStarted ? currentTime : 0)} / {formatTime(duration)}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? media.exitFullscreen : media.fullscreen}
            className="w-7 h-7 flex items-center justify-center rounded text-[var(--paper)]/85 hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 2.5V6H2.5M10 2.5V6H13.5M6 13.5V10H2.5M10 13.5V10H13.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10V13.5H6M13.5 10V13.5H10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
