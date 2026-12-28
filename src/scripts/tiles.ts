// The four tiles of the logo, and everything on the page that moves with the scroll.
//
// Each frame works out, for every tile, where it would sit in the hero, the logo, the current
// service scene, the project steps and the contact form, then blends between the two that the
// scroll position is between. Nothing is stored between frames except springs and the pointer.
// What happens inside the service scenes is in scenes.ts, which arrives later.
import { definePlace, loadPart, tour } from './chrome';
import { $, $$, Spring, blend, clamp, ease, mix, rect, reduced, seg, set, type Box, type Rect } from './geometry';
import type { Scenes } from './scenes';

const SPIN = [-9, 7, 8, -7];

/* Elements */
const layer = $('[data-tiles]');
const tiles = $$('.tile', layer).map((el) => ({ el, fill: $('.fill', el), texts: $$('[data-k]', el), css: '' }));
const mosaic = $('[data-mosaic]'), statement = $('[data-statement]'), words = $$('[data-word]');
const services = $('[data-services]'), panel = $('[data-panel]'), stage = $('[data-stage]');
const servicesPin = $('.pin', services);
const items = $$('[data-service]'), hints = $$('[data-hint]');
const process = $('[data-process]'), steps = $$('[data-step]'), opening = $('[data-opening]'), contact = $('[data-contact]');
const columns = $$('.col', mosaic).map((el, i) => ({ dir: i % 2 ? 1 : -1, y: [0, 0.55, 0.2][i], x: 0, cells: $$('.cell', el) }));

/* Layout: measured once per resize, in page coordinates */
let vw = 0, vh = 0, u = 1, sx = 0, sy = 0; // u, sx, sy: size and place of the board on screen
let boardW = 640, compact = false; // the board is 520 high; on phones it is narrower and laid out differently
let grid: Box, colW = 0, cellH = 0, gap = 0;
let at = { statement: 0, services: 0, servicesEnd: 0, process: 0, processEnd: 0, opening: 0, contact: 0, step: 1 };
let marks: Box[], stepSlots: Box[], formSlots: Box[], tickBox: Box;

const pageBox = (el: Element): Box => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height }; };
const slots = (name: string) => $$(`[data-${name}]`).map(pageBox);
const bySlot = (b: Box, scroll: number, c = 1): Rect => rect(b.x, b.y - scroll, b.w, b.h, b.w * 0.09, c);

// Everything is measured first and changed afterwards, so the browser works the page out only once.
function layout() {
  vw = document.documentElement.clientWidth;
  vh = servicesPin.offsetHeight; // one screen, not counting a phone's address bar, so nothing jumps when that hides
  grid = pageBox(mosaic);
  gap = parseFloat(getComputedStyle(mosaic).columnGap);
  colW = (grid.w - 2 * gap) / 3;
  cellH = Math.max(colW / 0.76, (grid.h + 20) / 3 - gap);
  columns.forEach((c, i) => { c.x = grid.x + i * (colW + gap); });

  const top = (el: Element) => pageBox(el).y;
  // Slots inside a pinned block are measured against the block, then placed where it pins.
  const pin = $('.pin', statement), offset = top(statement) - top(pin);
  marks = slots('mark').map((b) => ({ ...b, y: b.y + offset }));
  stepSlots = slots('step-slot'); formSlots = slots('form-slot'); tickBox = pageBox($('[data-tick]'));

  const p = panel.getBoundingClientRect(), sp = servicesPin.getBoundingClientRect();
  const foot = hints[0].offsetHeight ? 44 : 0; // room for the hint
  compact = p.width < 560; boardW = compact ? 440 : 640;
  u = Math.min((p.width - (compact ? 24 : 32)) / boardW, (p.height - (foot ? 30 : 20) - foot) / 520, 2);
  sx = p.left + (p.width - boardW * u) / 2; sy = p.top - sp.top + (p.height - foot - 520 * u) / 2 + (foot ? 6 : 0);

  const s = pageBox(services);
  at = {
    statement: top(statement), services: s.y, servicesEnd: s.y + s.h - vh, step: (s.h - vh) / 3.7,
    process: Math.min(...stepSlots.map((b) => b.y)), processEnd: Math.max(...stepSlots.map((b) => b.y + b.h)),
    opening: top(opening), contact: top(contact),
  };

  mosaic.style.setProperty('--ch', `${cellH}px`);
  [stage, layer].forEach((el) => el.classList.toggle('compact', compact));
  stage.style.width = `${boardW}px`;
  stage.style.transform = `translate(${sx - p.left}px, ${sy - (p.top - sp.top)}px) scale(${u})`;
  layer.style.setProperty('--u', `${u}px`);
  scenes?.resize(boardW, u);
}
let queued = 0; // several things can ask in one frame; measure once
const relayout = () => { queued ||= requestAnimationFrame(() => { queued = 0; layout(); }); };

/* Service scenes. Until their code is here the tiles wait in the panel as the logo, breathing. */
let scenes: Scenes | null = null;
const arrived = new Spring(0, 60, 15);
loadPart(services, async () => {
  const { createScenes } = await import('./scenes');
  scenes = createScenes(stage, tiles.map((t) => t.el));
  scenes.resize(boardW, u); scenes.activate(Math.max(0, active));
  arrived.to = 1;
  if (scrollY < at.services - vh * 1.1) arrived.x = 1; // nobody saw them wait
});
const waiting = (i: number, now: number): Rect => {
  const s = 96 * (reduced ? 1 : 1 + 0.07 * Math.sin(now / 260 - i * 0.7)), x = boardW / 2 + (i % 2 ? 54 : -54), y = 250 + (i > 1 ? 54 : -54);
  return rect(x - s / 2, y - s / 2, s, s, 10, 1);
};
const inScene = (scene: number, i: number, top: number, now: number): Rect => {
  const t = clamp(arrived.x);
  const b = scenes ? blend(waiting(i, now), { ...scenes.board(scene, i), c: scene === i ? 1 : 0 }, t) : waiting(i, now);
  return rect(sx + b.x * u + aim.x * 7, top + sy + b.y * u + aim.y * 7, b.w * u, b.h * u, b.r * u, b.c);
};

/* Contact: tiles lie scattered until their part of the form is answered */
const placed = [0, 1, 2, 3].map(() => new Spring(0, 90, 11));
const LOOSE = [[-0.3, -0.16, -15], [0.42, -0.3, 12], [-0.2, 0.4, 10], [0.5, 0.3, -11]];
const inForm = (i: number, scroll: number): Rect => {
  const b = bySlot(formSlots[i], scroll), k = placed[i].x, [dx, dy, rot] = LOOSE[i];
  return { ...b, x: b.x + dx * b.w * (1 - k), y: b.y + dy * b.w * (1 - k), rot: rot * (1 - k), c: clamp(k) };
};
/* Sent: the tiles come together, then fly to the thank-you and stand on their corners as a tick. */
const flown = [0, 1, 2, 3].map(() => new Spring(0, 58, 11));
const TICK = [[0, 1], [1, 2], [2, 1], [3, 0]]; // steps across and down, along the tick
const inTick = (i: number, scroll: number): Rect => {
  const s = tickBox.w / 3.727, d = s * 0.771, land = 1 + Math.max(0, flown[i].x - 1) * 1.6, w = s * land;
  return rect(tickBox.x + s * 0.707 + TICK[i][0] * d - w / 2, tickBox.y - scroll + s * 0.707 + TICK[i][1] * d - w / 2, w, w, s * 0.09, 1, 225);
};
let flights: number[] = [];
addEventListener('filled', (e) => {
  const { parts, sent } = (e as CustomEvent<{ parts: boolean[]; sent: boolean }>).detail;
  placed.forEach((s, i) => { s.to = sent || parts[i] ? 1 : 0; if (sent) s.v = 6; });
  flights.forEach(clearTimeout);
  flights = sent ? flown.map((s, i) => window.setTimeout(() => { s.to = 1; }, reduced ? 0 : 320 + i * 95)) : [];
  if (sent) tickBox = pageBox($('[data-tick]')); // the name and address just written there can move it
  else flown.forEach((s) => { s.to = 0; });
});

/* Pointer */
const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 };

/* The photos move by themselves, so there is a button to stop them. */
const motion = $('[data-motion]');
let paused = false, going = 1;
motion.addEventListener('click', () => {
  paused = !paused;
  motion.toggleAttribute('data-paused', paused);
  motion.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} the moving photos`);
});
let overMosaic = false, pull = 0, held: { y: number; moved: number } | null = null;
if (matchMedia('(hover: hover)').matches && !reduced) addEventListener('pointermove', (e) => { pointer.x = e.clientX / vw - 0.5; pointer.y = e.clientY / vh - 0.5; }, { passive: true });

/* The mosaic can be pulled with the mouse; it keeps the speed you leave it with. */
const inGrid = (e: PointerEvent) => e.clientX > grid.x && e.clientX < grid.x + grid.w && e.clientY + scrollY > grid.y && e.clientY + scrollY < grid.y + grid.h;
addEventListener('pointermove', (e) => {
  overMosaic = e.pointerType === 'mouse' && inGrid(e);
  if (!held) return;
  const dy = e.clientY - held.y;
  held.y = e.clientY; held.moved += Math.abs(dy); pull = clamp(dy * 45, -2600, 2600);
}, { passive: true });
const grab = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button === 0 && blendNow.hero < 0.1) held = { y: e.clientY, moved: 0 }; };
mosaic.addEventListener('pointerdown', grab);
let dragged = false;
addEventListener('pointerup', () => { dragged = !!held && held.moved > 6; held = null; });

tiles.forEach(({ el }) => {
  el.addEventListener('pointerdown', grab);
  el.addEventListener('click', (e) => { if (dragged || blendNow.hero > 0.5) { e.preventDefault(); e.stopPropagation(); } });
});

/* The active service */
let active = -1;
function activate(i: number) {
  if (i === active) return;
  active = i;
  items.forEach((el, n) => {
    el.classList.toggle('on', n === i);
    const link = $('h3 a', el);
    if (n === i) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  });
  hints.forEach((el, n) => el.classList.toggle('on', n === i));
  scenes?.activate(i);
  panel.style.setProperty('--tint', `var(--${['cyan', 'blue', 'violet', 'pink'][i]})`);
}
items.forEach((el, i) => {
  const y = () => at.services + (i + 0.22) * at.step;
  definePlace($('h3 a', el).getAttribute('href')!.split('#')[1], y, services);
  tour.services.push({ y, played: () => !!scenes?.played(i) });
});

definePlace('services', () => at.services + 0.22 * at.step, services);
definePlace('company', () => at.opening + 0.6 * vh); // where the photo has finished opening

/* Frame */
const blendNow = { hero: 0 };
let keyed = 0, byKey = 0; // the project steps as drawn by the Down key, and how much that counts
const born = performance.now();
let last = born, lastScroll = scrollY;

function render(now: number) {
  requestAnimationFrame(render);
  const dt = Math.min(0.033, (now - last) / 1000); last = now;
  const scroll = scrollY, speed = scroll - lastScroll; lastScroll = scroll;
  aim.x += (pointer.x - aim.x) * Math.min(1, dt * 5); aim.y += (pointer.y - aim.y) * Math.min(1, dt * 5);

  /* How far along each move we are */
  const toLogo = seg(scroll, vh * 0.03, at.statement - vh * 0.06);
  const toScene = seg(scroll, at.services - vh * 1.02, at.services - vh * 0.08);
  const q = clamp((scroll - at.services) / at.step, 0, 3.7), step = Math.min(3, Math.floor(q));
  const toNext = step < 3 ? seg(q - step, 0.56, 1) : 0;
  const toSteps = seg(scroll, at.servicesEnd, Math.max(at.servicesEnd + vh * 0.5, at.process - vh * 0.62));
  const atForm = scroll > at.processEnd + 40;
  blendNow.hero = toLogo;
  const pinned = scroll > at.services - vh * 0.1 && scroll < at.servicesEnd + vh * 0.2;
  activate(toNext > 0.5 ? step + 1 : step);

  /* Hero columns */
  if (scroll < grid.y + grid.h) {
    const intro = Math.max(0, now - born) / 1000, drift = reduced ? 0 : (overMosaic && !held ? 0.3 : 1) * 46 * (1 - ease(seg(toLogo, 0, 0.3)));
    going += ((paused ? 0 : 1) - going) * Math.min(1, dt * 6);
    if (!held) pull *= Math.exp(-dt * 2.4); else pull *= Math.exp(-dt * 14);
    columns.forEach((c, i) => {
      const pitch = cellH + gap, total = pitch * c.cells.length;
      const spin = reduced ? 0 : 3400 * Math.exp(-intro * (2.5 - i * 0.25));
      c.y += ((c.dir * (drift + spin) * going + pull * (i === 1 ? -1 : 1)) * dt - c.dir * speed * -0.12 * (reduced ? 0 : 1)) / total;
      c.cells.forEach((cell, n) => {
        const y = ((((n * pitch) / total + c.y) % 1) + 1) % 1 * total - pitch;
        set(cell, 'transform', `translate3d(0, ${y.toFixed(1)}px, 0)`);
        if (cell.dataset.slot) heroAt[+cell.dataset.slot] = rect(c.x, grid.y - scroll + y, colW, cellH, Math.min(22, Math.max(12, vw * 0.015)), 1);
      });
    });
    set(mosaic, 'opacity', String(clamp(intro * 2.2).toFixed(2)));
  }

  /* Statement fills in reading order */
  if (scroll < at.services) {
    const read = seg(scroll, at.statement - vh * 0.25, at.statement + vh * 0.95) * (words.length + 5);
    words.forEach((w, i) => set(w, 'opacity', (reduced ? 1 : 0.48 + 0.52 * clamp((read - i) / 5)).toFixed(2)));
  }

  /* Springs */
  placed.forEach((s) => s.step(dt)); flown.forEach((s) => s.step(dt));
  if (scenes) arrived.step(dt);

  /* Tiles */
  const markTop = Math.min(at.statement, at.services - vh) , pinAt = clamp(scroll, at.statement, at.services - vh);
  const sceneTop = at.services - scroll > 0 ? at.services - scroll : Math.min(0, at.servicesEnd - scroll);
  const scrolled = seg(scroll, at.process - vh * 0.72, at.processEnd - vh * 0.42) * 4;
  if (tour.steps === null) byKey = Math.max(0, byKey - dt * 2);
  else { keyed = tour.steps; byKey = 1; if (keyed === 4 && scrolled === 4) tour.steps = null; }
  const progress = tour.drawn = mix(scrolled, keyed, byKey);
  layer.style.clipPath = grid.y > 10 && toLogo < 0.4 ? `inset(${Math.max(0, (grid.y - scroll) * (1 - ease(toLogo * 2.5))).toFixed(1)}px 0 0 0)` : '';
  tiles.forEach((t, i) => {
    const late = i * 0.07, own = (v: number) => ease(clamp((v - late) / (1 - 0.21)));
    let r: Rect;
    if (atForm) r = blend(inForm(i, scroll), inTick(i, scroll), flown[i].x);
    else {
      r = heroAt[i];
      if (toLogo > 0) r = blend(r, bySlot({ ...marks[i], y: marks[i].y - markTop + pinAt }, scroll), own(toLogo), SPIN[i] * 2);
      if (toScene > 0) r = blend(r, inScene(0, i, sceneTop, now), own(toScene), SPIN[i] * 2);
      if (q > 0) r = blend(inScene(step, i, sceneTop, now), inScene(Math.min(3, step + 1), i, sceneTop, now), own(toNext), SPIN[i]);
      if (toSteps > 0) r = blend(r, bySlot(stepSlots[i], scroll, clamp((progress - i) * 3)), own(toSteps), SPIN[i] * 2);
    }
    const css = `transform:translate3d(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px,0) rotate(${r.rot.toFixed(2)}deg);width:${r.w.toFixed(1)}px;height:${r.h.toFixed(1)}px;border-radius:${r.r.toFixed(1)}px;`
      + `pointer-events:${toLogo < 0.1 ? 'auto' : 'none'};touch-action:pan-y;`
      + `opacity:${toLogo < 0.1 ? clamp((now - born) / 450).toFixed(2) : 1}`;
    if (css !== t.css) { t.el.style.cssText = css; t.css = css; }
    set(t.fill, 'opacity', r.c.toFixed(2));
    t.texts.forEach((el) => {
      const k = el.dataset.k!;
      let o = 0;
      if (k === 'hero') o = 1 - toLogo * 6;
      else if (scenes && (pinned || toScene > 0)) {
        const s = k === 'web' ? 0 : k[0] === 'm' ? 1 : k[0] === 's' ? 2 : 3;
        const near = s === step ? 1 - toNext * 5 : s === step + 1 ? (toNext - 0.8) * 5 : 0;
        o = clamp(near) * clamp((toScene - 0.85) * 7) * clamp(1 - toSteps * 6) * clamp((arrived.x - 0.8) * 5);
        if (s === 1 || s === 2) o *= scenes.tab(s, +k[1]);
      }
      set(el, 'opacity', clamp(o).toFixed(2));
    });
  });

  /* Scenes around the tiles */
  if (scenes && (pinned || toScene > 0)) scenes.frame(dt, pinned && toNext < 0.05 && toScene === 1 && arrived.x > 0.95, (s) => {
    const near = s === step ? 1 - toNext * 3.4 : s === step + 1 ? (toNext - 0.62) * 2.8 : 0;
    return clamp(near) * clamp((toScene - 0.6) * 2.6) * clamp(1 - toSteps * 4) * clamp((arrived.x - 0.6) * 2.5);
  }, aim);

  /* Steps, opening photo */
  steps.forEach((el, i) => { set(el, '--k', clamp(progress - i).toFixed(3)); set(el, '--c1', clamp((progress - i) * 3).toFixed(2)); });
  set(opening, '--k', (1 - ease(seg(scroll, at.opening - vh * 0.35, at.opening + vh * 0.55))).toFixed(3));
}
const heroAt: Rect[] = [0, 1, 2, 3].map(() => rect(0, -9999, 10, 10));

layout();
addEventListener('resize', relayout);
document.fonts.ready.then(relayout);
new ResizeObserver(relayout).observe(document.body);
requestAnimationFrame(render);
