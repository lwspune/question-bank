import { start, save, line, path, dot, arc, on, F, BLUE, INK } from "./kit.mjs";
import { mirror, ah, atX, ray, dash, ang, L } from "./s2-lib.mjs";
{ // 2036
  start("b2036", 395, 202, { fs: 22, sw: 1.9 });
  let s = path("M234.5 14C245 30 248 70 248 103C248 136 245 176 234.5 193C224 176 221 136 221 103C221 70 224 30 234.5 14Z", { fill: F.grey, w: 2.6 });
  s += line(13, 103, 395, 103, { w: 2.6 });
  const S = [11, 64], F1 = [91, 103], H = atX(S, F1, 234.5);
  s += ray(S, H, { c: INK, w: 3 }) + ray(H, [395, H[1]], { c: INK, w: 3 });
  s += ah(S, H, atX(S, F1, 64), { c: INK }) + ah(H, [395, H[1]], [351, H[1]], { c: INK });
  for (const x of [91, 234.5, 377]) s += dot(x, 103, { r: 4.5 });
  s += L("O", 234, 89) + L("F_1", 94, 129) + L("F_2", 378, 129);
  await save(s);
}
{ // 2037
  start("b2037", 322, 241, { fs: 20, sw: 1.7 });
  const c = [62, 131], R = 217;
  let s = mirror(c, R, ang(c, [259, 214]), ang(c, [259, 44]), 15, 2.4);
  s += line(4, 131, 279, 131);
  const A = [62, 77], A1 = [62, 185], Fp = [167, 131];
  const x = 62 + Math.sqrt(R * R - 54 * 54), D = [x, 77], E = [x, 185];
  s += ray([4, 77], D) + ray(A, E) + ray(D, A1) + ray(E, [4, 185]);
  s += ah([4, 77], D, [171, 77], { h: 13 }) + ah(A, E, atX(A, E, 125), { h: 13 }) + ah(A, E, E, { h: 13 }) + ah(D, A1, atX(D, A1, 99), { h: 13 }) + ah(E, [4, 185], [160, 185], { h: 13 }) + ah(E, [4, 185], [16, 185], { h: 13 });
  s += line(62, 131, 62, 81, { arrow: "end", c: BLUE, w: 3, h: 12 }) + line(62, 131, 62, 181, { arrow: "end", w: 3, h: 12 });
  s += dot(...Fp, { r: 4 }) + dot(279, 131, { r: 4 });
  s += L("M", 267, 24) + L("D", 299, 68) + L("P", 308, 131) + L("E", 302, 182) + L("N", 276, 230) + L("A", 60, 59) + L("B", 45, 118) + L("B'", 44, 153) + L("C", 76, 148) + L("F", 166, 155) + L("A'", 66, 207);
  await save(s);
}
{ // 2039
  start("b2039", 369, 269, { fs: 22, sw: 1.8 });
  const c = [146, 130], R = 173.7;
  let s = mirror(c, R, ang(c, [276, 250]), ang(c, [276, 18]), 14, 3);
  s += ray([11, 130], [320, 130], { w: 3 });
  const S = [11, 13], Fp = [232, 130], H = atX(S, Fp, 146 + Math.sqrt(R * R - 43.4 ** 2));
  s += ray(S, H, { w: 3 }) + ray(H, [14, H[1]], { w: 3 }) + dash(c, H, { c: BLUE, dash: "7 6", w: 2.6 });
  s += ah(S, H, atX(S, Fp, 130), { h: 16 }) + ah(H, [14, H[1]], [99, H[1]], { h: 16 });
  const n = ang(H, c), i = ang(H, Fp);
  s += arc(H[0], H[1], 55, i, n, { w: 1.8 }) + arc(H[0], H[1], 55, n, 180, { w: 1.8 });
  s += L("i", 251, 151) + L("r", 251, 165, { s: 20 });
  for (const p of [c, Fp, [320, 130]]) s += dot(...p, { r: 5 });
  s += L("C", 144, 150) + L("F", 226, 147) + L("P", 352, 129);
  await save(s);
}
