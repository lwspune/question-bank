import { readFileSync, writeFileSync } from "node:fs";
import { save, text } from "./afc-kit.mjs";

const S = "C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/afc";
const LIST = JSON.parse(readFileSync(`${S}/slice-1.json`, "utf8"));
const INK = "#1f2937";
const X = (x) => (x - 30) / 3, Y = (y) => (y - 18) / 3;
const nums = (s) => s.trim().split(/[ ,]+/).map(Number);
const pts = (s) => { const a = nums(s), o = []; for (let i = 0; i < a.length; i += 2) o.push(`${a[i]} ${a[i + 1]}`); return o; };
const st = (w = 4.4, extra = "") => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;
let frames = [], texts = [];

export const L = (s, w) => `<path d="M${pts(s).join("L")}" fill="none" ${st(w)}/>`;
export const P = (s, fill = "none", w) => `<path d="M${pts(s).join("L")}Z" fill="${fill}" ${st(w)}/>`;
export const Q = (d, fill = "none", w) => `<path d="${d}" fill="${fill}" ${st(w)}/>`;
export const DASH = (s, da = "22 12") => `<path d="M${pts(s).join("L")}" fill="none" ${st(4.4, `stroke-dasharray="${da}"`)}/>`;
export const R = (x1, y1, x2, y2) => P(`${x1},${y1} ${x2},${y1} ${x2},${y2} ${x1},${y2}`);
export const F = (x1, y1, x2, y2) => { frames.push([X(x1), Y(y1), X(x2), Y(y2)]); return R(x1, y1, x2, y2); };
export const C = (x, y, r, fill = "none", w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${st(w)}/>`;
export const E = (x, y, rx, ry, rot = 0, fill = "none") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${fill}" ${st()}/>`;
export const D = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
export const T = (s, x, y, size = 15, o = {}) => { texts.push([s, X(x), Y(y), { s: size, ...o }]); return ""; };
export const HEAD = (px, ax, y1 = 66, y2 = 138, size = 19) => [T("Problem", px, y1, size, { a: "start", b: true }), T("Figure", px, y2, size, { a: "start", b: true }), T("Answer", ax, y1, size, { a: "start", b: true }), T("Figures", ax, y2, size, { a: "start", b: true })].join("");
export const LAB = (xs, y, labs = ["(a)", "(b)", "(c)", "(d)"]) => xs.map((x, i) => T(labs[i], x, y)).join("");

export async function S1(i, shapes, h) {
  const q = LIST[i], name = q.name.replace(/\.png$/, "");
  const [w, h0] = q.size;
  const t = texts.map(([s, x, y, o]) => text(s, x, y, o)).join("");
  await save(name, w, h ?? h0, `<g transform="scale(${1 / 3}) translate(-30 -18)">${shapes}</g>${t}`);
  writeFileSync(`${S}/w1/${name}.json`, JSON.stringify({ i, frames }));
  frames = []; texts = [];
}
