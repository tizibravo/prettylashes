import { clientConfig } from '../config/clientConfig';

export function Metrics() {
  if (!clientConfig.sectionsEnabled.metrics) return null;

  const { metrics } = clientConfig;

  return (
    <section
      aria-label="Indicadores del centro"
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-20">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {metrics.heading}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[var(--color-border)]">
          {metrics.items.slice(0, 5).map((item) => (
            <div
              key={item.number}
              className="pt-6 pb-8 px-4 sm:px-6 border-l border-[var(--color-border)] flex flex-col justify-between min-h-[210px] sm:min-h-[280px]"
            >
              <span className="text-xs font-medium tracking-[0.12em] text-[var(--color-text-muted)]">
                {item.number}
              </span>

              <div className="mt-12">
                <p className="font-sans text-3xl sm:text-4xl font-medium tracking-tight text-[var(--color-text)]">
                  {item.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[var(--color-text-muted)]">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
