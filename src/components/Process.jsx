import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Process() {
  const { process } = clientConfig;

  return (
    <section
      id={process.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {process.heading}
          </h2>
          <div className="mt-7">
            <a
              href={buildWhatsAppUrl(process.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
            >
              {process.ctaLabel}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--color-border)]">
          {process.steps.map((step, index) => (
            <div
              key={step.number}
              className={index === 0 ? 'pb-10 sm:pb-12' : 'py-10 sm:py-12'}
            >
              <span className="block text-xs font-medium tracking-[0.14em] text-[var(--color-text-muted)]">
                {step.number}
              </span>
              <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-normal text-[var(--color-text)]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed max-w-xl">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
