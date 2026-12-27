// The Down key, pressed or held, scrolls the page and rests at each section until its animation has played.
// The mouse, touch and every other key scroll as usual, and using any of them ends a rest at once.
// Not loaded on touch screens, or for people who ask for less motion.
import { jump, tour } from './chrome';
import { $, $$, clamp } from './geometry';

type Stop = { parts: Element[]; y?: () => number; play: (alive: () => boolean, fits: boolean) => Promise<void>; done?: boolean };
const STEP = 40; // what one press scrolls in a browser
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const rest = (ms: number) => () => wait(ms);
// Each item takes its turn at doing what it does under the pointer.
const turns = (items: Element[], every: number, each: number) => async (alive: () => boolean) => {
  await wait(500); // let the section finish arriving
  for (const el of items) {
    if (!alive()) return;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), each);
    await wait(every);
  }
  await wait(each - every + 300);
};
// The line is drawn from the first step to the last.
const drawSteps = async (alive: () => boolean, fits: boolean) => {
  if (!fits) return wait(1200);
  await wait(250);
  const from = tour.steps ?? 0, start = performance.now(), time = (4 - from) * 800;
  while (alive() && tour.steps !== null && tour.steps < 4) {
    tour.steps = from + (4 - from) * clamp((performance.now() - start) / time);
    await new Promise(requestAnimationFrame);
  }
  await wait(600);
};

// Each service waits for its example: the window, the app, the dashboard, and the night until 07:00.
const services = tour.services.map(({ y, played }): Stop => ({
  parts: [], y,
  play: async (alive) => {
    for (const start = performance.now(); alive() && !played() && performance.now() - start < 20000;) await wait(100);
    await wait(900);
  },
}));
const steps: Stop = { parts: [$('[data-process] h2'), $('[data-process] ol')], play: drawSteps };
const team = $('.team'), partners = $('.partners'), rows = turns($$('li', team), 380, 760);
const together: Stop = { parts: [team, partners], play: rows };
const apart: Stop[] = [{ parts: [team], play: rows }, { parts: [partners], play: rest(1000) }];
const before: Stop[] = [...services, steps, { parts: $$('#products .wrap'), play: turns($$('#products li'), 1100, 1100) }, { parts: [$('.principles')], play: rest(1400) }];
const after: Stop[] = [{ parts: $$('#contact .wrap'), play: rest(1500) }, { parts: $$('[aria-labelledby=visit] .wrap'), play: rest(2000) }];

const head = $('body > header');
function place(stop: Stop) {
  if (stop.y) return { stop, fits: true, y: Math.round(stop.y()) };
  const top = stop.parts[0].getBoundingClientRect().top + scrollY, bottom = stop.parts.at(-1)!.getBoundingClientRect().bottom + scrollY;
  const line = head.offsetTop + head.offsetHeight, room = innerHeight - line, fits = bottom - top <= room;
  // In the middle of the screen if there is room, otherwise from its top.
  return { stop, fits, y: Math.round(fits ? top - line - (room - (bottom - top)) / 2 : top - line - 28) };
}
const route = () => [...before, ...(place(together).fits ? [together] : apart), ...after].map(place);

let y = 0, target = 0, moving = false, resting = false, trip = 0, next: ReturnType<typeof place> | undefined;
const busy = () => moving || resting || tour.steps !== null;

function end() {
  trip++; moving = resting = false; tour.steps = null;
  $$('.show').forEach((el) => el.classList.remove('show'));
}
async function arrive({ stop, fits }: ReturnType<typeof place>) {
  const mine = trip;
  moving = false; resting = true; stop.done = true;
  await stop.play(() => mine === trip, fits);
  if (mine === trip) resting = false;
}
function move() {
  const mine = trip;
  let last = performance.now();
  moving = true;
  const frame = (now: number) => {
    if (mine !== trip) return;
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now;
    y += (target - y) * (1 - Math.exp(-dt * 11));
    const there = Math.abs(target - y) < 0.5;
    if (there) y = target;
    jump(y);
    if (!there) requestAnimationFrame(frame);
    else if (next && next.y === target) arrive(next);
    else moving = false;
  };
  requestAnimationFrame(frame);
}

addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown') { if (busy() && !['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) end(); return; }
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.documentElement.classList.contains('menu-open')) return;
  if ((e.target as Element).closest?.('input, textarea, select, [contenteditable], [role=slider]')) return;
  e.preventDefault();
  if (resting) return;
  if (!moving) y = target = scrollY;
  const stops = route();
  stops.forEach((s) => { if (scrollY < s.y - innerHeight * 0.5) s.stop.done = false; }); // back above it: it plays again
  next = stops.find((s) => !s.stop.done && s.y >= y - 1);
  if (next?.stop === steps && next.fits) tour.steps ??= tour.drawn;
  target = Math.max(target, Math.min(target + STEP, next?.y ?? Infinity, document.documentElement.scrollHeight - innerHeight));
  if (!moving) move();
});
(['wheel', 'touchstart', 'pointerdown'] as const).forEach((type) => addEventListener(type, () => { if (busy()) end(); }, { passive: true }));
