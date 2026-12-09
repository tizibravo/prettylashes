import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const { footer, brand } = clientConfig;
  const { closingBanner } = footer;

  const visibleLinks = clientConfig.navigation.filter(
    (item) => !item.requiresFlag || clientConfig.sectionsEnabled[item.requiresFlag]
  );

  return (
    <footer className="pt-10 pb-12 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden min-h-[340px] sm:min-h-[400px] flex flex-col items-center justify-center text-center px-6 py-16">
          <img
            src={closingBanner.backgroundImage}
            alt={closingBanner.backgroundAlt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <span aria-hidden="true" className="text-white/90 text-xl mb-3">
              ✳
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-white leading-[1.1]">
              {closingBanner.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
              {closingBanner.subtitle}
            </p>
            <div className="mt-7">
              <a
                href={buildWhatsAppUrl(closingBanner.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-white hover:bg-[#FAF9F6] text-[var(--color-text)]"
              >
                {closingBanner.ctaLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--color-border)]">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl sm:text-3xl font-normal leading-snug max-w-xs">
              {footer.description}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)] mb-4">
              Navegación
            </p>
            <ul className="space-y-2.5 text-sm">
              {visibleLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:opacity-70 transition-opacity">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)] mb-4">
              Ubicación y horarios
            </p>
            <div className="space-y-2.5 text-sm text-[var(--color-text)]">
              <a
                href={brand.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:underline"
              >
                {brand.address}
              </a>
              {brand.hours.map((h) => (
                <p key={h.days} className="text-[var(--color-text-muted)]">
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)] mb-4">
              Contacto
            </p>
            <ul className="space-y-2.5 text-sm">
              {brand.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">✳</span>
            <span className="font-editorial text-base text-[var(--color-text)]">
              {brand.name}
            </span>
          </div>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
