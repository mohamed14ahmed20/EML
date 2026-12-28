import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import clsx from 'clsx';
import { useLanguage } from '../hooks/useLanguage';
import { EML_EASE, TOURNAMENT_COPY, type CategoryItem } from '../data/tournament';
import { Bdi } from './Bdi';
import { SectionLabel } from './SectionLabel';

function CategoryAgeText({ item }: { item: CategoryItem }) {
  const { prefix, num1, mid, num2, suffix } = item.ageRangeParts;
  return (
    <>
      {prefix}
      {num1 && <Bdi>{num1}</Bdi>}
      {mid}
      {num2 && <Bdi>{num2}</Bdi>}
      {suffix}
    </>
  );
}

export function CategoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].categories;
  const active = copy.items[activeIndex];

  return (
    <section id="categories" className="bg-[var(--ink)] section-pad">
      <div className="container-shell">
        <div className="mb-10 md:mb-14">
          <SectionLabel index="01" label={copy.label} tone="dark" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Start column: 4 age categories listed large */}
          <div className="md:col-span-7 lg:col-span-7 border-t border-[var(--line)]">
            {copy.items.map((cat, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  className={clsx(
                    'group py-6 md:py-7 border-b border-[var(--line)] cursor-pointer outline-none transition-colors duration-200',
                    isActive ? 'text-[var(--paper)]' : 'text-[var(--muted)] hover:text-[var(--paper)]',
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <Bdi
                          className={clsx(
                            'font-meta-mono transition-colors duration-200',
                            isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]',
                          )}
                        >
                          0{idx + 1}
                        </Bdi>
                        <h2 className="font-display font-bold text-[26px] md:text-[34px] lg:text-[40px] leading-[1.2]">
                          {cat.title}
                        </h2>
                      </div>
                      <p
                        className={clsx(
                          'mt-2 font-body transition-colors duration-200',
                          isActive ? 'text-[var(--paper)]/90' : 'text-[var(--muted)]',
                        )}
                      >
                        {cat.tagline}
                      </p>
                      {/* Mobile-only age range & thumbnail per row */}
                      <p className="mt-2 md:hidden font-meta-ar text-[var(--accent)]">
                        <CategoryAgeText item={cat} />
                      </p>
                    </div>

                    {/* Mobile under 768px: small thumbnail per row */}
                    <div className="md:hidden shrink-0 w-24 h-20 overflow-hidden rounded-[var(--radius)] bg-[var(--surface)]">
                      <img
                        src={cat.image}
                        alt={cat.imageAlt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* End column: Desktop & Tablet image swap + age range meta */}
          <div className="hidden md:block md:col-span-5 lg:col-span-5 md:sticky md:top-[104px]">
            <div className="relative aspect-[4/3] w-full md:max-w-[340px] lg:max-w-none ms-auto overflow-hidden rounded-[var(--radius)] bg-[var(--surface)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.imageAlt}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2, ease: EML_EASE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-3">
              <span className="font-meta-ar text-[var(--paper)]">
                <CategoryAgeText item={active} />
              </span>
              <Bdi className="font-meta-mono text-[var(--accent)]">
                0{activeIndex + 1} / 04
              </Bdi>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
