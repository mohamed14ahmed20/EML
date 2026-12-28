import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';
import { EML_EASE, TOURNAMENT_COPY } from '../data/tournament';
import { Bdi, MixedText } from './Bdi';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = TOURNAMENT_COPY[lang].hero;

  return (
    <section className="relative bg-[var(--ink)] overflow-hidden min-h-[clamp(560px,80vh,860px)] flex flex-col justify-between">
      {/* Full-bleed key photograph settling from scale 1.04 over 1.3s */}
      <div className="absolute inset-0 overflow-hidden -scale-x-100" aria-hidden="true">
        <motion.img
          src="/images/hero.jpg"
          alt=""
          initial={prefersReduced ? { scale: 1 } : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: prefersReduced ? 0 : 1.3, ease: EML_EASE }}
          className="w-full h-full object-cover object-center"
        />
        {/* Flat tonal veil without gradients */}
        <div className="absolute inset-0 bg-[#131417]/40" />
      </div>

      {/* Top start short line & tournament meta */}
      <div className="relative z-10 container-shell pt-[108px] md:pt-[124px]">
        <div className="max-w-[460px]">
          <p className="font-display font-medium text-[20px] md:text-[24px] leading-[1.45] text-[var(--paper)]">
            {copy.headline}
          </p>
          <p className="mt-3 font-meta-ar text-[var(--paper)]/75">
            <MixedText parts={copy.metaParts} />
          </p>
        </div>
      </div>

      {/* Signature wordmark across full width along bottom edge */}
      <div className="relative z-10 container-shell pt-16 pb-2 md:pb-3">
        <motion.h1
          initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: prefersReduced ? 0 : 1, ease: EML_EASE }}
          className="font-display font-black text-[var(--paper)] whitespace-nowrap select-none text-center leading-[0.84] w-full"
          style={{
            fontSize: 'clamp(110px, 33vw, 460px)',
            letterSpacing: 0,
          }}
        >
          <Bdi>EML</Bdi>
        </motion.h1>
      </div>
    </section>
  );
}
