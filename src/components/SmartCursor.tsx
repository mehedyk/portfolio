import { useEffect, useRef } from 'react';

/**
 * A cursor that truly shape-shifts. One outline made of 48 points is morphed, point by point,
 * into a different shape for every section — square in the hero, a living blob in About, a diamond
 * in the journey, a spinning hexagon in Skills, a wide frame on projects, an eight-point star in
 * Research, a cross in Services, a pill in Contact and a big inverting orb over the footer.
 * Links make it swell and fill (with a label), text fields turn it into a thin I-beam, clicks send
 * a ripple, and every new section flashes its name beside the pointer.
 * Desktop (fine pointer) only, and never for people who ask for reduced motion.
 */
type ShapeId = 'square' | 'blob' | 'diamond' | 'hex' | 'frame' | 'star' | 'cross' | 'triangle' | 'pill' | 'orb' | 'beam' | 'circle';

const N = 48;
const SECTION: Record<string, { shape: ShapeId; name: string; spin: number }> = {
  hero: { shape: 'square', name: 'hello', spin: 0.25 },
  about: { shape: 'blob', name: 'about', spin: 0 },
  timeline: { shape: 'diamond', name: 'journey', spin: 0 },
  skills: { shape: 'hex', name: 'skills', spin: 0.5 },
  projects: { shape: 'frame', name: 'projects', spin: 0 },
  research: { shape: 'star', name: 'research', spin: 0.35 },
  services: { shape: 'cross', name: 'services', spin: 0 },
  blog: { shape: 'triangle', name: 'writing', spin: 0.3 },
  testimonials: { shape: 'triangle', name: 'kind words', spin: 0.3 },
  contact: { shape: 'pill', name: 'contact', spin: 0 },
  footer: { shape: 'orb', name: 'goodbye', spin: 0 },
  'not-found': { shape: 'orb', name: 'lost?', spin: 0 },
};
const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor-label]';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]';

/** Distance from the centre to a polygon's edge along angle t (all our shapes are star-shaped). */
function polarPolygon(verts: [number, number][], t: number): number {
  const dx = Math.cos(t), dy = Math.sin(t);
  let best = Infinity;
  for (let i = 0; i < verts.length; i++) {
    const [ax, ay] = verts[i], [bx, by] = verts[(i + 1) % verts.length];
    const ex = bx - ax, ey = by - ay;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const r = (ax * ey - ay * ex) / den;
    const s = (ax * dy - ay * dx) / den;
    if (r > 0 && s >= -1e-6 && s <= 1 + 1e-6) best = Math.min(best, r);
  }
  return Number.isFinite(best) ? best : 0;
}
const regular = (n: number, r: number, rot = -Math.PI / 2): [number, number][] =>
  Array.from({ length: n }, (_, i) => [Math.cos(rot + (i * 2 * Math.PI) / n) * r, Math.sin(rot + (i * 2 * Math.PI) / n) * r]);
const star = (n: number, outer: number, inner: number): [number, number][] =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / n, r = i % 2 ? inner : outer;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
const rect = (w: number, h: number): [number, number][] => [[-w, -h], [w, -h], [w, h], [-w, h]];
const pill = (w: number, h: number): [number, number][] => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 12; pts.push([w - h + Math.cos(a) * h, Math.sin(a) * h]); }
  for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 + (i * Math.PI) / 12; pts.push([-(w - h) + Math.cos(a) * h, Math.sin(a) * h]); }
  return pts;
};
const cross = (a: number, b: number): [number, number][] =>
  [[-b, -a], [b, -a], [b, -b], [a, -b], [a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b]];

const POLYS: Partial<Record<ShapeId, [number, number][]>> = {
  square: rect(15, 15), diamond: regular(4, 19), hex: regular(6, 19, 0), frame: rect(27, 17),
  star: star(8, 22, 11), cross: cross(18, 6), triangle: regular(3, 20), pill: pill(34, 14), beam: rect(1.5, 14),
};
function shapePoints(id: ShapeId): number[] {
  const out: number[] = [];
  for (let i = 0; i < N; i++) {
    const t = -Math.PI / 2 + (i * 2 * Math.PI) / N;
    const r = id === 'circle' || id === 'blob' ? 17 : id === 'orb' ? 40 : polarPolygon(POLYS[id]!, t);
    out.push(r);
  }
  return out;
}
const TARGETS = Object.fromEntries(
  (['square', 'blob', 'diamond', 'hex', 'frame', 'star', 'cross', 'triangle', 'pill', 'orb', 'beam', 'circle'] as ShapeId[]).map((s) => [s, shapePoints(s)]),
) as Record<ShapeId, number[]>;

const canUse = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const SmartCursor = () => {
  const enabled = useRef(canUse()).current;
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add('smart-cursor-on');

    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const pos = { ...target };
    const radii = TARGETS.square.slice();
    let shape: ShapeId = 'square';
    let spin = 0.25, angle = 0, scale = 1, scaleTarget = 1;
    let sectionKey = '', hoverKey = '';
    let tagTimer = 0, raf = 0, last = performance.now();

    const setShape = (s: ShapeId) => { shape = s; rootRef.current?.setAttribute('data-shape', s); };

    const loop = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67; last = now;
      pos.x += (target.x - pos.x) * Math.min(1, 0.2 * dt);
      pos.y += (target.y - pos.y) * Math.min(1, 0.2 * dt);
      angle += spin * 0.02 * dt;
      scale += (scaleTarget - scale) * Math.min(1, 0.18 * dt);

      const goal = TARGETS[shape];
      const t = now / 1000;
      let d = '';
      for (let i = 0; i < N; i++) {
        let g = goal[i];
        if (shape === 'blob') g += Math.sin(t * 2.1 + i * 0.52) * 2.6 + Math.sin(t * 1.3 - i * 0.31) * 2.2;
        radii[i] += (g - radii[i]) * Math.min(1, 0.16 * dt);
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / N + angle;
        const r = radii[i] * scale;
        d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
      }
      pathRef.current?.setAttribute('d', d + 'Z');
      if (rootRef.current) rootRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX; target.y = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      html.classList.add('sc-visible');
      evaluate(e.target as Element | null);
    };
    // Scrolling or clicking changes what is under a still pointer, so look again.
    const reevaluate = () => evaluate(document.elementFromPoint(target.x, target.y));
    const evaluate = (el: Element | null) => {
      if (!el?.closest) return;
      const field = el.closest(TEXT_FIELD);
      const inter = field ? null : (el.closest(INTERACTIVE) as HTMLElement | null);
      const section = el.closest('section[id], footer');
      const key = section ? (section.tagName === 'FOOTER' ? 'footer' : section.id) : '';
      const cfg = SECTION[key] ?? { shape: 'circle' as ShapeId, name: '', spin: 0 };

      if (key !== sectionKey) {
        sectionKey = key;
        if (cfg.name && tagRef.current) {
          tagRef.current.textContent = cfg.name;
          tagRef.current.classList.remove('is-on'); void tagRef.current.offsetWidth; tagRef.current.classList.add('is-on');
          clearTimeout(tagTimer);
          tagTimer = window.setTimeout(() => tagRef.current?.classList.remove('is-on'), 1300);
        }
      }

      let label = '';
      if (inter) {
        label = inter.dataset.cursorLabel
          ?? (inter instanceof HTMLAnchorElement && inter.hasAttribute('download') ? 'save'
            : inter instanceof HTMLAnchorElement && inter.target === '_blank' ? 'open' : '');
      } else if (cfg.shape === 'pill' && !field) label = 'say hi';

      const next: ShapeId = field ? 'beam' : inter && cfg.shape === 'orb' ? 'circle' : cfg.shape;
      const hk = `${next}|${!!inter}|${label}`;
      if (hk !== hoverKey) {
        hoverKey = hk;
        setShape(next);
        spin = field ? 0 : cfg.spin;
        if (field || next === 'frame' || next === 'pill' || next === 'beam') angle = 0;
        scaleTarget = inter ? 1.55 : 1;
        rootRef.current?.classList.toggle('is-hover', !!inter);
        rootRef.current?.classList.toggle('has-label', !!label);
        if (labelRef.current) labelRef.current.textContent = label;
      }
    };
    const onDown = (e: PointerEvent) => {
      scaleTarget *= 0.75;
      const r = rippleRef.current;
      if (r) {
        r.style.left = `${e.clientX}px`; r.style.top = `${e.clientY}px`;
        r.classList.remove('is-on'); void r.offsetWidth; r.classList.add('is-on');
      }
    };
    const onUp = () => {
      scaleTarget = rootRef.current?.classList.contains('is-hover') ? 1.55 : 1;
      window.setTimeout(reevaluate, 60);
    };
    const onLeave = () => html.classList.remove('sc-visible');

    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('scroll', reevaluate, { passive: true });
    addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(tagTimer);
      html.classList.remove('smart-cursor-on', 'sc-visible');
      removeEventListener('pointermove', onMove);
      removeEventListener('scroll', reevaluate);
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true">
      <div ref={rootRef} className="sc-root" data-shape="square">
        <svg className="sc-svg" viewBox="-60 -60 120 120" width="120" height="120">
          <path ref={pathRef} className="sc-path" />
        </svg>
        <span ref={labelRef} className="sc-label" />
        <span ref={tagRef} className="sc-tag" />
      </div>
      <div ref={dotRef} className="sc-dot" />
      <div ref={rippleRef} className="sc-ripple" />
    </div>
  );
};
