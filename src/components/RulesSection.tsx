import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';
import { EML_EASE, TOURNAMENT_COPY, type RuleItem } from '../data/tournament';
import { MixedText } from './Bdi';
import { SectionLabel } from './SectionLabel';

export function RulesSection() {
  const [hoveredRule, setHoveredRule] = useState<RuleItem | null>(null);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].rules;
  const navLogoAlt = TOURNAMENT_COPY[lang].nav.logoAlt;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const offsetX = e.clientX > window.innerWidth - 240 ? -210 : 28;
    const offsetY = -88;
    rawX.set(e.clientX + offsetX);
    rawY.set(Math.max(84, Math.min(window.innerHeight - 200, e.clientY + offsetY)));
  };

  return (
    <section id="rules" className="bg-[var(--ink)] py-4">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredRule(null)}
        className="mx-[16px] rounded-[var(--panel-radius)] bg-[var(--paper)] text-[var(--ink)] section-pad relative overflow-hidden"
      >
        <div className="container-shell">
          <div className="mb-10 md:mb-14 flex items-center justify-between gap-4">
            <SectionLabel index="03" label={copy.label} tone="light" />
            <img
              src="/images/eml-logo.png"
              alt={navLogoAlt}
              className="h-[40px] md:h-[48px] w-auto block"
            />
          </div>

          <div className="border-t border-[var(--line-dark)]">
            {copy.items.map((rule) => (
              <div
                key={rule.id}
                onMouseEnter={() => setHoveredRule(rule)}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 py-5 border-b border-[var(--line-dark)] transition-colors duration-200 hover:bg-[var(--ink)]/[0.03] px-2 -mx-2 rounded-[var(--radius)]"
              >
                <span className="font-display font-medium text-[18px] md:text-[20px] text-[var(--ink)]">
                  {rule.name}
                </span>
                <span className="font-body font-normal text-[16px] md:text-[18px] text-[var(--ink)]/80">
                  <MixedText parts={rule.valueParts} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop-only soft-spring cursor preview photo (no drop shadow) */}
        <AnimatePresence>
          {hoveredRule && (
            <motion.div
              key="rules-cursor-photo"
              aria-hidden="true"
              style={{
                x: prefersReduced ? rawX : springX,
                y: prefersReduced ? rawY : springY,
                left: 0,
                top: 0,
              }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: prefersReduced ? 0 : 0.18, ease: EML_EASE }}
              className="hidden md:block fixed z-30 pointer-events-none w-[176px] h-[176px] rounded-[var(--radius)] overflow-hidden border border-[var(--ink)]/20 bg-[var(--surface)]"
            >
              <img
                src={hoveredRule.image}
                alt={hoveredRule.imageAlt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
