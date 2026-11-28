import { useEffect, useState } from 'react';
import { useThemeStore, themes } from '@/stores/themeStore';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Timeline } from '@/components/sections/Timeline';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Research } from '@/components/sections/Research';
import { Services } from '@/components/sections/Services';
import { Blog } from '@/components/sections/Blog';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { CommandPalette } from '@/components/CommandPalette';
import { Footer } from '@/components/Footer';
import { EasterEgg } from '@/components/EasterEgg';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Preloader } from '@/components/Preloader';
import { SmartCursor } from '@/components/SmartCursor';
import { CliTheme } from '@/components/CliTheme';
import { ChatAssistant } from '@/components/ChatAssistant';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useContent } from '@/hooks/useContent';

const Index = () => {
  const { theme } = useThemeStore();
  // The intro plays once per browser session, and never for people who ask for reduced motion.
  const [isLoading, setIsLoading] = useState(() => {
    try {
      const seen = sessionStorage.getItem('intro-seen') === '1';
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !seen && !reduced;
    } catch {
      return false;
    }
  });

  // Empty sections are hidden instead of showing "coming soon" boxes.
  const hasPosts = !!useContent('posts').data?.length;
  const hasQuotes = !!useContent('testimonials').data?.length;

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
      try { sessionStorage.setItem('intro-seen', '1'); } catch { /* private mode: fine */ }
    }, 2400);
    return () => clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    const themeClass = themes.find(t => t.id === theme)?.class || '';
    themes.forEach(t => {
      if (t.class) document.documentElement.classList.remove(t.class);
    });
    if (themeClass) document.documentElement.classList.add(themeClass);
  }, [theme]);

  const isCli = theme === 'cli';

  return (
    <>
      <Preloader isLoading={isLoading} />

      {isCli ? (
        /* ── CLI Theme: full terminal takeover ── */
        <div className="h-screen w-screen overflow-hidden">
          <CliTheme />
          <CommandPalette />
          <EasterEgg />
          <ErrorBoundary label="ChatAssistant" fallback={null}><ChatAssistant /></ErrorBoundary>
        </div>
      ) : (
        <div className="min-h-screen bg-background text-foreground">
          <ScrollProgress />
          <Navigation />
          <main>
            <Hero />
            <About />
            <Timeline />
            <Skills />
            <Projects />
            <Research />
            <Services />
            {hasPosts && <Blog />}
            {hasQuotes && <Testimonials />}
            <Contact />
          </main>
          <Footer />
          <CommandPalette />
          <EasterEgg />
          <ErrorBoundary label="SmartCursor" fallback={null}><SmartCursor /></ErrorBoundary>
          <ErrorBoundary label="ChatAssistant" fallback={null}><ChatAssistant /></ErrorBoundary>
        </div>
      )}
    </>
  );
};

export default Index;
