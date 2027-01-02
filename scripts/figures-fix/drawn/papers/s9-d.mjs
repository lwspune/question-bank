import * as K from "./kit.mjs";
const { start, save, text, line, poly, path, circ, dot, head, curve, hatch, F, INK } = K;
const L = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
const T = (s) => (x, y) => [(x - 44) / s, (y - 24) / s];

// 2246 prism, ray from the right
{
  start("b2246", 448, 256, { fs: 19, sw: 1.8 });
  const Q = T(2.9), dot_ = { dash: "2 6", w: 2.2 };
  const A = Q(576, 78), B = Q(285, 662), C = Q(872, 662);
  const R = K.meet(A, C, Q(690, 298), Q(1242, 620)), E = K.meet(A, B, Q(432, 370), Q(98, 688));
  const S = Q(1242, 620), O = Q(98, 688);
  const ext = (p, q, x) => [x, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])];
  const X = (px) => Q(px, 0)[0];
  let s = poly([A, B, C]) + L(S, R) + L(R, E) + L(E, O);
  const ar = (a, b, px) => { const p = ext(a, b, X(px)), d = Math.hypot(b[0] - a[0], b[1] - a[1]), h = 13; return head(a[0], a[1], p[0] + ((b[0] - a[0]) / d) * h / 2, p[1] + ((b[1] - a[1]) / d) * h / 2, { h }); };
  s += ar(S, R, 1005) + ar(R, E, 530) + ar(E, O, 205);
  const Ri = ext(R, S, X(293)), Em = ext(E, O, X(732));
  s += L(R, Ri, dot_) + L(E, Em, dot_);
  const nR = [Q(495, 420), Q(862, 192)], nL = [Q(245, 218), Q(640, 545)];
  s += L(...nR, dot_) + L(...nL, dot_);
  const ix = K.meet(R, Ri, E, Em);
  s += K.angle(ix, Ri, E, 17) + text("z", ...Q(512, 262));
  s += K.angle(R, nR[1], S, 19) + text("p", ...Q(766, 292));
  s += K.angle(R, S, C, 25) + text("q", ...Q(766, 387));
  s += K.angle(E, O, B, 31) + text("x", ...Q(344, 485));
  s += K.angle(E, nL[0], O, 18) + text("y", ...Q(354, 373));
  await save(s);
}
// 2247 V graph
{
  start("b2247", 408, 381, { fs: 30, sw: 2.6 });
  const Q = T(3), q = (a, b, o) => L(Q(...a), Q(...b), o);
  let s = q([358, 1140], [358, 165]) + q([183, 1012], [1178, 1012]);
  s += poly([Q(330, 215), Q(358, 165), Q(395, 215)], { open: true }) + poly([Q(1122, 988), Q(1178, 1012), Q(1122, 1048)], { open: true });
  for (const y of [517, 767]) s += q([318, y], [400, y]);
  for (const x of [569, 812]) s += q([x, 972], [x, 1062]);
  s += poly([Q(137, 498), Q(569, 1012), Q(956, 490)], { open: true });
  for (const [t, x, y] of [["Y", 368, 80], ["X", 1222, 1014], ["0", 320, 1095], ["1", 572, 1122], ["2", 822, 1122], ["2", 272, 514], ["1", 274, 765]]) s += text(t, ...Q(x, y), { s: 34 });
  await save(s);
}
// 2248 triangle
{
  start("b2248", 466, 321, { fs: 30, sw: 2.4 });
  const Q = T(2.79);
  const A = Q(210, 650), B = Q(1218, 668), C = Q(550, 143), D = K.meet(A, B, Q(850, 0), Q(850, 900));
  let s = poly([A, B, C]) + L(C, D) + K.angle(C, A, D, 38);
  s += L(Q(195, 780), Q(1228, 791), { arrow: "both", dash: "12 5 3 5", w: 2, h: 15 });
  for (const [t, x, y] of [["A", 143, 632], ["B", 1270, 650], ["C", 573, 80], ["D", 862, 715], ["3 cm", 555, 715], ["5 cm", 757, 878], ["60°", 542, 322]]) s += text(t, ...Q(x, y));
  await save(s);
}
// 2249 three sets
{
  start("b2249", 166, 169, { fs: 15, sw: 1.3 });
  const A = [51.7, 56.5], B = [108.7, 53], C = [78.7, 114], r = 49.8;
  const circle = ([x, y]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  let s = `<clipPath id="c"><circle cx="${C[0]}" cy="${C[1]}" r="${r}"/></clipPath><g clip-path="url(#c)">${hatch(circle(A), 5, 72, { edge: false, hw: 1 })}${hatch(circle(B), 5, 72, { edge: false, hw: 1 })}</g>`;
  for (const p of [A, B, C]) s += circ(...p, r);
  s += text("*A*", 49, 27) + text("*B*", 120, 29) + text("*C*", 83, 145);
  await save(s);
}
// 2250 symmetric difference
{
  start("b2250", 293, 196, { fs: 25, sw: 2.6 });
  const r = 60, circle = (x, y) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  let s = rect(15, 14, 263, 179);
  s += `<path d="${circle(106.5, 109)}${circle(196, 109)}" fill="${F.grey}" fill-rule="evenodd"/>`;
  s += circ(106.5, 109, r) + circ(196, 109, r);
  s += text("U", 35, 40, { s: 28 }) + text("A", 89, 95, { s: 30 }) + text("B", 205, 98, { s: 30 });
  function rect(x, y, w, h) { return K.rect(x, y, w, h); }
  await save(s);
}
// 2251 ogive
{
  start("b2251", 1108, 910, { fs: 44, sw: 3.4 });
  const Q = T(1.173), q = (a, b, o) => L(Q(...a), Q(...b), o);
  let s = q([413, 955], [413, 115], { arrow: "end" }) + q([402, 943], [1287, 943], { arrow: "end" });
  [180, 308, 437, 565, 693, 822].forEach((y, i) => { s += q([397, y], [413, y]) + text(String(60 - i * 10), ...Q(392, y), { a: "end" }); });
  [598, 782, 966, 1150].forEach((x, i) => { s += q([x, 932], [x, 954]) + text(String(10 * (i + 1)), ...Q(x + 3, 996)); });
  s += curve([[413, 942], [470, 940], [505, 935], [560, 921], [600, 903], [635, 878], [663, 850], [692, 808], [716, 760], [735, 702], [750, 640], [762, 565], [773, 495], [785, 430], [798, 373], [815, 322], [836, 280], [866, 243], [900, 215], [935, 193], [972, 176]].map((p) => Q(...p)), { w: 4.4 });
  s += q([272, 312], [272, 195], { arrow: "end" }) + text("Cumulative frequency", ...Q(275, 612), { r: -90 });
  await save(s);
}
