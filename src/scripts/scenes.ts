// The four working examples under "What we build". Loaded when the section is near, or asked for.
// Each scene says where the four tiles sit on the board; scripts/tiles.ts puts them on screen.
import { $, $$, Spring, blend, clamp, mix, rect, reduced, seg, set, type Rect } from './geometry';

export function createScenes(stage: HTMLElement, tiles: HTMLElement[]) {
  const views = $$('[data-scene]', stage);
  let compact = false, W = 640, u = 1, active = 0;
  // A scene plays by itself once, and stops as soon as you take over.
  const touched = [false, false, false, false];
  let demo = { scene: -1, t: 0, n: 0 };

  /* 0. A website you can resize */
  const width = new Spring(1, 120, 21), narrow = new Spring(0, 130, 17);
  const handle = $('[data-handle]', stage), frame = $('[data-window]', stage), captions = $$('[data-caption]', stage);
  const windowW = () => mix(272, W, clamp(width.x));
  const banner = (): Rect => { const w = windowW(); return rect((W - w) / 2 + 20, 116, w - 40, mix(180, 150, narrow.x)); };
  const card = (n: number): Rect => { // the three products under the banner
    const w = windowW(), x = (W - w) / 2, cw = (w - 40 - 28) / 3;
    return blend(rect(x + 20 + n * (cw + 14), 312, cw, 124), rect(x + 20, 282 + n * 68, 56, 56, 12), clamp(narrow.x, 0.0001, 0.9999));
  };
  const setWidth = (v: number) => { width.to = clamp(v); handle.setAttribute('aria-valuenow', String(Math.round(width.to * 100))); };
  handle.addEventListener('pointerdown', (e) => {
    touched[0] = true; handle.setPointerCapture(e.pointerId);
    const from = e.clientX, start = width.x;
    let moved = false;
    const move = (m: PointerEvent) => { if (Math.abs(m.clientX - from) > 3) moved = true; if (moved) { setWidth(start + (2 * (m.clientX - from)) / u / (W - 272)); width.x = width.to; width.v = 0; } };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('lostpointercapture', () => {
      handle.removeEventListener('pointermove', move);
      if (!moved) setWidth(width.to > 0.5 ? 0 : 1); // a click does what a drag does, for people who can't drag
    }, { once: true });
  });
  handle.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -0.1, ArrowDown: -0.1, ArrowRight: 0.1, ArrowUp: 0.1, Home: -1, End: 1 }[e.key];
    if (by) { e.preventDefault(); touched[0] = true; setWidth(width.to + by); }
  });

  /* 1 and 2. A phone app and a dashboard, each with three tabs */
  const tabs = [1, 2].map((n) => ({ view: views[n], weights: [0, 1, 2].map((i) => new Spring(i ? 0 : 1, 130, 18)) }));
  type Tabs = (typeof tabs)[number];
  const setTab = (t: Tabs, to: number) => {
    t.view.dataset.tab = String(to);
    t.weights.forEach((s, i) => { s.to = i === to ? 1 : 0; });
    $$('[data-tab-to]', t.view).forEach((b, i) => b.setAttribute('aria-pressed', String(i === to)));
  };
  tabs.forEach((t, n) => $$('[data-tab-to]', t.view).forEach((b, i) => b.addEventListener('click', () => { touched[n + 1] = true; setTab(t, i); })));

  const PHONE: Rect[][] = [ // by tab, then by tile; x from the left edge of the phone
    [rect(21, 280, 104, 78, 18), rect(21, 104, 218, 162, 22), rect(135, 280, 104, 78, 18), rect(21, 372, 218, 66, 18)],
    [rect(21, 190, 218, 72, 18), rect(21, 104, 218, 74, 18), rect(21, 274, 218, 72, 18), rect(21, 358, 218, 72, 18)],
    [rect(21, 232, 218, 58, 16), rect(80, 108, 100, 100, 50), rect(21, 302, 218, 58, 16), rect(21, 372, 218, 58, 16)],
  ];
  const bar = (n: number, h: number) => compact ? rect(24 + n * 102, 452 - h * 0.93, 86, h * 0.93, 12) : rect(186 + n * 108, 432 - h, 84, h, 12);
  const row = (n: number, w: number) => compact ? rect(92, 190 + n * 72, w * 0.95, 50, 12) : rect(262, 124 + n * 84, w, 52, 12);
  const seat = (n: number) => compact ? rect(24 + (n % 2) * 200, 184 + (n >> 1) * 152, 192, 140, 16) : rect(186 + (n % 2) * 212, 124 + (n >> 1) * 164, 198, 150, 16);
  const system = (tab: number, i: number): Rect =>
    tab === 0 ? [bar(0, 128), bar(1, 192), bar(3, 268), bar(2, 164)][i]
    : tab === 1 ? [row(0, 270), row(1, 334), row(3, 100), row(2, 208)][i] : seat(i);
  const tabbed = (at: (tab: number, i: number) => Rect, t: Tabs, i: number): Rect => {
    const w = t.weights.map((s) => s.x), sum = w[0] + w[1] + w[2], r = [0, 1, 2].map((n) => at(n, i));
    const add = (k: keyof Rect) => r.reduce((n, v, j) => n + (v[k] * w[j]) / sum, 0);
    return rect(add('x'), add('y'), Math.max(0, add('w')), Math.max(0, add('h')), Math.max(0, add('r')));
  };

  /* 3. One night in a business that an agent looks after. Everything follows from "night", 0 to 1. */
  const NIGHT = [20 * 60, 31 * 60]; // 20:00 to 07:00, in minutes
  const JOBS = [{ at: 0.06, doing: 'Answering' }, { at: 0.3, doing: 'Reordering' }, { at: 0.59, doing: 'Invoicing' }];
  const WORK = 0.15, REPORT = 0.92;
  let night = reduced ? 1 : 0, shown = '';
  const range = $<HTMLInputElement>('[data-night]', stage), time = $('[data-time]', stage), wire = $<SVGPathElement>('[data-wire]', stage);
  const doing = $('[data-doing]', tiles[3]);
  const pops = [0, 1, 2, 3].map(() => new Spring(1, 260, 13));
  const agentRow = () => ease3(seg(night, JOBS[1].at - 0.08, JOBS[1].at)) + ease3(seg(night, JOBS[2].at - 0.08, JOBS[2].at));
  const ease3 = (t: number) => t * t * (3 - 2 * t);
  const rowY = (n: number) => compact ? 92 + n * 100 : 96 + n * 98;
  const nightRect = (i: number): Rect => {
    const h = compact ? 90 : 86, s = pops[i].x;
    const b = i === 3 ? rect(0, rowY(agentRow()), compact ? 108 : 138, h, 20) : rect(compact ? 132 : 206, rowY(i), compact ? 308 : 434, h, 18);
    return { ...b, x: b.x + (b.w * (1 - s)) / 2, y: b.y + (b.h * (1 - s)) / 2, w: b.w * s, h: b.h * s };
  };
  range.addEventListener('input', () => { touched[3] = true; night = +range.value / 100; });
  const paintNight = () => {
    const m = Math.round(mix(NIGHT[0], NIGHT[1], night) / 5) * 5 % 1440;
    const clock = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const state = JOBS.map((j) => (night >= j.at + WORK ? 'done' : night >= j.at ? 'work' : 'wait'));
    const now = state.indexOf('work'), done = state.filter((s) => s === 'done').length, report = night >= REPORT;
    if (document.activeElement !== range || !touched[3]) range.value = String(Math.round(night * 100));
    set(range, '--p', `${(night * 100).toFixed(1)}%`);
    const y = nightRect(3).y + nightRect(3).h / 2, target = nightRect(Math.max(0, now));
    set(wire, 'opacity', now < 0 ? '0' : '1');
    if (now >= 0) wire.setAttribute('d', `M${compact ? 108 : 138} ${y}H${target.x}`);
    const key = clock + state + report;
    if (key === shown) return;
    const before = shown; shown = key;
    time.textContent = clock;
    state.forEach((s, i) => {
      if (tiles[i].dataset.job === s) return;
      if (s === 'done' && before && tiles[i].dataset.job === 'work') pops[i].v = 1.6;
      tiles[i].dataset.job = s;
    });
    doing.textContent = now >= 0 ? JOBS[now].doing : done === 3 ? 'All done' : 'On duty';
    views[3].classList.toggle('morning', report);
    range.setAttribute('aria-valuetext', `${clock}. ${report ? 'Morning report sent to the owner' : now >= 0 ? `Agent is ${JOBS[now].doing.toLowerCase()}` : `${done} of 3 jobs done`}`);
  };

  const board = (scene: number, i: number): Rect => {
    if (scene === 0) return i === 0 ? banner() : card(i - 1);
    if (scene === 1) { const x = W / 2 - 130; const r = tabbed((t, n) => PHONE[t][n], tabs[0], i); return { ...r, x: r.x + x }; }
    if (scene === 2) return tabbed(system, tabs[1], i);
    return nightRect(i);
  };

  function play(dt: number) {
    if (reduced) return;
    if (demo.scene !== active) { demo = { scene: active, t: 0, n: 0 }; if (active === 3 && !touched[3]) night = 0; }
    if (touched[active]) return;
    if (active === 3) { night = Math.min(1, night + dt / 11); return; }
    demo.t += dt;
    if (demo.t < [1.1, 1.9, 1.7][active]) return;
    demo.t = 0; demo.n++;
    if (active === 0 && demo.n <= 2) setWidth(demo.n === 1 ? 0 : 1);
    if (active > 0 && demo.n <= 3) setTab(tabs[active - 1], demo.n % 3);
  }

  return {
    board,
    resize(boardW: number, scale: number) { W = boardW; compact = W < 640; u = scale; },
    activate(i: number) { active = i; views.forEach((el, n) => { el.inert = n !== i; }); },
    /** Whether an example has played to the end, or been taken over. */
    played: (i: number) => touched[i] || (demo.scene === i && (i === 3 ? night === 1 : demo.n >= [2, 3, 3][i])),
    /** How visible the text of a tab is, for scenes with tabs. */
    tab: (scene: number, n: number) => clamp(tabs[scene - 1].weights[n].x * 2.4 - 1.4),
    /** `show` gives each scene's opacity; `playing` is true while the active scene is settled on screen. */
    frame(dt: number, playing: boolean, show: (s: number) => number, aim: { x: number; y: number }) {
      if (playing) play(dt);
      width.step(dt); narrow.to = windowW() < (compact ? 370 : 470) ? 1 : 0; narrow.step(dt);
      tabs.forEach((t) => t.weights.forEach((s) => s.step(dt)));
      pops.forEach((s) => s.step(dt));
      views.forEach((el, s) => {
        const o = show(s);
        set(el, 'opacity', o.toFixed(2));
        set(el, 'visibility', o > 0 ? 'visible' : 'hidden');
        set(el, 'transform', `translate(${(aim.x * 3).toFixed(1)}px, ${((1 - o) * (s === active ? -24 : 24) + aim.y * 3).toFixed(1)}px)`);
      });
      const w = windowW();
      set(frame, 'width', `${w.toFixed(1)}px`); set(frame, 'transform', `translateX(${((W - w) / 2).toFixed(1)}px)`);
      frame.classList.toggle('small', narrow.to === 1);
      captions.forEach((el, n) => { const c = card(n); set(el, 'transform', `translate(${mix(c.x + 2, c.x + 70, narrow.x).toFixed(1)}px, ${mix(446, c.y + 18, narrow.x).toFixed(1)}px)`); });
      paintNight();
    },
  };
}
export type Scenes = ReturnType<typeof createScenes>;
