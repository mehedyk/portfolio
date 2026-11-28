import { useEffect, useRef, useState } from 'react';

/**
 * The resident ghost: a faceless wisp (no eyes, no mouth) — purely something to play with.
 * It drifts around the lower-right corner (above the AI button), leans into its own motion,
 * shies away when the pointer gets close, and when you poke it, it says "boo", does a flip and
 * zips somewhere else. While the chat is open it parks beside the panel — it never leaves the page.
 */
const SIZE = 74;

const DEFAULT_WHISPERS = ['boo.', 'poke me', 'still here', 'try the AI button ↓'];

export const Ghost = ({ open, whispers = DEFAULT_WHISPERS }: { open: boolean; whispers?: string[] }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [whisper, setWhisper] = useState('');
  const [poked, setPoked] = useState(0);
  const zipRef = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;

  // Movement: wander inside the corner zone, flee the pointer, park beside the chat when it is open.
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
    const zone = () => {
      const w = innerWidth, h = innerHeight;
      const small = w < 640;
      return {
        minX: small ? w - SIZE - 18 : Math.max(w - 340, w * 0.62), maxX: w - SIZE - 22,
        // stay above the fixed AI button in the corner
        minY: small ? h - SIZE * 2 - 110 : h - 380, maxY: h - SIZE * 1.2 - 96,
      };
    };
    const z0 = zone();
    const pos = { x: z0.maxX, y: z0.maxY };
    const vel = { x: 0, y: 0 };
    let goal = { x: z0.maxX - 60, y: z0.maxY - 40 };
    const mouse = { x: -999, y: -999 };
    let tilt = 0, raf = 0, nextPick = 0;

    const pick = () => {
      const z = zone();
      goal = { x: z.minX + Math.random() * (z.maxX - z.minX), y: z.minY + Math.random() * (z.maxY - z.minY) };
    };

    const step = (now: number) => {
      const z = zone();
      if (openRef.current) {
        // Park to the left of the chat panel (or above it on phones).
        const small = innerWidth < 640;
        goal = small ? { x: innerWidth - SIZE - 24, y: innerHeight * 0.2 - SIZE } : { x: innerWidth - 380 - 20 - SIZE - 12, y: innerHeight - 140 };
      } else if (zipRef.current) {
        zipRef.current = false;
        pick(); vel.x += (goal.x - pos.x) * 0.06; vel.y += (goal.y - pos.y) * 0.06; nextPick = now + 4000;
      } else if (!reduced && !touch && now > nextPick) {
        pick(); nextPick = now + 3500 + Math.random() * 3500;
      } else if ((reduced || touch) && now > nextPick) {
        goal = { x: z.maxX, y: z.maxY };
      }

      // Shy: a gentle push away from a nearby pointer.
      const cx = pos.x + SIZE / 2, cy = pos.y + SIZE / 2;
      const dx = cx - mouse.x, dy = cy - mouse.y, dist = Math.hypot(dx, dy);
      if (!openRef.current && dist < 130 && dist > 0) {
        vel.x += (dx / dist) * 0.9; vel.y += (dy / dist) * 0.9;
      }

      vel.x += (goal.x - pos.x) * 0.0028; vel.y += (goal.y - pos.y) * 0.0028;
      vel.x *= 0.9; vel.y *= 0.9;
      pos.x = Math.min(Math.max(pos.x + vel.x, 8), innerWidth - SIZE - 8);
      pos.y = Math.min(Math.max(pos.y + vel.y, 80), innerHeight - SIZE - 8);
      tilt += (Math.max(-14, Math.min(14, vel.x * 4)) - tilt) * 0.1;

      if (wrapRef.current) wrapRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); };
  }, []);

  // Whisper "ask me" a few seconds after arrival, then every so often (never while chatting).
  useEffect(() => {
    if (open) { setWhisper(''); return; }
    let hide = 0;
    const LINES = whispers;
    let n = 0;
    const show = () => { setWhisper(LINES[n++ % LINES.length]); hide = window.setTimeout(() => setWhisper(''), 3200); };
    const first = window.setTimeout(show, 4000);
    const every = window.setInterval(show, 26000);
    return () => { clearTimeout(first); clearInterval(every); clearTimeout(hide); };
  }, [open, whispers]);

  const poke = () => {
    const BOO = ['boo!', 'hey!', 'whoosh', 'hehe', 'catch me'];
    setPoked((p) => p + 1);
    setWhisper(BOO[Math.floor(Math.random() * BOO.length)]);
    zipRef.current = true;
    window.setTimeout(() => setWhisper(''), 1400);
  };

  return (
    <div ref={wrapRef} className="ghost-wrap" style={{ width: SIZE, height: SIZE * 1.2 }}>
      <span className={`ghost-whisper ${whisper ? 'is-on' : ''}`} aria-hidden="true">{whisper}</span>
      {open ? (
        <div className="ghost-body" aria-hidden="true"><GhostSvg /></div>
      ) : (
        <button
          type="button" className="ghost-body" onClick={poke}
          aria-label="Poke the ghost" data-cursor-label="poke"
        >
          <span key={poked} className={poked ? 'ghost-flip' : ''} style={{ display: 'block', width: '100%', height: '100%' }}>
            <GhostSvg />
          </span>
        </button>
      )}
      <span className="ghost-shadow" aria-hidden="true" />
    </div>
  );
};

/** Faceless on purpose: just a glowing sheet with a rippling hem. */
const GhostSvg = () => (
  <svg viewBox="0 0 100 120" width="100%" height="100%" style={{ overflow: 'visible' }}>
    <defs>
      <radialGradient id="ghost-fill" cx="45%" cy="30%" r="70%">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="0.55" stopColor="#e8f1ff" stopOpacity="0.75" />
        <stop offset="1" style={{ stopColor: 'hsl(var(--primary))' }} stopOpacity="0.35" />
      </radialGradient>
      <radialGradient id="ghost-aura" cx="50%" cy="45%" r="50%">
        <stop offset="0" style={{ stopColor: 'hsl(var(--primary))' }} stopOpacity="0.35" />
        <stop offset="1" style={{ stopColor: 'hsl(var(--primary))' }} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="58" rx="56" ry="62" fill="url(#ghost-aura)" className="ghost-aura" />
    <path fill="url(#ghost-fill)" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1">
      <animate
        attributeName="d" dur="2.4s" repeatCount="indefinite" calcMode="spline"
        keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
        values="M50 8 C24 8 14 30 14 54 L14 100 Q22 92 30 102 Q38 112 46 102 Q54 92 62 102 Q70 112 78 102 Q84 94 86 100 L86 54 C86 30 76 8 50 8 Z;
                M50 8 C24 8 14 30 14 54 L14 104 Q22 112 30 102 Q38 92 46 102 Q54 112 62 102 Q70 92 78 102 Q84 110 86 104 L86 54 C86 30 76 8 50 8 Z;
                M50 8 C24 8 14 30 14 54 L14 100 Q22 92 30 102 Q38 112 46 102 Q54 92 62 102 Q70 112 78 102 Q84 94 86 100 L86 54 C86 30 76 8 50 8 Z"
      />
    </path>
    <ellipse cx="38" cy="30" rx="10" ry="6" fill="#ffffff" opacity="0.7" transform="rotate(-25 38 30)" />
    <circle cx="92" cy="22" r="2" style={{ fill: 'hsl(var(--primary))' }} className="ghost-spark" />
    <circle cx="6" cy="46" r="1.5" fill="#ffffff" className="ghost-spark ghost-spark--2" />
  </svg>
);
