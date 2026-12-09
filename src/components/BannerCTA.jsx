import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function BannerCTA() {
  const { bannerCTA } = clientConfig;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-12 sm:mb-14">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {bannerCTA.heading}
          </h2>
        </div>

        <div className="relative rounded-2xl overflow-hidden min-h-[360px] sm:min-h-[440px] flex flex-col items-center justify-center text-center px-6 py-16">
          <img
            src={bannerCTA.backgroundImage}
            alt={bannerCTA.backgroundAlt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover scale-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-7">
            <p className="font-editorial text-2xl sm:text-4xl font-normal leading-[1.2] text-white">
              {bannerCTA.quote}
            </p>
            <a
              href={buildWhatsAppUrl(bannerCTA.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-white hover:bg-[#FAF9F6] text-[var(--color-text)]"
            >
              {bannerCTA.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
