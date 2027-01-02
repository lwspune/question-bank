import * as K from "./kit.mjs";
// draws in the coordinates of the ruler sheet: s = sheet pixels per old pixel
// top = extra room above the book's picture, in sheet pixels
export const pic = async (i, w, h, s, fs, sw, body, top = 0) => {
  K.start("b" + i, w, Math.round(h + top / s), { fs: fs * s, sw: sw * s });
  await K.save(`<g transform="scale(${1 / s}) translate(-44 ${top - 24})">${body()}</g>`);
};
export const cr = (p) => { let d = ""; const q = (i) => p[Math.max(0, Math.min(p.length - 1, i))]; for (let i = 0; i < p.length - 1; i++) { const [a, b, e, f] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${(b[0] + (e[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (e[1] - a[1]) / 6).toFixed(1)} ${(e[0] - (f[0] - b[0]) / 6).toFixed(1)} ${(e[1] - (f[1] - b[1]) / 6).toFixed(1)} ${e[0]} ${e[1]}`; } return d; };
