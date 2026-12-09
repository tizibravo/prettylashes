import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';

export function Testimonials() {
  if (!clientConfig.sectionsEnabled.testimonials) return null;

  const { testimonials } = clientConfig;
  const [index, setIndex] = useState(0);
  const total = testimonials.items.length;
  const current = testimonials.items[index];

  const handlePrev = () => setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const handleNext = () => setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

  return (
    <section
      id={testimonials.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {testimonials.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="md:col-span-5">
            <div className="aspect-square w-full max-w-md mx-auto rounded-2xl overflow-hidden bg-[var(--color-surface)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.author}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal leading-[1.45] text-[var(--color-text)]"
              >
                “{current.quote}”
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-10 pt-6 border-t border-[var(--color-border)] flex items-center justify-between gap-4">
              <div>
                <p className="text-sm sm:text-base font-medium text-[var(--color-text)]">
                  {current.author}
                </p>
                <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                  {current.service}
                </p>
              </div>

              {total > 1 && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Testimonio anterior"
                    className="btn-tactile w-11 h-11 rounded-full border border-[var(--color-border)] hover:border-[var(--color-accent)] flex items-center justify-center text-[var(--color-text)]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Siguiente testimonio"
                    className="btn-tactile w-11 h-11 rounded-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
