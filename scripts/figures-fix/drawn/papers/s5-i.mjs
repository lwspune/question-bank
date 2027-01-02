// 2100: one mature pollen grain, as the solution describes it (the old picture was the book's four-stage series)
import { start, save, line, path, circ, oval, text } from "./kit.mjs";
start("b2100", 560, 400, { fs: 22, sw: 2 });
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const cx = 200, cy = 200, at = (r, a) => `${cx + r * Math.cos((a * Math.PI) / 180)} ${cy + r * Math.sin((a * Math.PI) / 180)}`;
let s = "";
// exine: thick outer wall in three pieces, the gaps are germ pores
for (const [a, b] of [[-82, 30], [38, 150], [158, 270]]) s += path(`M${at(168, a)}A168 168 0 0 1 ${at(168, b)}L${at(150, b)}A150 150 0 0 0 ${at(150, a)}Z`, { fill: "#d9a441" });
s += circ(cx, cy, 148, { fill: "#fef3c7" }) + circ(cx, cy, 139, { fill: "#ecfccb" });
for (let i = 0; i < 420; i++) { const a = rnd() * 360, r = 132 * Math.sqrt(rnd()), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); s += circ(x, y, 1.5, { fill: "#a3b56a", edge: false }); }
// vegetative cell nucleus: irregular
s += path("M150 120C172 98 208 104 214 124C232 132 236 158 218 168C208 186 178 176 170 166C148 172 130 150 150 120Z", { fill: "#fda4af" }) + circ(186, 140, 8, { fill: "#9f1239" });
// generative cell: spindle shaped, floating in the cytoplasm of the vegetative cell
s += path("M122 262C160 222 228 222 266 262C228 298 160 298 122 262Z", { fill: "#fef9c3" }) + oval(194, 261, 24, 17, { fill: "#fda4af" }) + circ(196, 261, 6, { fill: "#9f1239" });
const L = (t, y, x, yy) => { s += line(392, y, x, yy, { w: 1.4 }) + text(t, 400, y, { a: "start" }); };
L("Exine", 70, 304, 78); L("Intine", 122, 324, 128); L("Vegetative cell", 178, 292, 190); L("Generative cell", 250, 240, 259); L("Germ pore", 318, 333, 289);
await save(s);
