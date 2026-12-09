import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';

export function FAQ() {
  const { faq } = clientConfig;
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id={faq.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {faq.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 items-start">
          {faq.items.slice(0, 10).map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-[var(--color-border)]">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  <span className="text-sm sm:text-base font-medium text-[var(--color-text)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-text-muted)] shrink-0 transition-transform duration-200 ease-out ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
