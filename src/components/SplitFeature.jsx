import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function SplitFeature() {
  const { splitFeature } = clientConfig;

  return (
    <section className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {splitFeature.heading}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            {splitFeature.description}
          </p>
          <div className="mt-8">
            <a
              href={buildWhatsAppUrl(splitFeature.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
            >
              {splitFeature.ctaLabel}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="aspect-[4/3] sm:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[var(--color-surface)]">
            <img
              src={splitFeature.image}
              alt={splitFeature.imageAlt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
