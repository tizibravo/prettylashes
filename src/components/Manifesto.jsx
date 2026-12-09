import { motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';

export function Manifesto() {
  const { manifesto } = clientConfig;

  return (
    <section id={manifesto.id} className="py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.18] tracking-[-0.01em] text-[var(--color-text)]">
          {manifesto.statement}
        </h2>

        <div className="mt-12 sm:mt-14 w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--color-surface)]">
          <img
            src={manifesto.image}
            alt={manifesto.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <p className="mt-8 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed max-w-lg">
          {manifesto.captionText}
        </p>
      </motion.div>
    </section>
  );
}
