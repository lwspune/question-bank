import * as k from "./kit.mjs";
import { begin } from "./s4-h.mjs";
const { line, poly, path, rect, circ, dot, text, curve, head, ground, F, INK, BLUE, GREY } = k;
const arrow = (a, b, c, d, o = {}) => line(a, b, c, d, { arrow: "end", ...o });
const P = (pts, o = {}) => poly(pts, { open: true, ...o });
let end, b;

// 141 (h + 32 for the (b), (c) labels)
end = begin(141, 610, 629, 2.132, 58, 4);
b = rect(212,104,274,168,{ fill: F.sky, w: 5 }) + ground([55,307],[1095,307]) + circ(260,289,16,{ fill: "white" }) + circ(422,289,16,{ fill: "white" });
b += line(486,186,1160,187) + head(486,186,604,186,{ h: 24 }) + circ(1159,233,46) + line(1095,307,1127,266) + line(1206,233,1206,607);
b += arrow(245,299,108,298) + head(1206,607,1206,529,{ h: 24 }) + rect(1156,607,97,47,{ fill: F.sky }) + arrow(1206,654,1206,757);
b += text("20 kg",356,58) + text("W",348,188,{ b: true, s: 66 }) + text("T",604,128,{ b: true }) + text("f_k",145,258,{ b: true }) + text("T",1161,544,{ b: true }) + text("3 kg",1090,645) + text("w",1312,636,{ s: 52 }) + text("30 N",1213,806) + text("(a)",708,912);
const B = { c: BLUE, w: 5 };
b += line(146,985,146,1200,B) + head(146,1100,146,971,{ c: BLUE, h: 26 }) + head(146,1100,146,1214,{ c: BLUE, h: 26 }) + dot(146,1083,{ c: BLUE, r: 11 });
b += text("T",219,988,{ b: true }) + text("w",219,1085,{ s: 52 }) + text("30 N",185,1262);
b += line(740,1166,1235,1166,B) + head(988,1166,727,1166,{ c: BLUE, h: 26 }) + head(988,1166,1250,1166,{ c: BLUE, h: 26 }) + dot(988,1166,{ c: BLUE, r: 11 });
b += text("W",988,1115,{ b: true, s: 66 }) + text("f_k",766,1232,{ b: true, s: 64 }) + text("T",1248,1242,{ b: true, s: 64 });
b += text("(b)",146,1332) + text("(c)",988,1332) + text("Fig. 4.12",620,1332,{ s: 44 });
await end(b);

// 142
end = begin(142, 547, 365, 2.357, 60, 4);
b = arrow(478,670,478,37) + arrow(478,670,1322,670) + line(451,397,510,396) + line(891,645,891,709);
b += P([[62,670],[478,670],[891,396],[1325,395]],{ c: BLUE, w: 9 });
b += text("*x*  (m)",378,104) + text("3",414,406) + text("A",908,440) + text("0",476,718) + text("4",887,752) + text("*t*  (s)",1260,732) + text("Fig. 4.16",724,836,{ s: 46 });
await end(b);

// 143: the book's Fig. 9.7 is a picture of streamlines; the question is about a car lift, so this is the lift it describes
k.start("b143", 737, 541, { fs: 26, sw: 3 });
b = path("M150 250V430H610V250H430V370H210V250Z", { fill: F.sky, edge: false }) + path("M150 170V430H610V170") + path("M210 170V370H430V170");
b += rect(152, 232, 56, 18, { fill: F.grey }) + rect(432, 232, 176, 18, { fill: F.grey });
b += line(180, 110, 180, 228, { arrow: "end", w: 4, c: k.RED }) + text("F_1", 210, 130);
b += rect(512, 176, 16, 56, { fill: F.grey }) + rect(410, 162, 220, 14, { fill: F.grey });
b += path("M425 140V112Q426 104 440 102L468 98L492 66Q496 60 505 60H560Q568 60 573 66L594 98Q612 101 614 112V140Z", { fill: F.yellow }) + path("M484 97L502 72H526V97ZM536 97V72H560L578 97Z", { fill: "white" });
b += circ(464, 142, 19, { fill: F.grey }) + circ(574, 142, 19, { fill: F.grey }) + circ(464, 142, 6, { fill: "white" }) + circ(574, 142, 6, { fill: "white" }) + text("1350 kg", 520, 32);
b += line(152, 282, 208, 282, { arrow: "both", w: 2 }) + line(432, 282, 608, 282, { arrow: "both", w: 2 }) + text("10 cm", 180, 306, { s: 19 }) + text("30 cm", 520, 306, { s: 22 }) + text("compressed air", 380, 401, { s: 22 }) + text("Fig. 9.7", 380, 486, { s: 22 });
await k.save(b);

// 144
end = begin(144, 710, 542, 1.833, 46, 3.5);
b = path("M270 260H800C850 260 878 280 878 315V510C878 545 833 540 833 567V800",{});

b += path("M598 207H882C922 207 949 222 949 252V668") + path("M598 221H886C915 221 935 235 935 256V668");
for (let x = 612; x < 880; x += 17) b += line(x-8,220,x+3,208,{ w: 1.6, c: GREY });
for (let y = 272; y < 660; y += 17) b += line(936,y,948,y-12,{ w: 1.6, c: GREY });
b += circ(906,250,34,{ fill: F.sky }) + line(794,300,899,238) + line(812,322,914,262) + circ(906,250,15) + dot(906,250,{ r: 8 });
b += rect(431,250,167,9,{ fill: F.dark, edge: false }) + rect(431,172,167,77,{ fill: F.sky, w: 5 });
b += text("Film",296,172) + arrow(352,190,431,249,{ h: 26 }) + circ(942,716,50,{ fill: F.sky }) + text("0.01 kg",1069,667) + text("Fig. 9.13",700,900,{ s: 40 });
await end(b);

// 145
end = begin(145, 882, 557, 1.47, 40, 3.5);
const fill = (pts) => poly(pts,{ fill: F.sky, w: 0.01, c: F.sky });
const W = { w: 5 }, liq = (x0,x1,y0,y1) => rect(x0,y0,x1-x0,y1-y0,{ fill: F.sky, edge: false });
b = fill([[62,332],[288,337],[370,390],[385,386],[469,332],[659,332],[659,480],[469,480],[377,411],[280,480],[62,480]]) + liq(268,288,226,338) + liq(367,387,126,395);
b += P([[62,332],[268,332],[268,55]],W) + P([[288,55],[288,337],[367,388]],W) + line(367,388,367,57,W) + line(387,57,387,385,W) + P([[387,385],[469,332],[659,332]],W) + P([[64,481],[280,480],[377,411],[469,480],[659,480]],W);
b += arrow(126,402,240,402,{ w: 5, h: 26 }) + arrow(485,402,598,402,{ w: 5, h: 26 }) + text("(a)",373,556,{ s: 52 });
b += fill([[741,336],[965,337],[1027,387],[1047,385],[1101,337],[1326,337],[1326,485],[1102,485],[1038,419],[965,484],[741,484]]) + liq(947,965,111,340) + liq(1028,1047,254,392);
b += P([[741,336],[947,336],[947,59]],W) + P([[965,57],[965,337],[1028,386],[1028,45]],W) + P([[1047,45],[1047,385],[1101,337],[1326,337]],W) + P([[741,484],[965,484],[1038,419],[1102,485],[1326,485]],W);
b += arrow(814,408,902,408,{ w: 5, h: 26 }) + arrow(1152,416,1240,416,{ w: 5, h: 26 }) + text("(b)",1024,563,{ s: 52 }) + text("Fig. 9.20",700,820,{ s: 42 });
await end(b);

// 146
end = begin(146, 570, 446, 2.28, 58, 4);
const frame = (x0,x1,top,s,bot,lab,cx,ly,apex) => {
  const slider = `C${x1-3} ${s+4} ${x1-10} ${s} ${x1-22} ${s}L${x0+22} ${s}C${x0+10} ${s} ${x0+3} ${s+4} ${x0} ${s+23}`;
  const topd = apex ? `L${cx} ${apex}L${x1} ${top}` : `L${x1} ${top}`;
  let o = path(`M${x0} ${s+23}L${x0} ${top}${topd}L${x1} ${s+23}${slider}Z`,{ fill: F.sky, w: 0.01, c: F.sky });
  o += path(`M${x0} ${bot}L${x0} ${top}${topd}L${x1} ${bot}`,{ w: 5 });
  o += path(`M${x1} ${s+23}${slider}`,{ w: 5 });
  return o;
};
const wt = (cx,s,y) => line(cx,s,cx,y) + rect(cx-23,y,46,19,{ fill: "white" });
b = line(230,46,230,237) + frame(65,395,237,477,556,"",230,0) + wt(230,477,505) + text("40 cm",216,592);
b += line(662,38,662,234) + frame(497,826,234,589,709,"",662,0) + wt(660,589,624) + text("40 cm",650,692);
b += line(1160,48,1160,204) + frame(995,1325,304,545,626,"",1160,0,204) + wt(1159,545,573) + text("40 cm",1164,652);
b += text("(a)",182,790) + text("(b)",665,790) + text("(c)",1159,790) + text("Fig. 9.21",665,982,{ s: 48 });
await end(b);
