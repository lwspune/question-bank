import * as K from "./kit.mjs";
// coordinates read off the ruler sheet in its own pixels: k = sheet pixels per picture pixel
export async function sheet(i, w, h, k, fs, sw, fn) {
  K.start(`b${i}`, w, h, { fs: fs / k, sw: sw / k });
  const P = fs, W = sw;
  const t = (s, x, y, o = {}) => K.text(s.replace(/(\*[^*]+\*) /g, "$1\u200b ").replace(/([_^](?:\{[^}]*\}|.)) /g, "$1\u200b ").replace(/ (\*[^*]+\*(?:\^\{[^}]*\})?)/g, "\u00a0\u200b$1"), x, y, { s: P, ...o });
  const l = (a, b, c, d, o = {}) => K.line(a, b, c, d, { w: W, ...o });
  const pa = (d, o = {}) => K.path(d, { w: W, ...o });
  const open = (a, b, c, d, o = {}) => { const an = Math.atan2(d - b, c - a), L = W * 5.5; return pa(`M${c - L * Math.cos(an - 0.65)} ${d - L * Math.sin(an - 0.65)}L${c} ${d}L${c - L * Math.cos(an + 0.65)} ${d - L * Math.sin(an + 0.65)}`, { cap: "butt", ...o }); };
  const body = fn({ t, l, pa, open, dot: (x, y, r, o = {}) => K.dot(x, y, { r, ...o }) });
  await K.save(`<g transform="scale(${1 / k}) translate(-44 -24)">${body}</g>`);
}
// coordinates read as sheet pixels times picture/sheet size (mode "disp": plain sheet pixels): put them back on the ruler
export const onRuler = (body, w, h, k, mode, dy = 0) => {
  const sx = mode === "disp" ? 1 / k : (44 + w * k) / (w * k), sy = mode === "disp" ? 1 / k : (24 + h * k) / (h * k);
  return `<g transform="translate(${-44 / k} ${-24 / k + dy}) scale(${sx} ${sy})">${body}</g>`;
};
