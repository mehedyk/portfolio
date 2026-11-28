import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, Mail, FileDown, FlaskConical } from 'lucide-react';
import { SiGithub, SiCodeforces, SiLeetcode } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import { Logo } from '@/components/Logo';
import { useTranslation } from '@/hooks/useTranslation';
import { SITE } from '@/config/site';

/**
 * The closing scene: a full-height film footer. The videos only load when the footer gets close,
 * only the visible one plays, and nothing here is placeholder copy.
 */
const VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
] as const;
export const SCENES = ['Golden Hour', 'Still Water', 'Deep Woods', 'Quiet Dawn'] as const;
const OVERLAY = 'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png';
const FADE_MS = 1000;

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
  const [active, setActive] = useState(0);
  const [busy, setBusy] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const [ref, near] = useInView({ triggerOnce: true, rootMargin: '400px' });
  const year = new Date().getFullYear();

  const pick = (i: number) => {
    if (i === active || busy) return;
    setActive(i);
    setBusy(true);
    timers.current.push(window.setTimeout(() => setBusy(false), FADE_MS));
  };

  useEffect(() => {
    if (!near) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduced) void v.play().catch(() => {});
      else timers.current.push(window.setTimeout(() => v.pause(), FADE_MS));
    });
  }, [active, near]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer id="footer" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
      {near && VIDEOS.map((src, i) => (
        <video
          key={src} ref={(el) => { videoRefs.current[i] = el; }} src={src}
          muted loop playsInline autoPlay={i === 0} preload={i === 0 ? 'auto' : 'metadata'} aria-hidden="true"
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {near && (
        <img
          src={OVERLAY} alt="" aria-hidden="true"
          className="train-bob pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/10 to-black/80" />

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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2" role="group" aria-label={t('footer.scenes')}>
            {SCENES.map((label, i) => (
              <button
                key={label} type="button" onClick={() => pick(i)} aria-pressed={i === active}
                className={`border-b pb-1 text-xs transition-all duration-700 sm:text-sm ${i === active ? 'border-white opacity-100' : 'border-transparent opacity-55 hover:opacity-85'}`}
              >
                {label}
              </button>
            ))}
          </div>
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
