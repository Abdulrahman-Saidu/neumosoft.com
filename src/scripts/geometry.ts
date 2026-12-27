// Small helpers shared by the tile engine and the service scenes.
export type Rect = { x: number; y: number; w: number; h: number; r: number; rot: number; c: number }; // c: how much colour
export type Box = { x: number; y: number; w: number; h: number };

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q)!;
export const $$ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const ease = (t: number) => (reduced ? Math.round(t) : t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const rect = (x: number, y: number, w: number, h: number, r = 14, c = 0, rot = 0): Rect => ({ x, y, w, h, r, c, rot });
export const blend = (a: Rect, b: Rect, t: number, spin = 0): Rect => t <= 0 ? a : t >= 1 ? b : ({
  x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t), r: mix(a.r, b.r, t), c: mix(a.c, b.c, t),
  rot: mix(a.rot, b.rot, t) + Math.sin(Math.PI * t) * spin,
});
export const set = (el: HTMLElement | SVGElement, prop: string, value: string) => { if (el.style.getPropertyValue(prop) !== value) el.style.setProperty(prop, value); };

export class Spring {
  v = 0; to: number;
  constructor(public x: number, private k = 150, private d = 20) { this.to = x; }
  step(dt: number) {
    if (reduced) return (this.x = this.to);
    this.v += ((this.to - this.x) * this.k - this.v * this.d) * dt;
    return (this.x += this.v * dt);
  }
}
