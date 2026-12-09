import { clientConfig } from '../config/clientConfig';

export function Pillars() {
  const { pillars } = clientConfig;

  return (
    <section
      id={pillars.id}
      className="py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--color-border)]/60"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mx-auto text-center mb-14 sm:mb-16">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-[-0.01em]">
            {pillars.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {pillars.items.map((pillar) => (
            <article
              key={pillar.badge}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--color-surface)] flex flex-col justify-between p-5 sm:p-6"
            >
              <img
                src={pillar.image}
                alt={pillar.alt}
                loading="lazy"
                className="photo-zoom absolute inset-0 w-full h-full object-cover"
              />

              <div className="relative z-10">
                <span className="inline-block px-3.5 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.12em] bg-white/85 backdrop-blur-md text-[var(--color-text)]">
                  {pillar.badge}
                </span>
              </div>

              <div className="relative z-10 bg-[var(--color-bg)]/95 backdrop-blur-sm rounded-xl p-5 text-center shadow-xs">
                <h3 className="font-sans text-base sm:text-[17px] font-medium leading-snug text-[var(--color-text)]">
                  {pillar.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
