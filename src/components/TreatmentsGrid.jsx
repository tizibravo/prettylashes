import { motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function TreatmentsGrid() {
  const { treatmentsGrid } = clientConfig;

  return (
    <section
      id={treatmentsGrid.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {treatmentsGrid.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {treatmentsGrid.items.map((item, idx) => (
            <motion.a
              key={item.title}
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="group card-lift block text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] rounded-2xl"
            >
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="photo-zoom w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-4 font-sans text-base sm:text-[17px] font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent-hover)] transition-colors">
                {item.title}
              </h3>
            </motion.a>
          ))}
        </div>

        <div className="mt-12 sm:mt-14 flex justify-center">
          <a
            href={buildWhatsAppUrl(clientConfig.brand.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
          >
            {treatmentsGrid.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
