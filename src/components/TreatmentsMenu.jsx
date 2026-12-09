import { ArrowUpRight } from 'lucide-react';
import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function TreatmentsMenu() {
  if (!clientConfig.sectionsEnabled.pricingMenu) return null;

  const { treatmentsMenu } = clientConfig;

  return (
    <section
      id={treatmentsMenu.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {treatmentsMenu.heading}
          </h2>
          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(treatmentsMenu.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center px-6 py-3 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
            >
              {treatmentsMenu.ctaLabel}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
          {treatmentsMenu.items.map((item) => {
            const message = `Hola Aura Estética, quiero consultar por el tratamiento "${item.name}" (${item.tag}).`;
            return (
              <a
                key={item.number}
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-5 border-b border-[var(--color-border)] flex items-baseline justify-between gap-4 transition-colors hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="text-xs font-medium tracking-[0.12em] text-[var(--color-text-muted)] shrink-0">
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans text-base sm:text-[17px] font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent-hover)] transition-colors truncate">
                      {item.name}
                    </h3>
                    {item.subtitle && (
                      <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-sans text-sm sm:text-base font-medium text-[var(--color-text)]">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-text-muted)] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
