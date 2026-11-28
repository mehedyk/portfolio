import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, Mail, FileDown, FlaskConical } from 'lucide-react';
import { SiGithub, SiCodeforces, SiLeetcode } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import { Logo } from '@/components/Logo';
import { useTranslation } from '@/hooks/useTranslation';
import { SITE } from '@/config/site';
import { FilmBackdrop, SceneSwitcher, useScenes } from '@/components/FilmScene';

/** The closing scene: a full-height film footer. The videos only load when the footer gets close. */
const QUICK = [
  { id: 'about', key: 'nav.about' }, { id: 'research', key: 'nav.research' },
  { id: 'projects', key: 'nav.projects' }, { id: 'contact', key: 'nav.contact' },
];
const SOCIAL = [
  { href: SITE.social.github, label: 'GitHub', Icon: SiGithub },
  { href: SITE.social.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: SITE.social.codeforces, label: 'Codeforces', Icon: SiCodeforces },
  { href: SITE.social.leetcode, label: 'LeetCode', Icon: SiLeetcode },
];

export const Footer = () => {
  const { t } = useTranslation();
  const { active, pick } = useScenes();
  const [ref, near] = useInView({ triggerOnce: true, rootMargin: '400px' });
  const year = new Date().getFullYear();

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer id="footer" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
      <FilmBackdrop active={active} load={near} />

      <div className="flex min-h-[100svh] flex-col px-5 pt-28 sm:px-8 md:px-12">
        {/* Closing line */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="liquid-glass rounded-full px-4 py-1.5 font-mono text-xs text-white/85 sm:text-sm">{t('footer.closing')}</p>
          <h2 className="mt-6 font-serif text-4xl font-normal leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {t('footer.headline')}
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5" data-cursor-label="Write">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email me
            </a>
            <a href={SITE.researchUrl} target="_blank" rel="noopener noreferrer" className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <FlaskConical className="h-4 w-4" aria-hidden="true" /> Research site <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={SITE.cvUrl} download={SITE.cvFileName} className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <FileDown className="h-4 w-4" aria-hidden="true" /> CV
            </a>
          </div>

          <div className="mt-8"><SceneSwitcher active={active} onPick={pick} label={t('footer.scenes')} /></div>
        </div>

        <div className="flex-1" />

        {/* Footer bar */}
        <div className="liquid-glass mx-auto mb-5 w-full max-w-6xl rounded-3xl p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <Logo size={34} animated={false} />
                <span className="font-heading text-lg">{SITE.name}</span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{t('footer.description')}</p>
            </div>

            <nav aria-label="Footer">
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/55">{t('footer.quickLinks')}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {QUICK.map((q) => (
                  <li key={q.id}><button type="button" onClick={() => go(q.id)} className="text-white/80 transition-colors hover:text-white">{t(q.key)}</button></li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/55">{t('footer.getInTouch')}</h3>
              <a href={`mailto:${SITE.email}`} className="mt-3 block break-all text-sm text-white/80 hover:text-white">{SITE.email}</a>
              <p className="mt-1 text-sm text-white/60">{SITE.location}</p>
              <ul className="mt-4 flex gap-2">
                {SOCIAL.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer me" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-black">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row">
            <p>© {year} {SITE.name}</p>
            <p className="hidden sm:block">
              <kbd className="rounded border border-white/25 px-1.5 py-0.5 font-mono">Ctrl</kbd> + <kbd className="rounded border border-white/25 px-1.5 py-0.5 font-mono">K</kbd> {t('footer.quickNav')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
