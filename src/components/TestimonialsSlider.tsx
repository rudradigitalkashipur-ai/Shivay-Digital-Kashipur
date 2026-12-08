import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from 'lucide-react';
import type { ClientTestimonial } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';

interface TestimonialsSliderProps {
  testimonials: ClientTestimonial[];
  labels: {
    prev: string;
    next: string;
    pause: string;
    play: string;
    slideOf: string;
    openCaseStudy: string;
  };
}

export function TestimonialsSlider({ testimonials, labels }: TestimonialsSliderProps) {
  const { designTemplate } = usePreferences();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateViewport = () => {
      setIsDesktop(mediaQuery.matches);
    };
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  const visibleCount = designTemplate === 'editorial' ? 1 : isDesktop ? 2 : 1;
  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!isAutoPlaying || isPausedByInteraction || maxIndex === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      handleNext();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isPausedByInteraction, maxIndex, handleNext]);

  if (testimonials.length === 0) {
    return null;
  }

  const totalStops = maxIndex + 1;
  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalStops).padStart(2, '0');

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials slider"
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => setIsPausedByInteraction(false)}
      onFocusCapture={() => setIsPausedByInteraction(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPausedByInteraction(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        }
      }}
      className="space-y-6"
    >
      {/* Slider Viewport */}
      <div
        className="overflow-hidden -mx-3"
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          pointerStartX.current = e.clientX;
          pointerStartY.current = e.clientY;
        }}
        onPointerUp={(e) => {
          if (pointerStartX.current === null || pointerStartY.current === null) return;
          const deltaX = e.clientX - pointerStartX.current;
          const deltaY = e.clientY - pointerStartY.current;
          pointerStartX.current = null;
          pointerStartY.current = null;

          if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX < 0) {
              handleNext();
            } else {
              handlePrev();
            }
          }
        }}
      >
        <div
          className="flex transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
          }}
        >
          {testimonials.map((item, idx) => {
            const isVisible = idx >= currentIndex && idx < currentIndex + visibleCount;
            const slideNum = String(idx + 1).padStart(2, '0');

            if (designTemplate === 'editorial') {
              return (
                <div
                  key={item.id}
                  aria-hidden={!isVisible}
                  className="shrink-0 px-3"
                  style={{ width: '100%' }}
                >
                  <article className="h-full bg-white dark:bg-[#131720] border border-neutral-200 dark:border-[#2A3142] rounded-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center select-none">
                    <div className="lg:col-span-8 space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#9CA3AF]">
                          <span className="font-mono tabular-nums text-accent-ink font-semibold">
                            {slideNum}
                          </span>
                          {item.serviceArea && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.serviceArea}</span>
                            </>
                          )}
                          {item.location && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.location}</span>
                            </>
                          )}
                        </div>
                        <Quote className="w-5 h-5 text-accent-ink/50 shrink-0" aria-hidden="true" />
                      </div>

                      <blockquote>
                        <p className="font-display italic text-xl sm:text-2xl text-[#0A0A0A] dark:text-[#F5F5F5] leading-relaxed">
                          “{item.quote}”
                        </p>
                      </blockquote>
                    </div>

                    <footer className="lg:col-span-4 lg:pl-8 lg:border-l border-neutral-200 dark:border-[#2A3142] flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs text-neutral-500 dark:text-[#9CA3AF]">
                          {item.role}, {item.company}
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                          {item.author}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-neutral-200 dark:border-[#2A3142] space-y-4">
                        <p className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-accent-ink">
                          {item.outcome}
                        </p>

                        {item.relatedProjectId && (
                          <button
                            type="button"
                            tabIndex={isVisible ? 0 : -1}
                            onClick={() =>
                              navigateTo({ page: 'project', projectId: item.relatedProjectId! })
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {labels.openCaseStudy}
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </footer>
                  </article>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                aria-hidden={!isVisible}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article
                  className={`h-full rounded-card p-6 sm:p-8 flex flex-col justify-between select-none ${
                    designTemplate === 'swiss'
                      ? 'bg-white dark:bg-[#0D0D10] border border-neutral-300 dark:border-[#333338]'
                      : 'bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        {designTemplate === 'swiss' && (
                          <>
                            <span className="font-mono tabular-nums font-semibold text-accent-ink">
                              {slideNum}
                            </span>
                            <span aria-hidden="true">/</span>
                          </>
                        )}
                        {item.serviceArea && <span>{item.serviceArea}</span>}
                        {item.serviceArea && item.location && <span aria-hidden="true">·</span>}
                        {item.location && <span>{item.location}</span>}
                      </div>
                      <Quote className="w-5 h-5 text-accent-ink/45 shrink-0" aria-hidden="true" />
                    </div>

                    <blockquote className="mt-5">
                      <p className="text-base sm:text-lg text-[#0A0A0A] dark:text-[#F5F5F5] leading-relaxed">
                        “{item.quote}”
                      </p>
                    </blockquote>
                  </div>

                  <footer className="mt-7 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-4">
                    <p className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-accent-ink">
                      {item.outcome}
                    </p>

                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-[#F5F5F5] truncate">
                          {item.author}
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-[#A3A3A3] truncate">
                          {item.role}, {item.company}
                        </p>
                      </div>

                      {item.relatedProjectId && (
                        <button
                          type="button"
                          tabIndex={isVisible ? 0 : -1}
                          onClick={() =>
                            navigateTo({ page: 'project', projectId: item.relatedProjectId! })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {labels.openCaseStudy}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </footer>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slider Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        {/* Progress Indicators */}
        <div
          role="tablist"
          aria-label="Select testimonial slide"
          className="flex items-center gap-1.5"
        >
          {Array.from({ length: totalStops }).map((_, index) => {
            const active = index === currentIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${labels.slideOf} ${index + 1} / ${totalStops}`}
                onClick={() => setCurrentIndex(index)}
                className="group py-3 px-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
              >
                <span
                  className={`block h-1.5 transition-all duration-200 ${
                    designTemplate === 'swiss' ? 'rounded-none' : 'rounded-full'
                  } ${
                    active
                      ? 'w-8 bg-accent'
                      : 'w-3 bg-neutral-300 dark:bg-[#3A3A3A] group-hover:bg-neutral-500 dark:group-hover:bg-[#666666]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Counter + Auto-Play + Prev/Next Controls */}
        <div className="flex items-center gap-3">
          <span
            aria-live="polite"
            className="font-mono tabular-nums text-xs font-medium text-neutral-600 dark:text-[#A3A3A3] pr-1"
          >
            {formattedCurrent} / {formattedTotal}
          </span>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? labels.pause : labels.play}
            aria-pressed={!isAutoPlaying}
            className="inline-flex items-center justify-center w-11 h-11 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#161616] text-[#0A0A0A] dark:text-[#F5F5F5] hover:border-accent transition-colors duration-150 cursor-pointer"
          >
            {isAutoPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label={labels.prev}
            className="inline-flex items-center justify-center w-11 h-11 rounded-control border border-neutral-300 dark:border-[#3A3A3A] bg-white dark:bg-[#161616] text-[#0A0A0A] dark:text-[#F5F5F5] hover:border-accent transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={labels.next}
            className="inline-flex items-center justify-center w-11 h-11 rounded-control bg-accent hover:bg-accent-hover text-on-accent transition-colors duration-150 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
