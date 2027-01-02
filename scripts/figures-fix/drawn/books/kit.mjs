/**
 * NCERT and Balbharati pictures (PICTURES_SPEC.md batch 2): our own drawings, measured in the OLD
 * picture's pixels so `pair.py` can lay one on the other. Start each picture with `start(name, w, h)`,
 * build a body from the helpers, end with `await save(body)`.
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// KIT_OUT = the folder the drawings go to (default: this one)
const HERE = process.env.KIT_OUT ?? dirname(fileURLToPath(import.meta.url));
export const INK = "#1f2937", BLUE = "#1d4ed8", RED = "#b91c1c", GREEN = "#15803d", PURPLE = "#7e22ce", ORANGE = "#c2410c", GREY = "#6b7280";
/** Pale fills */
export const F = { blue: "#dbeafe", sky: "#bae6fd", grey: "#e5e7eb", dark: "#9ca3af", red: "#fecaca", pink: "#fbcfe8", green: "#bbf7d0", yellow: "#fef08a", orange: "#fed7aa", purple: "#e9d5ff", white: "#ffffff" };
let P = {}, hid = 0;
const n = (v) => { if (!Number.isFinite(v)) throw new Error(`${P.name}: not a number`); return Number(v.toFixed(2)); };
/** w, h = the old picture's size. o.fs = letter size (default from the width), o.sw = line width. */
export function start(name, w, h, o = {}) {
  const u = Math.min(w, h * 1.6);
  P = { name, w, h, fs: o.fs ?? Math.max(13, Math.min(34, u / 21)), sw: o.sw ?? Math.max(1.4, u / 330) };
  return P;
}
const st = (o = {}) => `stroke="${o.c ?? INK}" stroke-width="${n(o.w ?? P.sw)}" stroke-linejoin="round" stroke-linecap="${o.cap ?? "round"}"${o.dash ? ` stroke-dasharray="${o.dash === true ? `${n(P.sw * 4)} ${n(P.sw * 3)}` : o.dash}"` : ""}`;
/** A filled arrow head, tip at (x2, y2), pointing away from (x1, y1). o.h = length */
export const head = (x1, y1, x2, y2, o = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = o.h ?? P.sw * 6, s = h * 0.38, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
  return `<path d="M${n(x2)} ${n(y2)}L${n(bx - s * Math.sin(a))} ${n(by + s * Math.cos(a))}L${n(bx + s * Math.sin(a))} ${n(by - s * Math.cos(a))}Z" fill="${o.c ?? INK}"/>`;
};
/** One straight line. o: {w, c, dash:true, arrow:"end"|"start"|"both"|"mid"} */
export const line = (x1, y1, x2, y2, o = {}) => {
  const k = o.arrow, e = k === "end" || k === "both", s = k === "start" || k === "both", d = Math.hypot(x2 - x1, y2 - y1) || 1, q = (o.h ?? P.sw * 6) * 0.7, ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  return `<line x1="${n(x1 + (s ? ux * q : 0))}" y1="${n(y1 + (s ? uy * q : 0))}" x2="${n(x2 - (e ? ux * q : 0))}" y2="${n(y2 - (e ? uy * q : 0))}" ${st(o)}/>`
    + (e ? head(x1, y1, x2, y2, o) : "") + (s ? head(x2, y2, x1, y1, o) : "")
    + (k === "mid" ? head(x1, y1, (x1 + x2) / 2 + ux * (o.h ?? P.sw * 6) * 0.5, (y1 + y2) / 2 + uy * (o.h ?? P.sw * 6) * 0.5, o) : "");
};
/** Joined points [[x,y],...]; closed unless o.open. o.fill */
export const poly = (pts, o = {}) => `<path d="M${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join("L")}${o.open ? "" : "Z"}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const path = (d, o = {}) => `<path d="${d}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const rect = (x, y, w, h, o = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${o.rx ? ` rx="${n(o.rx)}"` : ""} fill="${o.fill ?? "none"}" ${o.edge === false ? "" : st(o)}/>`;
export const circ = (x, y, r, o = {}) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${o.fill ?? "none"}" ${o.edge === false ? "" : st(o)}/>`;
/** o.r = turn in degrees (clockwise) */
export const oval = (x, y, rx, ry, o = {}) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${o.fill ?? "none"}" ${st(o)}${o.r ? ` transform="rotate(${n(o.r)} ${n(x)} ${n(y)})"` : ""}/>`;
export const dot = (x, y, o = {}) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(o.r ?? P.sw * 1.9)}" fill="${o.c ?? INK}"/>`;
const at = (x, y, r, d) => [x + r * Math.cos((d * Math.PI) / 180), y - r * Math.sin((d * Math.PI) / 180)];
/** Point on a circle; angles: degrees, 0 = right, 90 = up. */
export const on = at;
/** Arc from angle a to b, anticlockwise. o.arrow "end"|"start"; o.wedge fills the sector */
export const arc = (x, y, r, a, b, o = {}) => {
  const s = at(x, y, r, a), e = at(x, y, r, b), big = (((b - a) % 360) + 360) % 360 > 180 ? 1 : 0, k = ((o.h ?? P.sw * 6) / r) * 57.3;
  return path(`${o.wedge ? `M${n(x)} ${n(y)}L` : "M"}${n(s[0])} ${n(s[1])}A${n(r)} ${n(r)} 0 ${big} 0 ${n(e[0])} ${n(e[1])}${o.wedge ? "Z" : ""}`, o)
    + (o.arrow === "end" ? head(...at(x, y, r, b - k), ...e, o) : "") + (o.arrow === "start" ? head(...at(x, y, r, a + k), ...s, o) : "");
};
/** A smooth curve through points. o.closed, o.fill, o.arrow "end"|"mid" */
export const curve = (pts, o = {}) => {
  const c = o.closed, m = pts.length, q = (i) => (c ? pts[(i + m) % m] : pts[Math.max(0, Math.min(m - 1, i))]), t = (o.t ?? 1) / 6;
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < (c ? m : m - 1); i++) { const [a, b, e, f] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${n(b[0] + (e[0] - a[0]) * t)} ${n(b[1] + (e[1] - a[1]) * t)} ${n(e[0] - (f[0] - b[0]) * t)} ${n(e[1] - (f[1] - b[1]) * t)} ${n(e[0])} ${n(e[1])}`; }
  const i = m >> 1;
  return path(d + (c ? "Z" : ""), o) + (o.arrow === "end" ? head(...pts[m - 2], ...pts[m - 1], o) : "") + (o.arrow === "mid" ? head(...pts[i - 1], ...pts[i], o) : "");
};
/** A curve y = f(x) in graph units: X, Y turn units into pixels. */
export const plot = (f, a, b, X, Y, o = {}) => { const p = []; for (let i = 0; i <= 120; i++) { const x = a + ((b - a) * i) / 120, y = f(x); if (Number.isFinite(y)) p.push([X(x), Y(y)]); } return poly(p, { open: true, ...o }); };
const esc = (s) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/ /g, "\u00a0");
/** Letters centred on (x, y); y is their MIDDLE. Marks: R_1 x^2 E_{net} v^{-1} and *m* for italic.
 *  o: {s size, b bold, i italic, a "start"|"middle"|"end", r turn (clockwise), c, over "arrow"|"bar", bg:true white behind} */
export const text = (s, x, y, o = {}) => {
  const z = o.s ?? P.fs;
  let out = "", i = 0, it = o.i ?? false, wid = 0, cur = "", drop = 0;
  const flush = (dy = drop) => { if (cur) out += `<tspan${dy ? ` dy="${n(dy)}"` : ""}${it ? ' font-style="italic"' : ""}>${esc(cur)}</tspan>`; if (cur) drop = 0; cur = ""; };
  const em = (t) => [...t].reduce((a, ch) => a + (/[il.,;:'|!() ]/.test(ch) ? 0.3 : /[mwMW@]/.test(ch) ? 0.86 : /[A-Z]/.test(ch) ? 0.68 : 0.55), 0);
  s = String(s);
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\" && i + 1 < s.length) { cur += s[i + 1]; wid += em(s[i + 1]); i += 2; continue; }
    if (ch === "*") { flush(); it = !it; i++; continue; }
    if (ch === "_" || ch === "^") {
      flush();
      const end = s[i + 1] === "{" ? s.indexOf("}", i) : i + 2, t = s[i + 1] === "{" ? s.slice(i + 2, end) : s[i + 1], dy = ch === "_" ? z * 0.26 : -z * 0.38;
      out += `<tspan dy="${n(dy + drop)}" font-size="${n(z * 0.68)}"${it ? ' font-style="italic"' : ""}>${esc(t)}</tspan>`; drop = -dy; wid += em(t) * 0.68; i = s[i + 1] === "{" ? end + 1 : end; continue;
    }
    cur += ch; wid += em(ch); i++;
  }
  flush();
  wid *= z * (o.b ? 1.06 : 1);
  const a = o.a ?? "middle", left = a === "start" ? x : a === "end" ? x - wid : x - wid / 2, t = o.r ? ` transform="rotate(${n(o.r)} ${n(x)} ${n(y)})"` : "";
  const bg = o.bg ? `<rect x="${n(left - z * 0.12)}" y="${n(y - z * 0.58)}" width="${n(wid + z * 0.24)}" height="${n(z * 1.16)}" fill="white"${t}/>` : "";
  const oy = y - z * 0.62;
  const over = o.over ? `<g${t}>${line(left + z * 0.04, oy, left + wid + z * 0.06, oy, { w: P.sw * 0.7, c: o.c, h: z * 0.3, arrow: o.over === "arrow" ? "end" : undefined })}</g>` : "";
  return `${bg}<text xml:space="preserve" x="${n(x)}" y="${n(y + z * 0.35)}" font-family="Arial, Helvetica, sans-serif" font-size="${n(z)}" fill="${o.c ?? INK}" text-anchor="${a}"${o.b ? ' font-weight="bold"' : ""}${t}>${out}</text>${over}`;
};
/** Lines of text one under the other, the block centred on y. o.gap = line height */
export const lines = (arr, x, y, o = {}) => { const k = o.gap ?? (o.s ?? P.fs) * 1.25; return arr.map((s, i) => text(s, x, y + (i - (arr.length - 1) / 2) * k, o)).join(""); };
/** Fill an outline d (SVG path string) with parallel lines. */
export const hatch = (d, gap = P.sw * 5, deg = 45, o = {}) => {
  const id = `h${hid++}`;
  return `<pattern id="${id}" width="${n(gap)}" height="${n(gap)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${-deg})"><line x1="0" y1="${n(gap / 2)}" x2="${n(gap)}" y2="${n(gap / 2)}" stroke="${o.hc ?? INK}" stroke-width="${n(o.hw ?? P.sw * 0.6)}"/></pattern><path d="${d}" fill="url(#${id})" ${o.edge === false ? "" : st(o)}/>`;
};
export const g = (body, { x = 0, y = 0, r = 0, flip = false } = {}) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)})${flip ? " scale(-1 1)" : ""}">${body}</g>`;

// ---------- geometry ----------
/** Right angle mark at V between the directions of A and B */
export const right = (v, a, b, k = P.sw * 7, o = {}) => { const u = (p) => { const d = Math.hypot(p[0] - v[0], p[1] - v[1]); return [((p[0] - v[0]) / d) * k, ((p[1] - v[1]) / d) * k]; }, [p, q] = [u(a), u(b)]; return poly([[v[0] + p[0], v[1] + p[1]], [v[0] + p[0] + q[0], v[1] + p[1] + q[1]], [v[0] + q[0], v[1] + q[1]]], { open: true, ...o }); };
const deg = (v, p) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
/** Angle mark at V from ray VA to ray VB, the smaller way round; o.label, o.n arcs, o.lr label distance */
export const angle = (v, a, b, r = P.sw * 12, o = {}) => {
  let s = deg(v, a), e = deg(v, b); if ((((e - s) % 360) + 360) % 360 > 180) [s, e] = [e, s];
  const mid = s + ((((e - s) % 360) + 360) % 360) / 2;
  let out = ""; for (let i = 0; i < (o.n ?? 1); i++) out += arc(v[0], v[1], r + i * P.sw * 3, s, e, { c: o.c, w: o.w, arrow: o.arrow });
  return out + (o.label ? text(o.label, ...at(v[0], v[1], o.lr ?? r + P.fs * 0.95, mid), { s: o.s }) : "");
};
/** Equal-side ticks (k of them) on the middle of AB */
export const ticks = (a, b, k = 1, o = {}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, L = P.sw * 4, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; let s = ""; for (let i = 0; i < k; i++) { const q = (i - (k - 1) / 2) * P.sw * 3.5; s += line(mx + ux * q - uy * L, my + uy * q + ux * L, mx + ux * q + uy * L, my + uy * q - ux * L, o); } return s; };
/** A measurement: arrows both ways with the label in a gap (or o.off pixels to one side) */
export const dim = (x1, y1, x2, y2, label, o = {}) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(x2 - x1, y2 - y1), k = o.off ?? 0; return line(x1, y1, x2, y2, { arrow: "both", w: P.sw * 0.8, ...o }) + (label ? text(label, mx - ((y2 - y1) / d) * k, my + ((x2 - x1) / d) * k, { bg: !k, s: o.s, r: o.r }) : ""); };
/** Where the lines AB and CD meet */
export const meet = (a, b, c, d) => { const D = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), p = a[0] * b[1] - a[1] * b[0], q = c[0] * d[1] - c[1] * d[0]; return [(p * (c[0] - d[0]) - (a[0] - b[0]) * q) / D, (p * (c[1] - d[1]) - (a[1] - b[1]) * q) / D]; };
/** Foot of the perpendicular from P on AB */
export const foot = (p, a, b) => { const k = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2); return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]; };
export const mid = (a, b, k = 0.5) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
/** The two points where a line AB cuts a circle, nearer A first */
export const cut = (a, b, cx, cy, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], fx = a[0] - cx, fy = a[1] - cy, A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - r * r, s = Math.sqrt(B * B - 4 * A * C); return [-1, 1].map((k) => (-B + k * s) / (2 * A)).sort((p, q) => Math.abs(p) - Math.abs(q)).map((t) => [a[0] + t * dx, a[1] + t * dy]); };
/** The two touching points of the tangents from P to a circle */
export const tangents = (p, cx, cy, r) => { const d = Math.hypot(p[0] - cx, p[1] - cy), b = deg([cx, cy], p), k = (Math.acos(r / d) * 180) / Math.PI; return [at(cx, cy, r, b + k), at(cx, cy, r, b - k)]; };

// ---------- circuits: each part lies on A->B with its own leads ----------
const along = (a, b, L, draw) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, k = Math.min(L, d); return g(line(0, 0, (d - k) / 2, 0) + line((d + k) / 2, 0, d, 0) + draw((d - k) / 2, (d + k) / 2, d / 2), { x: a[0], y: a[1], r }); };
const lab = (a, b, t, o) => { if (!t) return ""; const d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = o.off ?? -P.fs * 1.15; return text(t, (a[0] + b[0]) / 2 - ((b[1] - a[1]) / d) * k, (a[1] + b[1]) / 2 + ((b[0] - a[0]) / d) * k, { s: o.s }); };
const U = () => P.fs; // part size follows the letters
/** o.label, o.off (pixels; minus = left of the way A->B), o.var = variable, o.len */
export const resistor = (a, b, o = {}) => along(a, b, o.len ?? U() * 2.8, (s, e, m) => { const H = U() * 0.36, k = (e - s) / 6, p = [[s, 0]]; for (let i = 0; i < 6; i++) p.push([s + k * (i + 0.5), i % 2 ? H : -H]); p.push([e, 0]); return poly(p, { open: true }) + (o.var ? line(s + k, H * 2.4, e - k, -H * 2.4, { arrow: "end" }) : ""); }) + lab(a, b, o.label, o);
export const inductor = (a, b, o = {}) => along(a, b, o.len ?? U() * 3, (s, e) => { const k = (e - s) / 5; let d = `M${n(s)} 0`; for (let i = 0; i < 5; i++) d += `a${n(k / 2)} ${n(k / 1.7)} 0 0 1 ${n(k)} 0`; return path(d); }) + lab(a, b, o.label, o);
export const capacitor = (a, b, o = {}) => along(a, b, o.gap ?? U() * 0.45, (s, e) => { const H = o.h ?? U() * 0.85; return line(s, -H, s, H, { w: P.sw * 1.3 }) + line(e, -H, e, H, { w: P.sw * 1.3 }) + (o.var ? line(s - H, H, e + H, -H, { arrow: "end" }) : ""); }) + lab(a, b, o.label, { off: -P.fs * 1.6, ...o });
/** k cells in a row. The LONG thin plate (plus) is on the A side unless o.plus = "b". o.signs writes + and - */
export const cell = (a, b, k = 1, o = {}) => along(a, b, U() * (k * 0.8 - 0.4), (s, e) => { const H = U() * 0.8, q = U() * 0.4; let t = ""; for (let i = 0; i < k * 2; i++) { const long = (i % 2 === 0) !== (o.plus === "b"), x = s + i * q; t += line(x, -H * (long ? 1 : 0.5), x, H * (long ? 1 : 0.5), { w: long ? P.sw : P.sw * 2.2, cap: "butt" }); } const z = U() * 0.8, sg = o.plus === "b" ? ["−", "+"] : ["+", "−"]; return t + (o.signs ? text(sg[0], s - z * 0.8, -H * 0.8, { s: z }) + text(sg[1], e + z * 0.8, -H * 0.8, { s: z }) : ""); }) + lab(a, b, o.label, { off: -P.fs * 1.6, ...o });
/** A round part: letter "A", "V", "G", "L"... , "~" for an a.c. source, "x" for a lamp */
export const meter = (a, b, t, o = {}) => { const R = o.r ?? U() * 0.85, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return along(a, b, R * 2, () => "") + circ(mx, my, R, { fill: "white" }) + (t === "~" ? path(`M${n(mx - R * 0.55)} ${n(my)}q${n(R * 0.28)} ${n(-R * 0.6)} ${n(R * 0.55)} 0t${n(R * 0.55)} 0`) : t === "x" ? line(...at(mx, my, R, 45), ...at(mx, my, R, 225)) + line(...at(mx, my, R, 135), ...at(mx, my, R, 315)) : text(t, mx, my, { s: R * 1.05 })) + lab(a, b, o.label, { off: -R - P.fs * 0.8, ...o }); };
/** Open (lifted arm) or o.closed switch; o.key = plug key ( . ) */
export const sw = (a, b, o = {}) => along(a, b, U() * (o.key ? 1.1 : 1.9), (s, e, m) => (o.key ? text("(", s, 0, { s: U() * 1.2 }) + text(")", e, 0, { s: U() * 1.2 }) + (o.closed ? dot(m, 0) : "") : dot(s, 0) + dot(e, 0) + (o.closed ? line(s, 0, e, 0) : line(s, 0, e - U() * 0.15, -U() * 0.95)))) + lab(a, b, o.label, { off: o.key ? -P.fs * 1.2 : P.fs * 1.0, ...o });
/** Diode, current flows A->B. o.led, o.zener */
export const diode = (a, b, o = {}) => along(a, b, U() * 0.95, (s, e) => { const H = U() * 0.55; return poly([[s, -H], [s, H], [e, 0]], { fill: o.fill ?? INK }) + line(e, -H, e, H) + (o.zener ? line(e, -H, e + H * 0.5, -H) + line(e, H, e - H * 0.5, H) : "") + (o.led ? line(s + H, -H * 1.3, s + H * 2, -H * 2.3, { arrow: "end" }) + line(s + H * 1.8, -H * 1.1, s + H * 2.8, -H * 2.1, { arrow: "end" }) : ""); }) + lab(a, b, o.label, o);
export const wire = (...pts) => poly(pts, { open: true });
/** Current arrow in the middle of a wire; label beside it */
export const flow = (a, b, label, o = {}) => { const k = o.at ?? 0.5, p = mid(a, b, k), d = Math.hypot(b[0] - a[0], b[1] - a[1]), h = P.sw * 6; return head(...a, p[0] + ((b[0] - a[0]) / d) * h * 0.5, p[1] + ((b[1] - a[1]) / d) * h * 0.5, { h }) + (label ? text(label, p[0] - ((b[1] - a[1]) / d) * (o.off ?? -P.fs * 0.9), p[1] + ((b[0] - a[0]) / d) * (o.off ?? -P.fs * 0.9), { s: o.s }) : ""); };

// ---------- mechanics ----------
/** Fixed surface: a line A->B with short strokes on its RIGHT side (walking A to B; under a floor drawn left to right) */
export const ground = (a, b, o = {}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, L = P.sw * 6, q = P.sw * 6, k = Math.floor(d / q); let s = line(...a, ...b); for (let i = 0; i <= k; i++) { const x = a[0] + ux * i * q, y = a[1] + uy * i * q; s += line(x, y, x - ux * L * 0.7 - uy * L, y - uy * L * 0.7 + ux * L, { w: P.sw * 0.6 }); } return s; };
export const spring = (a, b, o = {}) => along(a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.84, (s, e) => { const k = o.n ?? 8, H = o.h ?? U() * 0.5, T = (2 * k - 1) * Math.PI, R = (e - s) / (2 + T / 2.4); let d = `M${n(s)} 0`; for (let j = 1, N = k * 24; j <= N; j++) { const q = (T * j) / N; d += `L${n(s + R - R * Math.cos(q) + (R / 2.4) * q)} ${n(-H * Math.sin(q))}`; } return path(d); }) + lab(a, b, o.label, { off: -P.fs * 1.3, ...o });
/** x and y axes meeting at O, arrows at the ends. box = [left, right, top, bottom] in pixels; o.x, o.y, o.o = names */
export const axes = (O, box, o = {}) => line(box[0], O[1], box[1], O[1], { arrow: o.both ? "both" : "end" }) + line(O[0], box[3], O[0], box[2], { arrow: o.both ? "both" : "end" }) + (o.x ? text(o.x, box[1] + P.fs * 0.1, O[1] + P.fs * 0.95, { a: "end" }) : "") + (o.y ? text(o.y, O[0] - P.fs * 0.35, box[2] + P.fs * 0.4, { a: "end" }) : "") + (o.o ? text(o.o, O[0] - P.fs * 0.5, O[1] + P.fs * 0.7) : "");
/** A label with a thin line to the thing it names, ending at (x2, y2). The text sits beyond (x1, y1). */
export const label = (s, x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { w: P.sw * 0.6, c: GREY }) + (Array.isArray(s) ? lines : text)(s, x1 + (o.dx ?? (x1 > x2 ? P.fs * 0.25 : -P.fs * 0.25)), y1 + (o.dy ?? 0), { a: x1 > x2 ? "start" : "end", ...o });
/** A box with words in it */
export const box = (s, x, y, w, h, o = {}) => rect(x, y, w, h, { rx: o.rx ?? P.sw * 3, fill: o.fill ?? F.blue, c: o.c }) + (s ? lines(Array.isArray(s) ? s : [s], x + w / 2, y + h / 2, { s: o.s, b: o.b }) : "");

// ---------- chemistry ----------
/** Ring of k atoms, radius r, first atom at angle a0 (90 = top). Returns {pts, svg}. o.dbl = bonds that are double ([0,2,4] = benzene; bond i joins atom i to i+1, going clockwise), o.circle */
export const ring = (x, y, r, k = 6, a0 = 90, o = {}) => {
  const pts = Array.from({ length: k }, (_, i) => at(x, y, r, a0 - (360 / k) * i));
  let s = poly(pts, o); const q = r * 0.17;
  for (const i of o.dbl ?? []) { const [a, b] = [pts[i], pts[(i + 1) % k]], c = (p) => { const d = Math.hypot(x - p[0], y - p[1]); return [p[0] + ((x - p[0]) / d) * q * 1.15, p[1] + ((y - p[1]) / d) * q * 1.15]; }, [u, v] = [c(a), c(b)]; s += line(...mid(u, v, 0.06), ...mid(u, v, 0.94)); }
  if (o.circle) s += circ(x, y, r * 0.58);
  return { pts, svg: s };
};
/** Bond A->B of order k (1, 2, 3). o.trim = [start, end] pixels left free for letters; o.wedge, o.hash for 3-D bonds */
export const bond = (a, b, k = 1, o = {}) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, [p, q] = o.trim ?? [0, 0], A = [a[0] + ux * p, a[1] + uy * p], B = [b[0] - ux * q, b[1] - uy * q], z = o.gap ?? P.sw * 3.2;
  if (o.wedge) return poly([A, [B[0] - uy * z, B[1] + ux * z], [B[0] + uy * z, B[1] - ux * z]], { fill: INK });
  if (o.hash) { let s = ""; for (let i = 1; i <= 6; i++) { const m = mid(A, B, i / 6), w = (z * i) / 6; s += line(m[0] - uy * w, m[1] + ux * w, m[0] + uy * w, m[1] - ux * w); } return s; }
  return Array.from({ length: k }, (_, i) => { const e = (i - (k - 1) / 2) * z; return line(A[0] - uy * e, A[1] + ux * e, B[0] - uy * e, B[1] + ux * e); }).join("");
};

export async function save(body) {
  const { name, w, h } = P, scale = Math.max(1, Math.min(2.5, 1200 / w));
  // KIT_MARGIN=1 is the FINAL run: a thin white margin, so no letter or line end is cut by the frame.
  // Without it the picture lies exactly on the book's, which is what pair.py needs.
  const m = process.env.KIT_MARGIN ? Math.max(w, h) * 0.02 : 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round((w + 2 * m) * scale)}" height="${Math.round((h + 2 * m) * scale)}" viewBox="${n(-m)} ${n(-m)} ${n(w + 2 * m)} ${n(h + 2 * m)}"><rect x="${n(-m)}" y="${n(-m)}" width="${n(w + 2 * m)}" height="${n(h + 2 * m)}" fill="white"/>${body}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: "white" }).png({ palette: true, compressionLevel: 9 }).toFile(join(HERE, `${name}.png`));
}
