// Everything around the content: loading parts, smooth scrolling, in-page navigation, theme, menu, reveals.
import type Lenis from 'lenis';
import { $$, reduced } from './geometry';

const root = document.documentElement, header = document.querySelector('header')!;
// The script in <head> shows the page plainly if this one never arrives.
(window as Window & { neumosoft?: boolean }).neumosoft = true;
root.classList.add('js');

/* Parts. All text is in the page from the start; the code behind a section comes when the section is
   one screen away, or at once if its link is used. A failed download is tried again, and until it
   succeeds the section stays readable without it. */
const parts = new Map<Element, () => Promise<void>>();
const near = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) parts.get(e.target)?.(); }), { rootMargin: '100% 0px' });

export function loadPart(section: Element, load: () => Promise<unknown>) {
  let ready: Promise<void> | null = null, tries = 0;
  const start = () => (ready ??= load().then(() => near.unobserve(section), (error) => {
    ready = null;
    if (tries < 5) setTimeout(quietly, 1000 * 2 ** tries++);
    throw error;
  }));
  const quietly = () => start().catch(() => {});
  parts.set(section, quietly); near.observe(section);
  addEventListener('online', () => { if (tries) { tries = 0; quietly(); } });
  return start;
}

/* Smooth scrolling is for the mouse wheel. Touch screens already scroll smoothly, so they skip the download. */
let lenis: Lenis | null = null;
const desk = !reduced && matchMedia('(hover: hover) and (pointer: fine)').matches;
if (desk) import('lenis').then(({ default: Smooth }) => {
  lenis = new Smooth({ lerp: 0.11 });
  if (root.classList.contains('menu-open')) lenis.stop();
  const raf = (t: number) => { lenis!.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}, () => {});

/* The Down key rests at each section while it plays (keys.ts). It comes with the page, not at the first press:
   by then the browser has begun a scroll of its own, which it finishes later, as a jump.
   "steps" is how far it has drawn the project steps, or null while the scroll decides; "drawn" is what is on screen.
   "services" is where each service sits, and whether its example has played to the end. */
export const tour: { steps: number | null; drawn: number; services: { y: () => number; played: () => boolean }[] } = { steps: null, drawn: 0, services: [] };
export const jump = (y: number) => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: 'instant' }); };
if (desk) import('./keys').catch(() => {}); // without it the key scrolls as on any page

/* Navigation. A place is a section, or a position inside the pinned services scene. */
const places = new Map<string, { y: () => number; part?: Element }>([['top', { y: () => 0 }]]);
export const definePlace = (id: string, y: () => number, part?: Element) => places.set(id, { y, part });

export function goTo(id: string, smooth = true) {
  const section = document.getElementById(id), place = places.get(id);
  const part = place?.part ?? section;
  if (part) parts.get(part)?.();
  const y = place?.y() ?? (section && section.getBoundingClientRect().top + scrollY - header.getBoundingClientRect().bottom - 28);
  if (y == null) return false;
  if (lenis) lenis.scrollTo(y, { immediate: !smooth, duration: 1.5, easing: (t) => 1 - (1 - t) ** 4, force: true });
  else scrollTo({ top: y, behavior: smooth && !reduced ? 'smooth' : 'instant' });
  return true;
}
// The keyboard and screen readers follow the page to the section, instead of staying in the menu.
function focusSection(id: string) {
  const section = document.getElementById(id);
  const target = [...(section?.querySelectorAll<HTMLElement>('h1, h2') ?? [])].find((h) => h.checkVisibility()) ?? section;
  if (!target) return;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || a.pathname !== location.pathname) return;
  const id = a.hash.slice(1);
  if (id === 'main') return;
  setMenu(false);
  if (goTo(id)) { e.preventDefault(); focusSection(id); history.pushState(null, '', id === 'top' ? location.pathname : `#${id}`); }
});
const followHash = () => goTo(location.hash.slice(1) || 'top', false);
addEventListener('popstate', followHash);
if (location.hash) addEventListener('load', () => requestAnimationFrame(followHash));

/* The sliding pill marks the section on screen, and follows the pointer while it is over the links. */
const nav = document.getElementById('nav')!;
const links = [...nav.querySelectorAll('a')];
const sections = links.map((l) => document.getElementById(l.hash.slice(1)));
let current: HTMLAnchorElement | undefined;
const movePill = (to?: HTMLAnchorElement) => {
  nav.style.setProperty('--o', to ? '1' : '0');
  if (to) { nav.style.setProperty('--x', `${to.offsetLeft}px`); nav.style.setProperty('--w', `${to.offsetWidth}px`); }
  links.forEach((l) => l.classList.toggle('on', l === to));
};
if (matchMedia('(hover: hover)').matches) {
  links.forEach((l) => l.addEventListener('pointerenter', () => movePill(l)));
  nav.addEventListener('pointerleave', () => movePill(current));
}
const spy = () => {
  const link = links.filter((_, i) => (sections[i]?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.45).pop();
  if (link === current) return;
  current?.removeAttribute('aria-current');
  current = link;
  current?.setAttribute('aria-current', 'true');
  movePill(current);
};
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', () => movePill(current));
document.fonts.ready.then(() => { spy(); movePill(current); });

/* Theme */
const theme = document.querySelector<HTMLButtonElement>('.theme')!;
const nextTheme = () => (root.dataset.theme === 'dark' ? 'light' : 'dark');
const label = () => theme.setAttribute('aria-label', `Switch to ${nextTheme()} theme`);
label();
theme.addEventListener('click', () => {
  const next = nextTheme();
  const apply = () => { root.dataset.theme = next; label(); document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = next === 'dark' ? '#000000' : '#ffffff'; };
  try { localStorage.setItem('theme', next); } catch {}
  if (!document.startViewTransition || reduced) return apply();
  // Preparing the blinds holds up the screen on slow phones, so the tap is answered first.
  requestAnimationFrame(() => setTimeout(() => {
    root.classList.add('blinds');
    document.startViewTransition(apply).finished.finally(() => root.classList.remove('blinds'));
  }));
});

/* Menu, on small screens */
const menu = document.querySelector<HTMLButtonElement>('.menu')!;
const behind = [...document.querySelectorAll<HTMLElement>('main, footer')]; // out of reach while the menu covers them. Not "inert": that takes slow phones a quarter of a second
function setMenu(open: boolean) {
  root.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  behind.forEach((el) => { if (open) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden'); });
  if (open) lenis?.stop(); else lenis?.start();
}
menu.addEventListener('click', () => {
  const open = !root.classList.contains('menu-open');
  setMenu(open);
  if (open) links[0].focus({ preventScroll: true });
});
document.addEventListener('focusin', (e) => { if (root.classList.contains('menu-open') && behind.some((el) => el.contains(e.target as Node))) links[0].focus(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menu.focus(); } });
matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

/* Reveals: each group plays once, when it comes into view. */
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

/* A soft light under the pointer on the product cards. */
$$('[data-glow]').forEach((el) => el.addEventListener('pointermove', (e) => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - r.left}px`);
  el.style.setProperty('--y', `${e.clientY - r.top}px`);
}));
