/**
 * Casual-copy guard for the public pages.
 *
 * Be honest about what this is: anything a browser can show, a determined person can still read
 * (view-source from the address bar, a proxy, a disabled-JS profile…). This raises the bar for
 * casual copying and right-click-save; the real protection lives on the server (CSP, origin checks,
 * rate limits, secrets never shipped to the browser).
 *
 * - Right-click menu off (except inside text fields, so paste still works)
 * - DevTools / view-source / save shortcuts off
 * - Image dragging off
 * - When DevTools looks docked open, the page blurs until it is closed
 * Skipped in development and on the admin panel (/hero).
 */
const isField = (el: EventTarget | null) =>
  el instanceof HTMLElement && !!el.closest('input, textarea, [contenteditable="true"]');

export function installGuard(): void {
  if (!import.meta.env.PROD || typeof window === 'undefined') return;
  if (location.pathname.startsWith('/hero')) return;

  document.addEventListener('contextmenu', (e) => { if (!isField(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', (e) => { if (e.target instanceof HTMLImageElement) e.preventDefault(); });

  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const blocked =
      e.key === 'F12' ||
      (mod && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k)) ||   // DevTools panels (Chrome/Edge/Firefox)
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k)) || // the same on macOS
      (mod && ['u', 's'].includes(k) && !e.shiftKey);               // view-source, save page
    if (blocked) { e.preventDefault(); e.stopPropagation(); }
  }, { capture: true });

  // Docked DevTools steal a big slice of the window. Compare against the window's own proportions at
  // load, and re-measure whenever the zoom (devicePixelRatio) changes, so zooming never triggers it.
  const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!desktop) return;
  const ratio = () => ({ w: window.outerWidth / window.innerWidth, h: window.outerHeight / window.innerHeight, dpr: window.devicePixelRatio });
  let base = ratio();
  let overlay: HTMLDivElement | null = null;
  const check = () => {
    const now = ratio();
    if (now.dpr !== base.dpr) base = now; // zoom changed: new baseline
    const open = now.w > base.w * 1.2 || now.h > base.h * 1.3;
    document.documentElement.classList.toggle('guard-blur', open);
    if (open && !overlay) {
      overlay = document.createElement('div');
      overlay.setAttribute('role', 'alert');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(10,12,16,.55);color:#f4f7fb;font:500 15px/1.5 "Geist Variable",system-ui,sans-serif;text-align:center;padding:24px';
      overlay.innerHTML = '<div><div style="font:600 22px/1.2 \'Bricolage Grotesque Variable\',system-ui;margin-bottom:8px">Developer tools are open</div>Close them to keep browsing. Curious how it’s built? Ask me — the contact form is at the bottom.</div>';
      document.body.appendChild(overlay);
    } else if (!open && overlay) {
      overlay.remove(); overlay = null;
    }
  };
  window.addEventListener('resize', check);
  setInterval(check, 1500);
}
