import { motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const easeOut = [0.23, 1, 0.32, 1];

export function Hero() {
  const { hero } = clientConfig;

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between items-center text-center text-white overflow-hidden"
    >
      <img
        src={hero.backgroundImage}
        alt={hero.backgroundAlt}
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55"
      />

      <div className="h-20" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 my-auto pt-12">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeOut }}
          className="font-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.06] tracking-[-0.015em] text-white"
        >
          {hero.title}
        </motion.h1>
      </div>

      <div className="relative z-10 max-w-xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16 flex flex-col items-center gap-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: easeOut }}
          className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: easeOut }}
          className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
        >
          <a
            href={buildWhatsAppUrl(hero.primaryCta.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
          >
            {hero.primaryCta.label}
          </a>

          <a
            href={hero.secondaryCta.href}
            className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
