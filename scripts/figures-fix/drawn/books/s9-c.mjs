import { go, A, line, path, poly, curve, circ, rect, dot, text, lines, F, INK, GREY, BLUE, RED, PURPLE } from "./s9-h.mjs";

await go(370, 999, 2486, 0.6035, 22, 2.6, () => {
  const e = (x, y, w, h) => rect(x, y, w, h, { c: PURPLE, w: 3.4 });
  const f = (x, y, w, h) => rect(x, y, w, h, { fill: F.sky });
  const dbl = (x, a, b) => line(x, a, x, b, { arrow: "both", h: 10 });
  const T = (s, x, y, o = {}) => text(s, x, y, { a: "start", ...o });
  return rect(186, 236, 76, 171) + f(186, 322, 76, 85) + text("s-band", 221, 424) + text("(a)", 221, 454) +
    rect(352, 239, 53, 21) + f(352, 260, 76, 149) + e(405, 71, 75, 189) + f(405, 260, 75, 21) + text("p-band", 551, 149) + text("s-band", 487, 372) + text("overlapping bands", 427, 424) + text("(b)", 427, 454) + text("Fig. 1.23", 345, 497) +
    e(185, 575, 58, 157) + f(185, 828, 59, 123) + dbl(215, 734, 826) + T("Empty conduction band", 268, 677) + A(255, 778, 220, 778, { h: 10 }) + T("Forbidden zone", 281, 768, { s: 20 }) + T("(Large energy gap)", 281, 793, { s: 20 }) + T("Filled valence band", 269, 890) + text("Fig. 1.24", 345, 995) +
    e(179, 1080, 67, 162) + f(179, 1280, 65, 138) + dbl(209, 1244, 1278) + T("Empty conduction band", 281, 1132, { s: 25 }) + A(268, 1263, 226, 1263, { h: 10 }) + T("Small energy gap", 280, 1261, { s: 25 }) + T("Filled valence band", 293, 1365, { s: 25 }) + text("Fig. 1.25", 345, 1478);
});

await go(371, 919, 669, 1.416, 54, 3.4, () => {
  const sq = (x, y) => rect(x - 4, y - 4, 8, 8, { fill: INK, edge: false });
  const at = [[[328,165],[476,164],[623,164],[771,162]],[[332,318],[480,318],[627,317],[776,315]],[[333,470],[482,469],[629,468],[777,467]],[[338,624],[486,623],[633,622],[781,621]]];
  return at.flat().map(([x, y]) => circ(x, y, 45, { fill: x === 627 && y === 317 ? F.yellow : F.sky })).join("") + text("P", 627, 319) +
    [[402,167],[550,167],[698,165],[845,165],[404,320],[551,318],[697,314],[845,316],[403,473],[555,473],[702,470],[850,470],[407,625],[556,625],[703,622],[850,622]].map(([x, y]) => sq(x, y - 8) + sq(x, y + 8)).join("") +
    [[478,241],[626,240],[771,240],[488,395],[628,395],[774,395],[482,548],[630,547],[776,547]].map(([x, y]) => sq(x - 8, y) + sq(x + 8, y)).join("") + sq(697, 238) +
    A(895, 183, 716, 243, { w: 6, h: 24 }) + text("Mobile", 912, 182, { a: "start" }) + text("electron", 912, 243, { a: "start" }) + text("Fig. 1.26", 650, 760, { s: 44 });
});

await go(372, 916, 633, 1.423, 46, 3.4, () => {
  const an = [[225,208],[408,208],[581,208],[316,301],[489,297],[677,299],[222,387],[404,388],[578,387],[313,473],[488,479],[673,478],[227,566],[411,567],[583,566],[318,652],[493,658],[678,657]];
  const cat = [[314,208],[683,206],[223,299],[401,299],[574,299],[313,388,1],[489,387],[674,386],[219,479],[581,481],[317,567,1],[495,566],[680,565],[224,658],[413,661],[586,661],[441,333],[533,612,1]];
  const T = (s, x, y) => text(s, x, y, { a: "start" });
  const L = (...p) => poly(p, { open: true, w: 6 });
  return rect(171, 162, 565, 539, { w: 7 }) +
    an.map(([x, y]) => circ(x, y, 31, { fill: F.orange }) + line(x - 9, y, x + 9, y, { w: 6, cap: "butt" })).join("") +
    cat.map(([x, y, t]) => circ(x, y, 18, { fill: F.sky, w: t ? 7 : 3 }) + line(x - 9, y, x + 9, y, { w: 4, cap: "butt" }) + line(x, y - 9, x, y + 9, { w: 4, cap: "butt" })).join("") +
    L([806,149],[493,148],[493,170]) + A(493, 160, 493, 190, { w: 6, h: 20 }) + A(786, 337, 468, 337, { w: 6, h: 22 }) +
    L([815,520],[408,520],[408,505]) + A(408, 515, 408, 494, { w: 6, h: 20 }) + A(812, 612, 562, 612, { w: 6, h: 22 }) +
    T("Vacancy of cation", 817, 150) + T("Cation", 813, 337) + T("at interstitial site", 813, 394) + T("Vacancy of cation", 820, 515) + T("Cation at", 825, 612) + T("interstitial site", 825, 668) +
    text("Fig. 1.16", 690, 770, { s: 40 });
});

const pink = "#be185d", blue = "#0284c7";
await go(373, 381, 365, 3.0, 40, 6, () => {
  const e = (x, y) => rect(x, y, 215, 363, { c: PURPLE, w: 16 }), f = (x, y) => rect(x, y, 215, 363, { fill: F.sky, w: 18 });
  return e(90, 217) + f(90, 580) + e(522, 72) + f(518, 711) + e(939, 170) + f(932, 636);
});

/** spheres of the lower layer behind (dashed or dotted where hidden) the upper ones */
const holes = (id, lower, lr, upper, ur, dash) => {
  const under = lower.map(([x, y]) => circ(x, y, lr, { c: blue, w: 9 })).join("");
  const clip = `<clipPath id="${id}">${upper.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${ur}"/>`).join("")}</clipPath>`;
  return under + upper.map(([x, y]) => circ(x, y, ur, { fill: "white", edge: false })).join("") + clip +
    `<g clip-path="url(#${id})">${lower.map(([x, y]) => circ(x, y, lr, { c: dash.c, w: 9, dash: dash.d, cap: "butt" })).join("")}</g>` +
    upper.map(([x, y]) => circ(x, y, ur, { c: pink, w: 15 })).join("");
};
const tetra = (a, b, c, o) => [[a, b], [b, c], [c, a]].map(([p, q]) => line(...p, ...q, { w: 8 })).join("") + [a, b, c].map((p) => line(...p, ...o, { w: 15 })).join("");

await go(374, 924, 609, 1.407, 62, 6, () =>
  holes("h374", [[345,270],[219,478],[473,478]], 125, [[346,386]], 127, { c: INK, d: "20 12" }) +
  A(508, 214, 351, 401, { w: 9, h: 34 }) + text("Tetrahedral", 528, 187, { a: "start" }) + text("hole", 545, 260, { a: "start" }) +
  tetra([1028,124], [772,552], [1286,552], [1028,413]) + text("Tetrahedron", 1055, 666) + text("Fig. 1.6", 650, 780, { s: 48 }));

await go(375, 113, 396, 3.0, 30, 6, () =>
  rect(89, 80, 255, 432, { c: PURPLE, w: 18 }) + rect(86, 751, 255, 427, { fill: F.sky, w: 19 }) + line(216, 525, 216, 740, { arrow: "both", w: 10, h: 36 }));

await go(376, 651, 697, 1.867, 62, 6, () => {
  const t = (s, x, y) => text(s, x, y);
  const tet = [[989,45],[737,471],[1244,471]];
  const N = [722,810], O = [1147,810], M = [722,1213], P = [1147,1213], Q = [937,897], R = [942,1137];
  return holes("h376a", [[311,186],[186,397],[439,397]], 123, [[312,305]], 127, { c: INK, d: "18 11" }) +
    A(473, 135, 318, 320, { w: 9, h: 32 }) + text("Tetrahedral", 492, 106, { a: "start" }) + text("hole", 508, 178, { a: "start" }) +
    tetra(...tet, [989,329]) + t("Tetrahedron", 1016, 580) + line(165, 660, 1138, 660, { c: "#d1d5db", w: 4 }) +
    holes("h376b", [[310,901],[199,1073],[415,1073]], 103, [[201,956],[409,956],[313,1125]], 101, { c: blue, d: "9 9" }) +
    [["N",303,849],["Q",154,934],["O",453,941],["M",160,1108],["R",457,1090],["P",306,1182]].map((a) => t(...a)).join("") +
    text("Octahedral", 423, 733, { a: "start" }) + text("hole", 438, 800, { a: "start" }) + A(417, 822, 303, 1022, { w: 5, h: 24 }) +
    poly([N, O, P, M], { w: 10 }) + [N, O, M, P].map((p) => line(...p, ...Q, { w: 13 }) + line(...p, ...R, { w: 8, dash: "22 13", cap: "butt" })).join("") +
    [["N",686,803],["O",1188,800],["M",684,1240],["P",1181,1243],["Q",937,855],["R",947,1175]].map((a) => t(...a)).join("") + text("Octahedron", 948, 1288, { s: 52 });
});
