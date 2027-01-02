/**
 * AFCAT pictures (PICTURES_SPEC.md): drawn on a canvas measured in the OLD picture's own
 * pixels, so `overlay.py` can lay the new drawing on the old one and find a wrong line.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
export const INK = "#1f2937";
const W = 1.5;
let boxes = [];
const n = (v) => Number(v.toFixed(2));
const st = (o) => `stroke="${o.c ?? INK}" stroke-width="${o.w ?? W}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}`;

/** One straight line. o: {w, c, dash, arrow:"end"|"start"|"both"} */
export const line = (x1, y1, x2, y2, o = {}) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${st(o)}/>${o.arrow === "end" || o.arrow === "both" ? head(x1, y1, x2, y2, o) : ""}${o.arrow === "start" || o.arrow === "both" ? head(x2, y2, x1, y1, o) : ""}`;
/** A filled arrow head with its tip at (x2, y2), pointing away from (x1, y1). o.h = length. */
export const head = (x1, y1, x2, y2, o = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = o.h ?? 7, s = h * 0.38;
  const bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
  return `<path d="M${n(x2)} ${n(y2)}L${n(bx - s * Math.sin(a))} ${n(by + s * Math.cos(a))}L${n(bx + s * Math.sin(a))} ${n(by - s * Math.cos(a))}Z" fill="${o.c ?? INK}"/>`;
};
/** Joined points [[x,y],...]; closed unless o.open. o.fill */
export const poly = (pts, o = {}) => `<path d="M${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join("L")}${o.open ? "" : "Z"}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const path = (d, o = {}) => `<path d="${d}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const rect = (x, y, w, h, o = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const circ = (x, y, r, o = {}) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${o.fill ?? "none"}" ${st(o)}/>`;
export const oval = (x, y, rx, ry, o = {}) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${o.fill ?? "none"}" ${st(o)}${o.r ? ` transform="rotate(${o.r} ${n(x)} ${n(y)})"` : ""}/>`;
export const dot = (x, y, r = 2) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${INK}"/>`;
/** Arc of the circle (x, y, r) from angle a to b in degrees, anticlockwise, 0 = right, 90 = up. */
export const arc = (x, y, r, a, b, o = {}) => {
  const p = (d) => [x + r * Math.cos((d * Math.PI) / 180), y - r * Math.sin((d * Math.PI) / 180)];
  const [s, e] = [p(a), p(b)];
  return path(`M${n(s[0])} ${n(s[1])}A${r} ${r} 0 ${(((b - a) % 360) + 360) % 360 > 180 ? 1 : 0} 0 ${n(e[0])} ${n(e[1])}`, o);
};
/** Text centred on (x, y): y is the MIDDLE of the letters. o: {s size, b bold, i italic, a anchor, r rotate} */
export const text = (s, x, y, o = {}) => {
  const z = o.s ?? 13, w = String(s).length * z * 0.56, left = o.a === "start" ? x : o.a === "end" ? x - w : x - w / 2;
  boxes.push(o.r ? [x - w / 2 - 2, y - w / 2 - 2, x + w / 2 + 2, y + w / 2 + 2] : [left, y - z * 0.75, left + w, y + z * 0.75]);
  return `<text x="${n(x)}" y="${n(y + z * 0.35)}" font-family="Arial, Helvetica, sans-serif" font-size="${z}" fill="${o.c ?? INK}" text-anchor="${o.a ?? "middle"}"${o.b ? ' font-weight="bold"' : ""}${o.i ? ' font-style="italic"' : ""}${o.r ? ` transform="rotate(${o.r} ${n(x)} ${n(y)})"` : ""}>${s}</text>`;
};
let hid = 0;
/** Fill an outline `d` (an SVG path string) with parallel lines `gap` apart at `deg` degrees (0 = level). */
export const hatch = (d, gap = 4, deg = 45, o = {}) => {
  const id = `h${hid++}`;
  return `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${-deg})"><line x1="0" y1="${gap / 2}" x2="${gap}" y2="${gap / 2}" stroke="${INK}" stroke-width="${o.hw ?? 0.9}"/></pattern><path d="${d}" fill="url(#${id})" ${o.edge === false ? "" : st(o)}/>`;
};
/** A group moved, turned or flipped: g(body, {x, y, r, flip}) */
export const g = (body, { x = 0, y = 0, r = 0, flip = false } = {}) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${r})${flip ? " scale(-1 1)" : ""}">${body}</g>`;

/** name without .png; w, h = the old picture's size in pixels. */
export async function save(name, w, h, body) {
  const scale = Math.max(2, Math.min(3, 1100 / w));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * scale)}" height="${Math.round(h * scale)}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: "white" }).png({ palette: true, compressionLevel: 9 }).toFile(join(HERE, `${name}.png`));
  const dir = join(HERE, ".text");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${name}.json`), JSON.stringify(boxes));
  boxes = [];
}
