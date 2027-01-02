// 2090: the chain in the question has three nucleotides (A, T, G); the old picture was the book's general one with a fourth (C)
import { start, save, line, poly, path, circ, text } from "./kit.mjs";
start("b2090", 1030, 336, { fs: 30, sw: 2.2 });
let s = text("5\u2032 phosphate", 158, 40) + line(163, 58, 163, 99);
[["A", 0, 0, true], ["T", 281, 17, false], ["G", 561, 36, true]].forEach(([b, dx, dy, big], i) => {
  const X = (x) => x + dx, Y = (y) => y + dy;
  s += line(X(188), Y(123), X(232), Y(123)) + line(X(256), Y(123), X(301), Y(123)) + circ(X(163), Y(123), 25, { fill: "#ecfccb" }) + text("P", X(163), Y(123));
  s += text("C", X(244), Y(121)) + text("H", X(244), Y(82)) + text("H", X(244), Y(160)) + line(X(244), Y(96), X(244), Y(107)) + line(X(244), Y(135), X(244), Y(146));
  s += poly([[X(273), Y(166)], [X(301), Y(123)], [X(346), Y(139)], [X(346), Y(194)], [X(301), Y(211)]], { fill: "#fecaca" });
  s += line(X(346), Y(194), X(366), Y(194)) + line(X(301), Y(211), X(232), Y(211));
  s += big ? path(`M${X(217)} ${Y(211)}H${X(248)}V${Y(236)}H${X(256)}V${Y(284)}H${X(208)}V${Y(236)}H${X(217)}Z`, { fill: "#fed7aa" }) : path(`M${X(208)} ${Y(211)}H${X(256)}V${Y(260)}H${X(208)}Z`, { fill: "#e0e7ff" });
  s += text(b, X(232), Y(big ? 261 : 236));
  s += i < 2 ? line(X(346), Y(139), X(419), Y(139)) : line(X(346), Y(139), X(366), Y(139)) + text("OH", X(390), Y(139)) + text("3\u2032 hydroxyl", X(393), Y(68)) + line(X(381), Y(86), X(381), Y(122));
});
await save(s);
