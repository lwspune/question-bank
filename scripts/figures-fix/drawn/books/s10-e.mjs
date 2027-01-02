import { img } from "./s10-lib.mjs";
import * as K from "./kit.mjs";
const { line, poly, rect, circ, dot, text, lines, curve, path, head, oval } = K;
const setup = (i, w, h, W, fs, sw, w0) => { const k = img(i, w, h, W, w0 ?? w); k.P.fs = fs; k.P.sw = sw; return k; };
const blue = ["#1d4ed8", "#93c5fd"], red = ["#b91c1c", "#fca5a5"];
const bar = (x0, x1, y, h, c) => rect(Math.min(x0, x1), y - h / 2, Math.max(1, Math.abs(x1 - x0)), h, { fill: c, edge: false });
{ // 390
  const k = setup(390, 1930, 763, 1544, 21, 1.6);
  const P = [
    { L: 63, M: 294, F: 324, R: 555, name: "(A)", m: [99,124,164,174,179,187,207,232,245,255,265,272,278,282,286,289,290,292,292,293,293], f: [515,490,454,443,437,429,406,382,371,364,356,349,344,339,334,331,329,327,326,325,325], lm: [["4",63],["3.2",111],["2.4",156],["1.6",203],["0.8",249],["0",294]], lf: [["0",325],["0.8",370],["1.6",416],["2.4",463],["3.2",509],["4",555]] },
    { L: 576, M: 794, F: 823, R: 1040, name: "(B)", m: [705,699,695,691,687,681,702,713,714,710,699,688,670,685,697,711,724,739,751,764,777], f: [892,899,907,914,922,931,915,904,901,905,915,928,948,931,917,904,890,876,864,851,838], lm: [["15",577],["12",618],["9",663],["6",706],["3",750],["0",793]], lf: [["0",823],["3",867],["6",911],["9",954],["12",997],["15",1038]] },
    { L: 1062, M: 1289, F: 1317, R: 1541, name: "(C)", m: [1235,1226,1218,1212,1207,1203,1201,1198,1197,1197,1197,1199,1201,1204,1209,1213,1219,1225,1232,1240,1249], f: [1373,1381,1389,1395,1400,1404,1406,1409,1410,1410,1410,1408,1406,1403,1399,1394,1388,1382,1376,1368,1359], lm: [["2",1062],["1.6",1107],["1.2",1153],["0.8",1197],["0.4",1245],["0",1289]], lf: [["0",1317],["0.4",1363],["0.8",1408],["1.2",1452],["1.6",1497],["2",1541]] }];
  let b = "";
  for (const p of P) {
    p.m.forEach((x, i) => { const y = 482 - i * 21.4; b += bar(x, p.M, y, 18, blue[i % 2]) + bar(p.F, p.f[i], y, 18, red[i % 2]) + text(String(i * 5), (p.M + p.F) / 2, y, { s: 20 }); });
    b += rect(p.L, 42, p.M - p.L, 447) + rect(p.F, 42, p.R - p.F, 447);
    for (const [t, x] of [...p.lm, ...p.lf]) b += line(x, 489, x, 501) + text(t, x, 517);
    b += text("Male", p.L + 9, 57, { a: "start" }) + text("Female", p.R - 8, 57, { a: "end" }) + text(p.name, p.L + 32, 120, { s: 35 });
    const ax = p.L + (p.name === "(A)" ? 57 : p.name === "(B)" ? 50 : 70);
    b += line(ax, 275, ax, 152, { arrow: "end", h: 13 }) + lines(["Age","group"], ax, 300, { b: true, gap: 26 }) + text("Population (in millions)", p.L - 4, 544, { a: "start" });
  }
  b += text("Fig. 2.1", 805, 594, { s: 27, b: true });
  await k.done(b);
}
{ // 391
  const k = setup(391, 960, 754, 1344, 32, 2.2, 918);
  const m = [124,125,120,121,142,191,217,251,287,335,389,441,489,537,576,614,643,661,663,665,667];
  const f = [1282,1276,1279,1277,1257,1234,1213,1186,1161,1120,1070,1021,976,930,899,859,830,806,797,794,793];
  const lab = ["0 - 5","5 - 10","10 - 15","15 - 20","20 - 25","25 - 30","30 - 35","35 - 40","40 - 45","45 - 50","50 - 55","55 - 60","60 - 65","65 - 70","70 - 75","75 - 80","80 - 85","85 - 90","90 - 95","95 - 100","100+"];
  let b = "";
  m.forEach((x, i) => { const y = 819 - i * 34.25; b += bar(x, 668, y, 29, blue[i % 2]) + bar(791, f[i], y, 29, red[i % 2]) + text(lab[i], 731, y + 2, { s: 31 }); });
  b += rect(100, 121, 568, 713) + rect(791, 121, 590, 713);
  for (const [t, x, tx] of [["65",100,104],["42",218],["39",332],["36",448],["33",559],["0",668,670],["0",791],["33",903],["36",1017],["39",1131],["42",1244],["65",1358]]) b += line(x, 834, x, 854) + text(t, tx ?? x, 875, { s: 36 });
  b += text("India 2016", 731, 83, { s: 35 }) + text("Male", 115, 147, { a: "start", s: 34 }) + text("Female", 1372, 149, { a: "end", s: 34 });
  b += line(196, 492, 196, 298, { arrow: "end", h: 18 }) + lines(["Age","group"], 196, 532, { b: true, gap: 42, s: 35 });
  b += text("Population (in millions)", 121, 929, { a: "start" }) + text("Age Group", 731, 940) + text("Population (in millions)", 990, 929, { a: "start" });
  b += text("Fig. 2.2", 731, 1035, { s: 44, b: true });
  await k.done(b);
}
{ // 392
  const k = setup(392, 930, 786, 1344, 32, 2);
  const names = ["Central Asia","Europe and Northern America","Eastern and South-Eastern Asia","Latin America and the Caribbean","Northern Africa and Western Asia","Southern Asia","Sub-Saharan Africa","World"];
  const V = [[100,100,100],[99,99,99],[96,97,94],[94,94,90],[81,85,74],[72,80,63],[65,72,57],[86,90,83]];
  const ys = [162,256,350,444,538,632,726,820], col = ["#f97316","#38bdf8","#db2777"];
  const X = (v) => 534 + v * 7.21;
  let b = text("Adult literacy rate by region and sex, 2016", 676, 92, { b: true, s: 33 });
  V.forEach((row, i) => { row.forEach((v, j) => { const y = ys[i] + j * 26.3; b += rect(534, y, X(v) - 534, 26, { fill: col[j], edge: false }) + text(String(v), X(v) + 6, y + 13, { a: "start", s: 30 }); }); b += text(names[i], 529, ys[i] + 41, { a: "end", s: 29 }); });
  b += line(534, 144, 534, 899) + line(534, 898, 1256, 898);
  for (const [t, v] of [["0",0],["20",20],["40",40],["60",60],["80",80]]) b += line(X(v), 888, X(v), 908) + text(t, X(v) + 3, 927, { s: 35 });
  b += line(1255, 888, 1255, 908) + text("100%", 1266, 927, { s: 35 });
  [["Total",614],["Male",828],["Female",998]].forEach(([t, x], j) => { b += rect(x, 972, 29, 33, { fill: col[j], edge: false }) + text(t, x + 40, 990, { a: "start", s: 34 }); });
  b += text("Fig. 2.3", 645, 1087, { s: 44, b: true });
  await k.done(b);
}
const box = (x0, y0, x1, y1, t, fill, o = {}) => rect(x0, y0, x1 - x0, y1 - y0, { fill, rx: o.rx }) + lines(t, (x0 + x1) / 2, (y0 + y1) / 2 + 1, o);
{ // 394
  const k = setup(394, 1930, 446, 1544, 25, 2.6);
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 14 });
  let b = box(521, 44, 1081, 94, ["Regional Imbalance Reduction Strategy"], K.F.sky, { rx: 24, b: true, s: 26 });
  b += line(521, 69, 408, 69) + A(408, 68, 408, 125) + line(1081, 69, 1191, 69) + A(1191, 68, 1191, 125);
  const o = { rx: 30, gap: 38 };
  b += box(312, 125, 513, 256, ["Provision of","Public Goods/","Services"], "#f9a8d4", { rx: 30, gap: 37 }) + box(1096, 126, 1296, 257, ["Provision","of Infrastructure","and Stimulus"], "#fca58a", { rx: 30, gap: 37 });
  const pale = "#fce7f3", peach = "#fed7c3";
  for (const [a, c, d, e, t] of [[63,136,272,215,["Provision of","Drinking Water"]],[129,229,272,281,["Education"]],[202,291,401,370,["Justice and","Law and Order"]],[430,291,681,370,["Medical and","Health Facilities"]],[554,112,727,192,["Electricity","to all"]],[549,202,747,282,["All weather","roads"]]]) b += box(a, c, d, e, t, pale, o);
  for (const [a, c, d, e, t] of [[826,116,1054,196,["Policy Review","and Reforms"]],[884,221,1058,301,["Special","Funds"]],[1095,288,1294,368,["Skill","Development"]],[1334,100,1543,220,["Support to","Infrastructural","Projects"]],[1315,250,1489,301,["Governance"]]]) b += box(a, c, d, e, t, peach, o);
  b += A(312,167,273,157) + A(312,233,273,261) + A(345,256,345,291) + A(469,256,469,291) + A(513,150,553,140) + A(513,208,549,240);
  b += A(1096,162,1055,155) + A(1096,234,1059,261) + A(1194,257,1194,287) + A(1296,162,1333,162) + A(1296,202,1362,250);
  b += text("Fig. 7.2", 815, 350, { b: true });
  await k.done(b);
}
{ // 398
  const k = setup(398, 2014, 1081, 1544, 21, 2.4);
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 17 });
  const W = (...p) => poly(p, { open: true });
  let b = box(517, 34, 1190, 86, ["Classification of Tertiary Economic Activities"], K.F.orange, { b: true, s: 29 });
  b += A(845,86,845,121) + W([402,121],[1345,121]) + [402,704,1017,1345].map((x) => A(x,121,x,156)).join("");
  const o = { s: 22.5, gap: 27 };
  const add = (list, fill) => list.map(([a, c, d, e, t]) => box(a, c, d, e, t, fill, o)).join("");
  b += add([[254,157,531,206,["Trade and Commerce"]],[591,157,808,206,["Transportation"]],[912,157,1129,206,["Communication"]],[1247,157,1465,206,["Other Services"]]], K.F.sky);
  b += add([[77,277,292,326,["Wholesale trade"]],[352,277,507,326,["Retail trade"]],[655,278,851,327,["Postal services"]],[864,278,1060,353,["Tele-","communication"]],[1069,278,1282,327,["Audio and Visual"]],[1290,278,1405,327,["Internet"]],[1413,278,1525,347,["Satellite","system"]],
    [495,538,630,612,["Rail","network"]],[647,538,781,612,["Road","network"]],[797,538,897,612,["Water","Ways"]],[913,538,1013,612,["Air","Ways"]],[1031,538,1156,587,["Pipeline"]],
    [885,668,1019,717,["Tourism"]],[1066,668,1218,717,["Insurance"]],[945,730,1120,779,["Banking"]],[1168,729,1320,778,["Real estate"]],[1331,668,1531,773,["Personal and","Professional","Services"]]], K.F.pink);
  b += add([[59,404,201,506,["Urban","wholesale","markets"]],[216,404,349,506,["Rural","wholesale","Mandies"]],[733,429,841,478,["Mobile"]],[861,429,1004,478,["Landline"]],[1020,404,1128,453,["Films"]],[1144,404,1253,453,["Radio"]],[1267,404,1376,453,["T.V."]],[1400,404,1515,453,["Print"]],[119,607,254,657,["Rural"]],[341,607,475,657,["Urban"]]], K.F.green);
  b += add([[60,694,346,814,["Periodic markets,","Stores, Street Peddling,","Public Distribution","System (PDS)"]],[373,732,543,781,["Chain stores"]],[553,732,659,802,["Shops","Malls"]],[670,732,843,826,["Public","Distribution","System (PDS)"]]], K.F.orange);
  b += A(337,206,337,242) + W([200,243],[423,243]) + A(200,243,200,277) + A(423,243,423,277);
  b += A(1005,206,1005,242) + W([709,243],[1466,243]) + [709,944,1177,1332,1466].map((x) => A(x,243,x,278)).join("");
  b += A(207,326,207,361) + W([143,362],[280,362]) + A(143,362,143,401) + A(280,362,280,401);
  b += A(386,326,386,556) + W([188,556],[411,556]) + A(188,556,188,605) + A(411,556,411,605);
  b += A(888,353,888,386) + W([809,387],[944,387]) + A(809,387,809,427) + A(944,387,944,427);
  b += A(1206,327,1206,359) + W([1073,362],[1465,362]) + [1073,1198,1322,1465].map((x) => A(x,362,x,401)).join("");
  b += A(634,206,634,512) + W([551,495],[1084,495]) + [551,709,848,963,1084].map((x) => A(x,495,x,536)).join("");
  b += A(187,657,187,692) + A(451,657,451,695) + W([424,696],[722,696]) + [424,588,722].map((x) => A(x,696,x,732)).join("");
  b += W([1465,183],[1536,183],[1536,625],[949,625]) + A(949,625,949,667) + A(1040,625,1040,729) + A(1140,625,1140,665) + A(1238,625,1238,727) + A(1371,625,1371,665);
  b += text("Fig. 6.1", 1410, 809, { b: true, s: 29 });
  await k.done(b);
}
