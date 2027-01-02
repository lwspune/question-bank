import * as K from "./kit.mjs";
import { pic } from "./s10-h.mjs";
const { line, poly, path, curve, text, dot, circ, oval, F, INK, GREY } = K;
const G = "#4d7c0f", Y = "#facc15", YE = "#854d0e";

await pic(2267, 274, 318, (P) => {
  const stalk = (pts, w = 1.4) => curve(pts, { c: G, w: P.sw * w });
  const flower = (x, y, r, turn = 0) => [0, 72, 144, 216, 288].map((a) => { const [px, py] = K.on(x, y, r * 0.55, a + 90 + turn); return oval(px, py, r * 0.55, r * 0.4, { fill: Y, c: YE, r: -(a + 90 + turn) }); }).join("") + circ(x, y, r * 0.22, { fill: "#a16207", c: YE }) + [-1, 0, 1].map((k) => line(x, y, x + k * r * 0.35, y - r * 0.45, { c: YE, w: P.sw * 0.8 })).join("");
  const bud = (x, y, r) => circ(x, y, r, { fill: Y, c: YE }) + path(`M${x - r * 0.7} ${y + r * 0.7}Q${x} ${y + r * 0.1} ${x + r * 0.7} ${y + r * 0.7}`, { c: G });
  let s = stalk([[468, 955], [448, 780], [432, 650], [428, 480], [418, 330], [400, 200], [395, 70]], 3.4);
  // buds near the tip: short stalks
  for (const [x, y, ax, ay, r] of [[395, 48, 395, 80, 20], [350, 72, 397, 108, 22], [445, 78, 398, 120, 22], [330, 128, 400, 165, 25], [465, 135, 403, 185, 25], [345, 195, 408, 235, 27], [470, 205, 410, 250, 27]]) s += stalk([[ax, ay], [(ax + x) / 2, (ay + y) / 2 + 8], [x, y]]) + bud(x, y, r);
  // opening and open flowers lower down: longer stalks
  for (const [x, y, ax, ay] of [[235, 235, 416, 330], [610, 250, 418, 345], [150, 370, 424, 440], [670, 390, 425, 455], [120, 500, 428, 550], [690, 515, 429, 565], [200, 610, 430, 640], [620, 655, 431, 655], [335, 570, 431, 665], [545, 545, 429, 600], [300, 360, 421, 390], [545, 340, 420, 375]]) {
    s += stalk([[ax, ay], [(ax + x) / 2, (ay + y) / 2 + 22], [x, y]]) + flower(x, y, y > 330 ? 48 : 36, x % 60);
  }
  // compound leaves at the base
  const leaf = (pts, n) => { let t = stalk(pts); const [a, b] = [pts[0], pts[pts.length - 1]]; for (let i = 1; i <= n; i++) { const k = i / (n + 0.4), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k, ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; for (const m of [-1, 1]) { const q = ((ang + m * 70) * Math.PI) / 180, cx = x + Math.cos(q) * 34, cy = y + Math.sin(q) * 34; t += oval(cx, cy, 32, 17, { fill: "#86b55a", c: G, r: ang + m * 70 }) + line(x, y, cx + Math.cos(q) * 24, cy + Math.sin(q) * 24, { c: G, w: P.sw * 0.7 }); } } return t; };
  s += leaf([[442, 760], [250, 830], [90, 775]], 4) + leaf([[455, 850], [270, 890], [110, 915]], 3) + leaf([[450, 815], [660, 800], [830, 715]], 4) + leaf([[462, 905], [560, 850], [760, 880]], 3);
  return s;
}, { sw: 1.3 });

await pic(2269, 235, 245, (P) => {
  let s = oval(434, 98, 270, 49, { fill: F.grey }) + text("Primary acceptor", 434, 100);
  s += poly([[404, 518], [404, 215], [393, 215], [434, 150], [482, 215], [468, 215], [468, 518]], { fill: F.dark });
  s += poly([[140, 425], [152, 412], [168, 414], [280, 548], [142, 440]], { fill: "#4b5563" });
  for (const [x, y] of [[277, 540], [353, 515], [435, 532], [508, 501], [597, 520], [226, 576], [360, 560], [522, 548], [598, 570], [296, 598], [450, 580], [530, 603], [230, 628], [380, 608], [456, 631], [600, 628], [301, 642], [533, 654], [382, 663], [460, 680], [402, 716]]) {
    if (!(x === 296 || x === 450 || true)) continue;
    s += oval(x, y, 34, 22, { fill: F.grey });
  }
  s += poly([[277, 543], [298, 598], [378, 606], [448, 578], [438, 534]], { open: true });
  s += line(548, 397, 448, 518) + line(710, 561, 620, 524) + line(710, 561, 624, 570) + line(710, 561, 622, 620);
  s += text("Photon", 120, 383) + text("A", 566, 383) + text("B", 728, 562);
  return s;
}, { fs: 14, sw: 1.1 });

await pic(2276, 324, 148, (P) => {
  const jar = (dx) => {
    let s = oval(368 + dx, 56, 27, 24) + path(`M${248 + dx} 420L${248 + dx} 170C${248 + dx} 110 ${290 + dx} 72 ${368 + dx} 72C${446 + dx} 72 ${490 + dx} 110 ${490 + dx} 170L${490 + dx} 420`, {}) + oval(370 + dx, 420, 121, 35);
    const leaf = (d, v) => path(d, { fill: F.green }) + path(v, { w: P.sw * 0.6 });
    s += line(322 + dx, 335, 320 + dx, 300);
    s += leaf(`M${318 + dx} 320C${270 + dx} 300 ${255 + dx} 270 ${262 + dx} 238C${300 + dx} 250 ${322 + dx} 280 ${318 + dx} 320Z`, `M${318 + dx} 320L${272 + dx} 250`);
    s += leaf(`M${320 + dx} 325C${285 + dx} 280 ${280 + dx} 220 ${322 + dx} 170C${355 + dx} 220 ${352 + dx} 280 ${320 + dx} 325Z`, `M${320 + dx} 325L${321 + dx} 188M${321 + dx} 250L${300 + dx} 222M${321 + dx} 280L${342 + dx} 252`);
    s += leaf(`M${325 + dx} 320C${325 + dx} 270 ${340 + dx} 215 ${374 + dx} 185C${385 + dx} 235 ${368 + dx} 295 ${325 + dx} 320Z`, `M${325 + dx} 320L${368 + dx} 205`);
    s += path(`M${298 + dx} 335L${298 + dx} 415Q${322 + dx} 425 ${345 + dx} 415L${345 + dx} 335`, { fill: F.grey }) + oval(321.5 + dx, 335, 23.5, 7, { fill: F.grey });
    s += path(`M${402 + dx} 385L${402 + dx} 315Q${420 + dx} 305 ${438 + dx} 315L${438 + dx} 385`, { fill: "#ffffff" }) + oval(420 + dx, 315, 18, 6) + line(420 + dx, 310, 420 + dx, 298);
    s += path(`M${420 + dx} 255C${438 + dx} 280 ${434 + dx} 300 ${420 + dx} 300C${406 + dx} 300 ${402 + dx} 282 ${420 + dx} 255Z`, { fill: F.orange });
    s += path(`M${308 + dx} 435C${300 + dx} 395 ${345 + dx} 378 ${385 + dx} 385C${400 + dx} 385 ${405 + dx} 395 ${408 + dx} 398L${435 + dx} 415L${430 + dx} 422L${400 + dx} 425C${385 + dx} 440 ${330 + dx} 445 ${308 + dx} 435Z`, { fill: F.dark });
    s += circ(398 + dx, 390, 9, { fill: F.dark }) + dot(415 + dx, 408, { r: 4 }) + path(`M${310 + dx} 434C${285 + dx} 440 ${280 + dx} 425 ${285 + dx} 415`, {});
    return s;
  };
  return jar(0) + jar(379) + line(510, 265, 615, 265, { arrow: "end", w: P.sw * 3, h: 34 });
}, { sw: 1.2 });
