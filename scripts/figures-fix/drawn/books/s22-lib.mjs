export * from "./kit.mjs";
import { line, dot, text, head, start, save, INK } from "./kit.mjs";
export const A = (p, q, o = {}) => line(p[0], p[1], q[0], q[1], { arrow: "both", ...o });
export const R = (p, q, o = {}) => line(p[0], p[1], q[0], q[1], { arrow: "end", ...o });
export const S = (p, q, o = {}) => line(p[0], p[1], q[0], q[1], o);
export const T = (s, p, o = {}) => text(s, p[0], p[1], o);
export const D = (...ps) => ps.map((p) => dot(p[0], p[1])).join("");
export const fig = (s, x, y, fs) => text("Fig. " + s, x, y, { s: fs ?? 26, b: true });
export async function draw(i, w, h, o, body) { const u = Math.min(w, h * 1.6); const P = start("b" + i, w, h, { sw: Math.max(2, u / 270), ...o }); await save(body(P)); }

