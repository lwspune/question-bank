/** Small drawings for the lesson steps, as lib/visuals/figure reads them. Points have no letters unless named. */
type Pt = readonly [number, number];
type Item = Record<string, unknown>;
export const arrow = (from: string, to: string, label?: string, tone?: string): Item => ({ kind: "arrow", from, to, label, tone });
export const side = (from: string, to: string, label?: string, dash = true): Item => ({ kind: "segment", from, to, label, dash });
export const angle = (at: string, from: string, to: string, label?: string): Item => ({ kind: "angle", at, from, to, label });
export function draw(title: string, points: Record<string, Pt>, items: Item[], names: Record<string, string> = {}) {
  return { title, points, names: { ...Object.fromEntries(Object.keys(points).map((k) => [k, ""])), ...names }, items: items.map((i) => Object.fromEntries(Object.entries(i).filter(([, v]) => v !== undefined))) };
}
