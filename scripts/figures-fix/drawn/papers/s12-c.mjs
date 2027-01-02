import { start, save, line, poly, path, circ, dot, text, resistor, inductor, F } from "./kit.mjs";
const coil = (x1, x2, y, k, up, down) => { // series of loops, as drawn in books
  const p = (x2 - x1) / (k + 0.6); let d = `M${x1} ${y}C${x1} ${y-up} ${x1+p*1.1} ${y-up} ${x1+p*1.1} ${y}`;
  let x = x1 + p * 1.1;
  for (let i = 1; i < k; i++) { d += `C${x} ${y+down} ${x-p*0.55} ${y+down} ${x-p*0.55} ${y}C${x-p*0.55} ${y-up} ${x+p} ${y-up} ${x+p} ${y}`; x += p; }
  d += `C${x} ${y+down} ${x-p*0.55} ${y+down} ${x-p*0.55} ${y}C${x-p*0.55} ${y-up} ${x2} ${y-up} ${x2} ${y}`;
  return path(d);
};
const zig = (x1, x2, y, a, n) => { const k = (x2 - x1) / n, p = [[x1, y]]; for (let i = 0; i < n; i++) p.push([x1 + k * (i + 0.5), i % 2 ? y + a : y - a]); p.push([x2, y]); return poly(p, { open: true }); };

// 2325
{ start("b2325", 316, 207, { fs: 20, sw: 2.2 });
  await save(poly([[126,20],[28,20],[28,64]], { open: true }) + coil(126, 213, 20, 4, 16, 13) + poly([[213,20],[310,20],[310,143],[193,143]], { open: true }) + poly([[147,143],[28,143],[28,100]], { open: true })
    + circ(28,82,18,{ fill: F.grey }) + line(20,91,37,73,{arrow:"end",h:9}) + circ(170,143,23,{ fill: F.grey }) + path("M151 143C157 131 164 131 170 143S183 155 189 143")
    + text("*L*", 170, 45) + text("*A*", 59, 82) + text("*V*", 170, 184)); }

// 2326
{ start("b2326", 342, 240, { fs: 22, sw: 2.4 });
  const arr = (x1, x2) => { const s = x2 > x1 ? 1 : -1; return line(x1,108,x2,108) + poly([[x2-s*7,101],[x2,108],[x2-s*7,115]], { open: true }); };
  await save(poly([[57,27],[7,27],[7,191],[135,191]], { open: true }) + coil(57, 135, 27, 5, 17, 11) + line(135,27,170,27) + line(170,8,170,47) + line(183,8,183,47) + line(183,27,227,27)
    + zig(227, 273, 27, 13, 12) + poly([[273,27],[336,27],[336,191],[169,191]], { open: true }) + circ(152,191,17) + text("~", 152, 190, { s: 26 }) + text("*V*", 154, 225)
    + arr(30,10) + text("40 V", 58, 108) + arr(86,105) + arr(138,123) + text("10 V", 172, 108) + arr(207,229) + arr(264,243) + text("40 V", 286, 108) + arr(313,334)); }

// 2331: the old crop lost the top labels and the cell; drawn whole from the printed page (test 13305, Q13)
{ start("b2331", 401, 262, { fs: 21, sw: 2 });
  await save(poly([[94,48],[32,48],[32,238],[128,238]], { open: true }) + zig(94, 156, 48, 9, 8) + line(156,48,264,48) + zig(264, 326, 48, 9, 8) + poly([[326,48],[372,48],[372,238],[141,238]], { open: true })
    + line(128,219,128,257) + line(141,229,141,247,{ w: 4 }) + text("4 V", 164, 222, { s: 23 })
    + text("*X*", 125, 22, { s: 23 }) + text("*R* = 4 Ω", 295, 22, { s: 23 })
    + path("M202 48V60C202 73 205 82 212 82") + circ(222,94,17) + text("*G*", 222, 94) + path("M221 111C219 119 217 126 219 132C222 140 229 143 230 150") + line(230,148,230,163,{arrow:"end",h:12})
    + line(32,165,372,165) + line(33,144,216,144,{arrow:"both",h:12}) + line(233,144,371,144,{arrow:"both",h:12})
    + text("60 cm", 125, 129, { s: 23 }) + text("40 cm", 302, 129, { s: 23 }) + text("*A*", 14, 166, { s: 23 }) + text("*B*", 388, 166, { s: 23 })); }

// 2332
{ start("b2332", 436, 191, { fs: 22, sw: 2.2 });
  const chev = (x, y) => poly([[x-8,y-8],[x+2,y],[x-8,y+8]], { open: true });
  await save(circ(18,93,5) + circ(426,93,5) + line(23,93,83,93) + zig(83,125,93,10,8) + line(125,93,176,93) + poly([[176,93],[207,44],[237,44]], { open: true }) + zig(237,279,44,10,8) + poly([[279,44],[308,44],[338,93]], { open: true })
    + poly([[176,93],[207,142],[237,142]], { open: true }) + zig(237,279,142,10,8) + poly([[279,142],[308,142],[338,93]], { open: true }) + line(338,93,421,93)
    + chev(68,93) + chev(228,44) + chev(225,142)
    + text("*r*_1", 107, 66) + text("*i*_1", 53, 121) + text("*A*", 14, 116) + text("*B*", 422, 116) + text("*i*_2", 218, 19) + text("*r*_2", 262, 17) + text("*i*_3", 216, 170) + text("*r*_3", 256, 170)); }
