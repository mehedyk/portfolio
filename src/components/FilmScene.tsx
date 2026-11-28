import { useEffect, useRef, useState } from 'react';

/** The four film scenes shared by the footer and the 404 page. */
const VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
] as const;
export const SCENES = ['Golden Hour', 'Still Water', 'Deep Woods', 'Quiet Dawn'] as const;
const OVERLAY = 'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png';
const FADE_MS = 1000;

/** Which scene is showing; switching is ignored during the 1s cross-fade. */
export function useScenes(initial = 0) {
  const [active, setActive] = useState(initial);
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  const pick = (i: number) => {
    if (i === active || busy) return;
    setActive(i);
    setBusy(true);
    timer.current = window.setTimeout(() => setBusy(false), FADE_MS);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return { active, pick };
}

/** Background videos + overlay + scrim. Only renders (and downloads) when `load` is true; only the visible video plays. */
export const FilmBackdrop = ({ active, load }: { active: number; load: boolean }) => {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  useEffect(() => {
    if (!load) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: number[] = [];
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduced) void v.play()?.catch?.(() => {}); // play() may be undefined in old browsers
      else timers.push(window.setTimeout(() => v.pause(), FADE_MS));
    });
    return () => timers.forEach(clearTimeout);
  }, [active, load]);

  if (!load) return null;
  return (
    <>
      {VIDEOS.map((src, i) => (
        <video
          key={src} ref={(el) => { refs.current[i] = el; }} src={src}
          muted loop playsInline autoPlay={i === active} preload={i === active ? 'auto' : 'metadata'} aria-hidden="true"
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <img
        src={OVERLAY} alt="" aria-hidden="true"
        className="train-bob pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/10 to-black/80" />
    </>
  );
};

export const SceneSwitcher = ({ active, onPick, label }: { active: number; onPick: (i: number) => void; label: string }) => (
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" role="group" aria-label={label}>
    {SCENES.map((name, i) => (
      <button
        key={name} type="button" onClick={() => onPick(i)} aria-pressed={i === active}
        className={`border-b pb-1 text-xs transition-all duration-700 sm:text-sm ${i === active ? 'border-white opacity-100' : 'border-transparent opacity-55 hover:opacity-85'}`}
      >
        {name}
      </button>
    ))}
  </div>
);
