import { pic, line, poly, path, rect, circ, oval, dot, curve, text, lines, head, F, INK, BLUE, RED, GREEN, ORANGE, GREY, PURPLE } from "./s17-h.mjs";

const chev = (x1, y1, x2, y2, w = 5, k = 24) => { const a = Math.atan2(y2 - y1, x2 - x1); return line(x1, y1, x2, y2, { w }) + poly([[x2 - k * Math.cos(a - 0.7), y2 - k * Math.sin(a - 0.7)], [x2, y2], [x2 - k * Math.cos(a + 0.7), y2 - k * Math.sin(a + 0.7)]], { open: true, w }); };

await pic(875, 942, 515, 1.383, 66, 5, () => {
  let s = "";
  const p = (x, y, x2, y2, fill, t) => rect(x, y, x2 - x, y2 - y, { rx: (y2 - y) / 2.1, fill }) + (t ? text(t, (x + x2) / 2, (y + y2) / 2, { b: true, s: 56 }) : "");
  s += p(74,55,569,199,"#fef9c3") + p(781,55,1324,199,F.purple,"Transport vesicle") + p(74,329,573,461,F.orange) + p(778,318,1321,461,F.sky,"Golgi apparatus") + p(74,576,573,707,F.green,"Autophagy");
  s += chev(572,125,778,125) + chev(1052,202,1052,313) + chev(776,388,576,388) + chev(301,464,301,572);
  return s;
});

const chart = (B) => {
  let s = "";
  for (const [x, y, x2, y2, kind, t, o] of B) {
    const [fill, c] = kind === "in" ? [F.red, "#db2777"] : kind === "top" ? [F.purple, "#0ea5e9"] : kind === "out" ? [F.sky, "#0ea5e9"] : kind === "gap" ? [F.green, "#0ea5e9"] : ["#fef9c3", "#0ea5e9"];
    s += rect(x, y, x2 - x, y2 - y, { fill, c, w: 3.5 });
    if (t) s += lines(t, o?.left ? x + 12 : (x + x2) / 2, (y + y2) / 2, { b: true, s: 29, gap: 40, a: o?.left ? "start" : "middle" });
  }
  return s;
};
const way = (pts) => poly(pts.slice(0, -1), { open: true, w: 3.5 }) + chev(...pts[pts.length - 2], ...pts[pts.length - 1], 3.5, 15);

await pic(877, 1798, 1096, 0.835, 30, 3, () => {
  let s = chart([
    [730,117,1099,212,"top",["Restoration of normal","blood pressure"]],
    [67,250,430,339,"in",["Increases glomerular","blood flow and pressure"]],
    [556,252,866,343,"in",["Decreased arterial","pressure in kidney"]],
    [1230,260,1522,393,"out",["Increases blood","volume and blood","Na^+ level"]],
    [254,392,667,531,"n",["Stimulates juxtaglomerular","apparatus to send a signal","to afferent arterioles"]],
    [712,392,1128,531,"n",["Stimulates juxtaglomerular","apparatus to secrete renin","into the blood"]],
    [1212,430,1525,590,"gap"],
    [290,569,570,661,"n",["Vasodilation of","efferent arterioles"]],
    [755,565,1064,657,"gap"],
    [701,695,1082,788,"n",["Angiotensin I is converted","into angiotensin II"],{left:true}],
    [1161,666,1511,835,"n",["Stimulates","juxtaglomerular","apparatus to secrete","renin into the blood"]],
    [736,832,1045,923,"gap"],
  ]);
  s += way([[245,248],[245,160],[728,160]]) + way([[1375,258],[1375,165],[1101,165]]) + way([[288,618],[171,618],[171,341]]);
  s += way([[635,345],[549,391]]) + way([[803,345],[889,391]]) + way([[433,531],[433,568]]) + way([[890,531],[890,563]]) + way([[891,657],[891,692]]) + way([[894,789],[894,829]]) + way([[1084,737],[1159,737]]) + way([[1366,394],[1366,428]]) + way([[1363,590],[1363,664]]);
  for (const [x1, x2, y] of [[826,993,604],[1276,1460,519],[799,982,871]]) s += line(x1, y, x2, y, { w: 3 });
  s += text("A", 229, 55, { b: true, s: 40 }) + text("RETURN TO HOMEOSTASIS", 914, 93, { b: true, s: 32 }) + text("INPUT", 675, 236) + text("OUTPUT", 1304, 244);
  return s;
});

await pic(882, 1775, 1096, 0.846, 30, 3, () => {
  let s = chart([
    [160,129,580,265,"in",["Low water concentration in","blood detected by osmore-","ceptors in hypothalamus"]],
    [744,129,1101,260,"in",["Na^+ transported from","proximal convoluted","tubules into blood"]],
    [174,304,532,437,"n",["Stimulates release of","hypothalamic ADH by","posterior pituitary"]],
    [744,387,1101,517,"n",["Causes higher osmotic","pressure in peritubular","blood than in filtrate"]],
    [166,503,555,610,"gap"],
    [215,651,499,743,"n",["Facultative  water","reabsorption"]],
    [770,649,1072,740,"n",["High water con-","centration in blood"]],
    [1194,644,1509,773,"n",["Restoration of nor-","mal water concen-","tration in blood"]],
    [175,800,342,932,"n"],
    [494,800,761,927,"out",["High water","concentration in","blood"]],
  ]);
  s += lines(["Inhibits","secretion"], 258, 845, { b: true, s: 29, gap: 40 }) + text("of", 198, 906, { b: true, a: "start", s: 29 }) + line(235, 920, 320, 920, { w: 2.5 });
  s += way([[353,266],[353,303]]) + way([[355,438],[355,476]]) + way([[355,611],[355,647]]) + way([[898,262],[898,385]]) + way([[899,518],[899,645]]) + way([[394,743],[493,797]]) + way([[861,743],[762,796]]) + way([[492,860],[342,860]]) + way([[762,867],[1344,867],[1344,774]]);
  s += line(242, 543, 480, 543, { w: 3 });
  s += text("D", 73, 57, { b: true, s: 40 }) + text("INPUT", 352, 112) + text("INPUT", 909, 112) + text("OUTPUT", 617, 783) + text("RETURN TO HOMEOSTASIS", 1339, 619);
  return s;
});

await pic(878, 727, 668, 1.79, 60, 5, () => {
  let s = "";
  const O = "#b45309", T = "#fdba74";
  const tube = (d, w, cap = "round") => path(d, { w: w + 7, c: O, cap }) + path(d, { w, c: T, cap });
  const duct = "M1196 112C1205 200 1175 250 1182 330C1192 420 1190 480 1180 540C1165 620 1150 680 1152 760C1155 830 1180 870 1180 920C1180 980 1165 990 1170 1175";
  const branches = ["M1268 118Q1230 160 1206 200", "M1272 396Q1215 425 1188 485", "M1082 710Q1135 760 1150 815", "M1258 800Q1200 855 1182 925"];
  const neph = "M690 298C650 285 645 262 630 228C600 165 570 152 520 155C470 160 448 200 446 250C445 320 480 335 540 345C590 360 595 385 580 415C560 450 540 465 570 488C600 505 640 462 715 460C770 458 786 480 786 530V580";
  const asc = "M890 875V535C895 495 925 495 985 492C1030 490 1045 460 1030 430C1000 385 945 330 938 275C935 225 965 198 1020 196C1090 195 1135 230 1170 280";
  s += path("M420 665C640 600 900 550 1130 552C1200 550 1260 552 1300 556", { w: 7 });
  for (const b of branches) s += tube(b, 27);
  s += tube(asc, 34) + tube(duct, 42, "butt");
  s += tube("M786 585C790 700 796 900 803 1075C810 1155 892 1160 898 1080V885", 14) + tube(neph, 34);
  for (const [x, y] of [[1278,398],[1260,800]]) s += oval(x, y, 17, 14, { fill: "white", w: 5, r: 40, c: O });
  // capsule and glomerulus
  s += path("M690 300Q715 290 720 268C735 235 750 228 775 225C805 222 825 238 835 258L828 272C805 240 770 235 745 255C722 275 718 320 738 345C765 378 815 375 835 340L843 352C820 390 765 395 732 372C712 358 706 335 690 300Z", { fill: "#fef3c7", w: 4 });
  const G = "#d1392b";
  s += path("M873 192C868 235 866 280 838 302C858 318 872 345 872 435", { w: 20, c: G });
  for (const [x, y, rx, ry] of [[762,285,26,17],[800,278,27,18],[752,315,20,26],[788,310,30,18],[815,300,28,14],[770,338,26,17],[805,335,24,16]]) s += oval(x, y, rx, ry, { fill: G, c: "#7f1d1d", w: 3 });
  s += path("M768 290q20 10 40 2M760 318q20 -8 36 4M790 330q14 -10 30 -4", { c: "#fdba74", w: 5 });
  s += circ(876, 188, 9, { fill: "white", w: 3 }) + circ(873, 437, 9, { fill: "white", w: 3 });
  const ar = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", w: 6, h: 32 });
  s += ar(653,267,633,210) + ar(450,209,443,266) + ar(639,476,697,461) + ar(1135,252,1166,306) + ar(1012,410,979,366) + ar(893,848,893,782) + ar(1167,642,1161,705);
  const L = (...p) => poly(p, { open: true, w: 7 });
  s += L([541,117],[551,155]) + L([697,117],[730,245]) + L([762,117],[744,136],[778,290]) + L([1008,117],[1027,196]) + L([723,953],[794,953]) + L([992,1176],[1059,1038],[1162,1035]);
  s += text("B", 112, 470, { b: true, s: 70 });
  return s;
});

/* the renal corpuscle, in the coordinates of the sheet of picture 880 */
function corpuscle(w) {
  let s = "";
  const c = "#4b5563", o = { c, w };
  const p = (d, x = {}) => path(d, { ...o, ...x });
  const cell = (a, b, t, n = true) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]); return oval(x, y, L / 2, t, { ...o, fill: "white", r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }) + (n ? circ(x, y, 6, o) : ""); };
  const chain = (pts, t) => pts.slice(1).map((q, i) => cell(pts[i], q, t)).join("");
  s += chain([[456,763],[432,720],[398,682],[364,630],[338,568],[330,490],[334,425],[354,368],[390,304],[420,268],[474,228],[540,192],[606,222]], 20);
  s += chain([[846,775],[928,725],[986,668],[1030,595],[1048,505],[1040,435],[1030,365],[1008,340],[956,270],[886,228],[826,212],[796,265]], 20);
  s += chain([[606,222],[575,300],[528,340],[505,380]], 20) + chain([[796,265],[820,340],[866,345],[880,410],[900,460],[878,545],[852,610],[820,600]], 20);
  s += chain([[505,420],[480,495],[488,560],[515,575]], 21) + chain([[548,622],[610,660],[690,660],[765,668],[790,640]], 20);
  const pod = (d, x, y) => p(d, { fill: "white" }) + circ(x, y, 6, o);
  s += pod("M520 342C550 340 580 370 562 378L535 372L560 392C575 405 560 408 535 400L552 418C560 432 520 440 490 425C480 390 490 360 520 342Z", 508, 386);
  s += pod("M508 570C520 545 545 542 560 550L540 565L575 558C585 565 560 575 550 580L588 585C590 595 570 600 570 610C560 630 525 625 515 600Z", 525, 595);
  s += pod("M760 590L772 625L780 592L790 620L795 585C815 575 830 600 822 635C815 665 780 668 765 645Z", 797, 632);
  // arterioles
  s += p("M465 77C560 90 660 150 668 230C668 280 650 310 636 343") + p("M465 108C540 120 625 160 640 225C645 265 635 295 615 312") + p("M1022 120C940 105 850 105 800 150C750 195 735 250 728 325") + p("M1015 143C940 135 870 140 830 175C780 215 762 260 766 315");
  s += p("M636 343Q680 355 728 325");
  // glomerulus: capsule of capillary and loops
  s += p("M615 312C575 350 545 400 542 470C545 550 610 608 690 608C775 608 840 545 846 455C845 395 810 350 776 322");
  s += p("M622 318C590 355 560 400 558 470C560 540 620 592 690 592C765 592 822 535 826 455C825 400 795 355 766 325", { dash: "22 14" });
  s += p("M590 604L730 620", { dash: "6 10" });
  for (const d of ["M610 360L745 345Q775 352 777 382L665 398Q640 406 600 402Q585 392 610 360Z", "M592 412L640 415L770 395Q797 402 800 427Q700 452 592 450Q565 440 592 412Z", "M590 465C660 475 745 455 800 444Q815 452 808 475C750 497 665 512 590 500Q560 482 590 465Z", "M583 520C660 535 745 505 808 487C790 540 730 575 680 575C640 575 590 555 583 520Z"]) s += p(d, { fill: "white" });
  // tube: first cells, then brush border cells on both sides
  s += p("M456 763C460 790 430 800 432 830C434 870 452 880 448 912H584C570 850 535 790 456 743") + p("M846 775C830 800 860 850 855 872C845 900 840 905 838 915H722C730 855 785 805 846 785");
  const teeth = (x, dir, y0, y1) => { let d = ""; for (let y = y0; y < y1 - 1; y += 26) d += `C${x + dir * 45} ${y} ${x + dir * 45} ${y + 13} ${x} ${y + 13}C${x - dir * 5} ${y + 17} ${x - dir * 5} ${y + 22} ${x} ${y + 26}`; return d; };
  s += p(`M448 912H584C630 915 630 935 585 938${teeth(580, 1, 938, 1250)}C600 1265 590 1272 560 1270H450C440 1250 470 1235 445 1215C440 1200 470 1190 460 1170C440 1150 450 1140 470 1140C440 1130 445 1115 450 1105C480 1095 465 1075 450 1070C445 1045 470 1040 450 1025C435 1010 445 990 450 975C435 960 435 950 450 945C435 935 435 920 448 912`);
  s += p(`M838 915H722C675 920 675 940 720 945${teeth(715, -1, 945, 1255)}C690 1265 700 1270 720 1268H845C860 1240 830 1230 850 1210C865 1190 830 1170 852 1160C845 1145 835 1140 850 1135C860 1115 825 1100 848 1085C860 1060 820 1055 845 1045C830 1035 850 1020 840 1000C860 975 830 960 845 945C855 925 845 915 838 915`);
  s += p("M450 1022H545L575 1027M750 1027C780 1030 800 1022 845 1022M448 1140H548L575 1150M715 1150L745 1155C780 1140 830 1145 850 1135");
  for (const [x, y] of [[502,840],[788,865],[502,962],[778,970],[502,1095],[776,1098],[502,1212],[776,1213]]) s += oval(x, y, 15, 17, { ...o, fill: F.grey });
  return s;
}

await pic(880, 560, 684, 1.91, 40, 4, () => corpuscle(4.5) + text("C", 114, 297, { b: true, s: 86 }));

await pic(881, 712, 620, 1.826, 49, 4, () => {
  let s = `<g transform="translate(168.1 118.8) scale(0.761 0.756)">${corpuscle(4.8)}</g>`;
  const L = (a, b, c, d) => line(a, b, c, d, { w: 6 });
  s += L(369,137,531,189) + L(369,354,538,397) + L(682,150,682,449) + L(682,150,707,367) + L(909,211,1110,249) + L(794,408,1007,401) + L(797,495,1076,540) + L(826,538,1073,618) + L(924,621,981,705) + L(833,611,958,776) + L(779,826,908,857) + L(800,934,911,942) + L(788,985,888,1019) + L(632,1062,632,1088) + L(285,712,753,483) + L(345,978,657,751);
  const S = (t, x, y) => lines(t, x, y, { a: "start", gap: 60 });
  s += lines(["Afferent","arteriole"], 266, 136, { gap: 60 }) + text("Glomerulus", 648, 108) + S(["Blood pressure","75 mm. Hg"], 856, 116) + lines(["Efferent","arteriole"], 1192, 248, { gap: 62 });
  s += S(["Podocyte","showing feet","and slit pores","in between"], 81, 357) + S(["Capillary","showing pores"], 1005, 395) + S(["Basement","membrane"], 1069, 537);
  s += S(["Colloidal","osmotic","pressure","30 mm Hg."], 82, 709) + S(["Capsular","hydrostatic","pressure 15","mm Hg."], 81, 981);
  const T = (t, x, y) => text(t, x, y, { a: "start" });
  s += T("Visceral wall", 1000, 643) + T("Parietal wall", 994, 720) + T("Capsular space", 966, 790) + T("PCT cell", 926, 859) + T("Basal channel", 929, 941) + T("Intercellular space", 897, 1021) + text("Microvillus", 629, 1117);
  return s;
});
