import { useEffect } from 'react';
import Lenis from 'lenis';
import { clientConfig } from './config/clientConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { TreatmentsGrid } from './components/TreatmentsGrid';
import { Process } from './components/Process';
import { Pillars } from './components/Pillars';
import { Metrics } from './components/Metrics';
import { BannerCTA } from './components/BannerCTA';
import { SplitFeature } from './components/SplitFeature';
import { TreatmentsMenu } from './components/TreatmentsMenu';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(clientConfig.brand.theme).forEach(([token, value]) => {
      root.style.setProperty(token, value);
    });
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!mediaQuery.matches || prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Manifesto />
        <TreatmentsGrid />
        <Process />
        <Pillars />
        <Metrics />
        <BannerCTA />
        <SplitFeature />
        <TreatmentsMenu />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
