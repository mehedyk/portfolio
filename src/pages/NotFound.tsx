import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FlaskConical, Mail } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Ghost } from '@/components/Ghost';
import { SmartCursor } from '@/components/SmartCursor';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { FilmBackdrop, SceneSwitcher, useScenes } from '@/components/FilmScene';
import { SITE } from '@/config/site';

/** 404: the footer's film scene, full screen, with a way home. */
const NotFound = () => {
  const { pathname } = useLocation();
  const { active, pick } = useScenes(2); // starts in "Deep Woods" — fitting for getting lost

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `404 — Page not found · ${SITE.name}`;
    // Tell search engines not to keep this URL (Netlify also answers it with a real 404 status).
    const meta = document.createElement('meta');
    meta.name = 'robots'; meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => { document.title = prevTitle; meta.remove(); };
  }, []);

  return (
    <main className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
      <FilmBackdrop active={active} load />

      <section id="not-found" className="flex min-h-[100svh] flex-col px-5 sm:px-8 md:px-12">
        <header className="flex items-center justify-between py-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Back to the home page" data-cursor-label="home">
            <Logo size={32} />
            <span className="font-heading text-lg">{SITE.shortName}<span className="text-white/60"> Kawser</span></span>
          </Link>
          <span className="liquid-glass rounded-full px-3 py-1 font-mono text-xs text-white/80">error 404</span>
        </header>

        <div className="mx-auto flex flex-1 max-w-4xl flex-col items-center justify-center text-center">
          <p className="liquid-glass max-w-full truncate rounded-full px-4 py-1.5 font-mono text-xs text-white/85 sm:text-sm">
            {pathname} · not found
          </p>
          <h1 className="mt-6 font-serif text-[clamp(6rem,22vw,15rem)] font-light italic leading-[0.85] tracking-tighter">
            404
          </h1>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight sm:text-5xl">This page drifted off.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Even the ghost couldn’t find it. The link may be old, or there’s a small typo in the address.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5" data-cursor-label="home">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Take me home
            </Link>
            <a href={SITE.researchUrl} target="_blank" rel="noopener noreferrer" className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <FlaskConical className="h-4 w-4" aria-hidden="true" /> Research site <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={`mailto:${SITE.email}`} className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <Mail className="h-4 w-4" aria-hidden="true" /> Report a broken link
            </a>
          </div>

          <div className="mt-10"><SceneSwitcher active={active} onPick={pick} label="Change the scene" /></div>
        </div>

        <footer className="py-6 text-center text-xs text-white/55">© {new Date().getFullYear()} {SITE.name}</footer>
      </section>

      <ErrorBoundary label="Ghost" fallback={null}>
        <Ghost open={false} whispers={['lost too?', 'boo.', 'home is up there ↖', 'poke me']} />
      </ErrorBoundary>
      <ErrorBoundary label="SmartCursor" fallback={null}><SmartCursor /></ErrorBoundary>
    </main>
  );
};

export default NotFound;
