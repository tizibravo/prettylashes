import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { clientConfig } from '../config/clientConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleLinks = clientConfig.navigation.filter(
    (item) => !item.requiresFlag || clientConfig.sectionsEnabled[item.requiresFlag]
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[var(--color-border)] text-[var(--color-text)]'
          : 'bg-transparent border-b border-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2.5 text-lg font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-6 h-6 text-xl leading-none"
          >
            ✳
          </span>
          <span className="font-editorial text-2xl font-medium">
            {clientConfig.brand.name}
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-8">
          {visibleLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wide transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] ${
                scrolled ? 'text-[var(--color-text)]' : 'text-white/95'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl(clientConfig.hero.primaryCta.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white shadow-xs"
          >
            {clientConfig.hero.primaryCta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors hover:bg-black/5"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden bg-[var(--color-bg)] text-[var(--color-text)] border-b border-[var(--color-border)] px-5 pt-4 pb-8"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-[var(--color-border)]">
              {visibleLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 text-lg font-editorial font-medium flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">→</span>
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(clientConfig.hero.primaryCta.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-tactile w-full inline-flex items-center justify-center py-3.5 px-6 rounded-lg text-xs font-medium uppercase tracking-[0.12em] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white"
              >
                {clientConfig.hero.primaryCta.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
