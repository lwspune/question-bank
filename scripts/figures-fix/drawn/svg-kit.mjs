/**
 * Helpers for figures drawn as SVG: shapes, labels, icons, and saving a PNG.
 * Used by the batch files beside this one (PICTURES_SPEC.md).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(HERE, "..", "..", "..");
export const INK = "#1f2937", BLUE = "#1d4ed8", PALE = "#dbeafe", SKY = "#93c5fd";

// ---- small helpers -------------------------------------------------------
export const f = (n) => Number(n.toFixed(2));
export const line = (a, b, o = {}) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.arrow ? 'marker-end="url(#ah)"' : ""} stroke-linecap="round"/>`;
export const poly = (pts, o = {}) => `<path d="M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L")}${o.open ? "" : "Z"}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" stroke-linejoin="round" ${o.arrow ? 'marker-end="url(#ah)"' : ""}/>`;
export const path = (d, o = {}) => `<path d="${d}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" stroke-linecap="round" stroke-linejoin="round" ${o.arrow ? 'marker-end="url(#ah)"' : ""}/>`;
export const circ = (c, r, o = {}) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${r}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}"/>`;
export const text = (s, x, y, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-family="Arial, Helvetica, sans-serif" font-size="${o.s ?? 24}" fill="${o.c ?? INK}" text-anchor="${o.a ?? "middle"}" ${o.b ? 'font-weight="bold"' : ""} ${o.i ? 'font-style="italic"' : ""} ${o.r ? `transform="rotate(${o.r} ${f(x)} ${f(y)})"` : ""} ${o.halo ? 'stroke="white" stroke-width="4" paint-order="stroke"' : ""}>${s}</text>`;
export const lines = (arr, x, y, o = {}) => arr.map((s, i) => text(s, x, y + i * (o.s ?? 24) * 1.2, o)).join("");
export const sub = (a, b) => `${a}<tspan dy="6" font-size="70%">${b}</tspan>`;

const icons = {};
export async function loadIcons(names) {
  for (const n of names) {
    const src = readFileSync(join(ROOT, "node_modules/lucide-react/dist/esm/icons", `${n}.js`), "utf8");
    const nodes = [...src.matchAll(/\[\s*"(path|circle|rect|line|ellipse|polyline|polygon)",\s*\{([^}]*)\}\s*\]/g)];
    if (!nodes.length) throw new Error(`no shapes in icon ${n}`);
    icons[n] = nodes.map(([, tag, body]) => `<${tag} ${[...body.matchAll(/(\w+): "([^"]*)"/g)].filter((m) => m[1] !== "key").map((m) => `${m[1]}="${m[2]}"`).join(" ")}/>`).join("");
  }
}
/** A lucide icon centred on (x, y), `size` pixels across. */
export const icon = (n, x, y, size, o = {}) => `<g transform="translate(${f(x - size / 2)} ${f(y - size / 2)}) scale(${f(size / 24 * (o.flip ? -1 : 1))} ${f(size / 24)})${o.flip ? " translate(-24 0)" : ""}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 1.6}" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</g>`;

export async function save(name, w, h, body, scale = 1.5) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: "white" }).png({ palette: true, compressionLevel: 9 }).toFile(join(HERE, `${name}.png`));
  console.log(`${name}.png`);
}
export const polar = (c, r, deg) => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
