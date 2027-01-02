import { img } from "./s10-lib.mjs";
import * as K from "./kit.mjs";
const { line, poly, rect, circ, dot, text, lines, curve, path, head, oval } = K;
const setup = (i, w, h, W, fs, sw, w0) => { const k = img(i, w, h, W, w0 ?? w); k.P.fs = fs; k.P.sw = sw; return k; };
const bx = (x0, y0, x1, y1, t, fill, o = {}) => rect(x0, y0, x1 - x0, y1 - y0, { fill, rx: o.rx, w: o.w }) + lines(t, (x0 + x1) / 2, (y0 + y1) / 2, o);

{ // 382
  const k = setup(382, 1882, 652, 1544, 33, 3);
  let b = "";
  for (const [x1, y1, x2, y2] of [[668,143,690,186],[622,195,658,231],[597,264,655,264],[643,343,676,309],[710,388,734,345],[833,118,810,160],[912,172,880,207],[912,343,876,308],[828,388,806,348]]) b += line(x1, y1, x2, y2, { c: K.ORANGE });
  b += oval(775, 254, 121, 97, { fill: K.F.grey, w: 4 });
  b += lines(["SKILLS OF A", "GEOGRAPHER"], 775, 250, { s: 27, b: true, gap: 44 });
  const B = [[145,44,695,143,["Data collection using surveys,","photographs, satellite images"],K.F.yellow],
    [380,162,621,217,["Observation"],K.F.sky],[355,237,597,292,["Make maps"],K.F.green],[292,313,642,368,["Data interpretation"],K.F.orange],
    [62,389,740,488,["Land Surveying with the help of","instruments and advanced technology"],K.F.pink],
    [804,61,1154,117,["Data organisation"],K.F.red],[914,142,1514,242,["Data representation with the help","of graphs and maps"],"#e7d8c9"],
    [912,269,1387,369,["Analysis with the help of","statistical techniques"],"#e3f2d6"],[797,390,1264,488,["Write reports and present","the findings"],K.F.orange]];
  for (const [a, c, d, e, t, f] of B) b += bx(a, c, d, e, t, f, { s: 33, gap: 45 });
  b += text("Fig. 8.1", 802, 521, { s: 28 });
  await k.done(b);
}
{ // 383
  const k = setup(383, 1215, 605, 1344, 19, 1.6);
  let b = rect(60, 34, 1272, 606, { rx: 10, c: K.GREY }) + rect(62, 106, 1268, 45, { fill: K.F.yellow, edge: false }) + line(62, 158, 1330, 158, { w: 3 });
  b += text("Employment", 213, 77, { s: 38, b: true, a: "start" }) + text("News", 213, 130, { s: 38, b: true, a: "start" });
  const col = (x, arr) => arr.map(([t, y, bl]) => (bl ? dot(x - 19, y - 1, { r: 3.5 }) : "") + text(t, x, y, { a: "start" })).join("");
  const run = (y, step, t, bl) => t.map((s, i) => [s, y + i * step, bl && i === 0]);
  b += col(90, [...run(182, 25.6, ["Union Public Service","Commission (UPSC) – Class","-1 Officer 2020 (Notice for","Interviews) National Atlas of","Thematic Mapping organisition","of India, Deputy Director","General (Map)","Vacant Seats- 2 (1 for UR, 1","Reserved)","Educational Qualifications","– M.A./ M.Sc. Geography,","Cartographer, Masters in Urban","Planning","Experience – Minimum 5 years"], true),
    ...run(558, 25.6, ["Mumbai Mahanagar Palika,","Department of Urban Planning,","Mumbai"], true)]);
  b += col(410, [...run(182, 25.6, ["Post – Urban planner","Class-1 (open)","Work of place- Mumbai","Qualification- MA Geography","/M.Arch./M.Planning","Experience: 5 years experience","in urban planning or similar","work."]),
    ...run(395, 25.6, ["Post- Assistant professor","Subjects: Geology, Geography,","History, Rural Development","Posts : 4 (2 UR, 2 Reserved)","Educational Qualifications -","Graduation and Post Graduation","in the subjects mentioned above","NET/SET compulsory","Desirable: M.Phil. / PhD"], true)]);
  b += col(731, [...run(182, 25.6, ["UN internship - Required","consultant to support UNCT","Gender Equality Marker","implementation.Location: New","York","Language : English and French,","Starting data : 16^{th} Mar 2021.","Initial Contract Period : 10","months.","Educational Qualifications","Masters Degree in","Development Studies/Gender","Studies/ Social Sciences."], true),
    ...run(532, 25.6, ["UPSC Engineering services","Examination (Exam notice","2021) (IES) Eligibility : Any","Engineering graduate"], true)]);
  b += col(1051, [...run(181, 25.8, ["Total Posts : 495","Apply Online through website.","See website for details."]),
    ...run(265, 25.8, ["Bank PO exam :","Eligibility : Any graduate","Total Posts : 50","Apply Online through website"], true),
    ...run(376, 25.6, ["UPSC Combined Defence","Services (CDS)","Eligibility : Any graduate","Total Posts : 123","Apply Online","through","website."], true)]);
  b += text("Fig. 8.5 : Sample Advertisement", 757, 657, { s: 21, b: true });
  await k.done(b);
}
{ // 385
  const k = setup(385, 1799, 589, 1544, 31, 2);
  const C = { Africa: "#a5a0d8", Antarctica: "#f59a82", Asia: "#c8da5a", "North America": "#93acdc", "South America": "#93dcf5", Europe: "#c79bb6", Australia: "#fbb45c" };
  const pie = (cx, cy, r, data) => { let a = 90, s = ""; for (const [n, v] of data) { const e = a - v * 3.6; s += K.arc(cx, cy, r, e, a, { wedge: true, fill: C[n], c: "#ffffff", w: 1 }); a = e; } return s; };
  let b = rect(85, 26, 692, 421, { w: 2.5 }) + rect(820, 26, 693, 421, { w: 2.5 });
  b += text("Percent of total land mass (%)", 431, 49) + text("Population distribution (%, 2019)", 1160, 49);
  b += pie(297, 261, 174, [["Africa",20.4],["Antarctica",9.2],["Asia",29.2],["North America",16.5],["South America",12],["Europe",6.8],["Australia",5.9]]);
  b += pie(1036, 265, 175, [["Africa",16.96],["Asia",59.65],["North America",9.69],["South America",8.4],["Europe",4.75],["Australia",0.55]]);
  for (const [t, x, y, r] of [["20.40",350,192,0],["9.20",386,261,0],["29.20",322,358,0],["16.50",201,313,0],["12.00",193,226,12],["6.80",232,165,58],["5.90",275,145,82],["16.96",1090,167,0],["59.65",1075,320,0],["9.69",928,227,12],["8.40",970,165,52]]) b += text(t, x, y, { r });
  b += text("4.75", 935, 86) + line(996, 96, 996, 82) + line(996, 82, 968, 82, { arrow: "end", h: 14 }) + text("0.55", 1123, 86) + line(1037, 91, 1037, 76) + line(1037, 76, 1092, 76, { arrow: "end", h: 14 });
  const leg = (x, ys, names) => names.map((n, i) => rect(x, ys[i] - 9, 17, 17, { fill: C[n], edge: false }) + text(n, x + 34, ys[i], { a: "start" })).join("");
  b += leg(498, [102,153,204,256,308,360,411], ["Africa","Antarctica","Asia","North America","South America","Europe","Australia"]);
  b += leg(1229, [137,188,239,291,343,394], ["Africa","Asia","North America","South America","Europe","Australia"]);
  b += text("Source : UN data (https://data.un.org)", 1513, 467, { a: "end", s: 24 }) + text("Fig. 1.1", 790, 489, { s: 30 });
  await k.done(b);
}
{ // 387
  const k = setup(387, 894, 318, 1344, 34, 3);
  const blue = "#38bdf8", D = { w: 7, c: blue, dash: "16 11", cap: "butt" };
  let b = "";
  for (const [x, beam] of [[385,[155,121,614,63]],[1016,[787,63,1245,121]]]) {
    b += line(x, beam[0] < 500 ? 95 : 95, x, 320, { w: 25, c: blue, cap: "butt" });
    b += path(`M${x - 125} 408C${x - 125} 278 ${x + 125} 278 ${x + 125} 408Z`, { fill: blue, c: blue, w: 1 });
    b += line(...beam, { w: 14, c: blue, cap: "butt" }) + circ(x, 52, 24, { fill: blue, c: blue });
  }
  const pan = (x0, x1, y, d, a, b_, t) => a.map((ax, i) => line(ax[0], ax[1], b_[i], y, D)).join("") + path(`M${x0} ${y}C${x0} ${y + d * 1.33} ${x1} ${y + d * 1.33} ${x1} ${y}Z`, { fill: "#bae6fd", c: blue }) + lines(t, (x0 + x1) / 2, y + 44, { b: true, gap: 44 });
  b += pan(97, 280, 240, 90, [[186,122],[198,120],[212,119]], [118,192,262], ["Birth","Rate"]);
  b += pan(482, 665, 192, 91, [[548,72],[561,71],[574,70]], [500,570,644], ["Death","Rate"]);
  b += pan(736, 919, 192, 91, [[826,70],[839,71],[852,72]], [757,832,903], ["Birth","Rate"]);
  b += pan(1122, 1304, 240, 90, [[1188,119],[1202,120],[1214,122]], [1142,1208,1282], ["Death","Rate"]);
  b += text("Fig. 1.6", 690, 452, { s: 40, b: true });
  await k.done(b);
}
const transition = () => {
  const B = [[245,181],[283,169],[320,161],[360,165],[400,176],[435,179],[466,170],[490,172],[510,181],[545,181],[572,173],[600,178],[615,185],[632,184],[650,180],[680,181],[715,190],[750,189],[776,188],[800,192],[835,205],[875,231],[915,267],[945,301],[975,342],[1000,376],[1025,405],[1041,419],[1065,437],[1110,464],[1170,488],[1230,501],[1305,511]];
  const De = [[245,198],[270,197],[300,188],[320,180],[350,178],[375,184],[405,192],[440,190],[456,183],[480,181],[500,184],[515,196],[535,203],[560,216],[585,248],[620,298],[660,346],[700,383],[740,416],[776,439],[830,460],[870,472],[920,483],[980,493],[1041,500],[1150,505],[1305,512]];
  const R = [[245,550],[340,551],[400,549],[440,548],[480,541],[510,533],[570,509],[640,468],[710,420],[776,370],[830,325],[900,281],[970,242],[1041,210],[1100,192],[1160,180],[1230,170],[1280,167],[1305,168]];
  const R2 = [[1305,168],[1400,177],[1470,193],[1541,216]];
  const d = (p) => { let s = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const [a, q, e, f] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]; s += `C${q[0] + (e[0] - a[0]) / 6} ${q[1] + (e[1] - a[1]) / 6} ${e[0] - (f[0] - q[0]) / 6} ${e[1] - (f[1] - q[1]) / 6} ${e[0]} ${e[1]}`; } return s; };
  const back = (p) => d([...p].reverse()).replace(/^M/, "L");
  let s = rect(75, 123, 1466, 502, { fill: "#fefce8", edge: false }) + rect(75, 37, 1466, 86, { fill: K.F.grey, edge: false });
  s += path(`${d(R)}${d(R2).replace(/^M/, "L")}L1541 596L245 596Z`, { fill: "#fdd68a", w: 0.01, c: "none" });
  s += path(`${d(B)}${back(De)}Z`, { fill: "#d3e8ac", c: "none" });
  s += poly([[1305,512],[1541,514],[1541,547]], { fill: "#bfcbe8", c: "none" });
  const blue = "#7c7fb5", red = "#dc2626";
  s += path(d(B), { c: blue, w: 5 }) + path(d(De), { w: 5 }) + path(d(R), { c: red, w: 3 }) + path(d(R2), { c: red, w: 3, dash: "10 8" });
  s += line(1305, 511, 1541, 547, { c: blue, w: 5, dash: "14 10", cap: "butt" }) + line(1305, 512, 1541, 514, { w: 5, dash: "18 11", cap: "butt" });
  s += rect(75, 37, 1466, 588, { w: 3.5 }) + line(75, 123, 1541, 123, { w: 3.5 }) + line(245, 596, 1541, 596, { w: 3.5 });
  for (const x of [245, 510, 776, 1041, 1305]) s += line(x, 37, x, 625, { w: 3.5 });
  for (const [t, y] of [["40",168],["30",276],["20",382],["10",490],["0",596]]) s += text(t, 234, y, { a: "end", s: 32 }) + line(236, y, 245, y, { w: 3 });
  s += text("Stages", 87, 82, { a: "start" });
  ["High stationary","Early expanding","Late expanding","Low stationary","Declining"].forEach((t, i) => { const x = [377,643,908,1173,1435][i]; s += text(String(i + 1), x, 62, { b: true, s: 34 }) + text(t, x, 102); });
  s += lines(["Birth","and","death","rates","(per","1000","people)"], 83, 393, { a: "start", gap: 31 });
  s += text("Birth rate", 673, 155) + line(633, 167, 614, 186, { w: 2 }) + text("Death rate", 367, 216) + line(426, 207, 455, 184, { w: 2 });
  s += text("Total population", 388, 508) + lines(["Natural","increase"], 819, 372, { a: "start", gap: 31 });
  s += lines(["Natural","decrease"], 1386, 466, { a: "start", gap: 31 }) + line(1493, 493, 1515, 524, { w: 2 }) + text("← Time →", 908, 612);
  return s;
};
{ const k = setup(388, 1906, 824, 1544, 29, 3); await k.done(transition() + text("Fig. 1.7 Demographic Transition Theory", 820, 648, { b: true })); }
{ const k = setup(389, 1430, 573, 1474, 29, 3); await k.done(`<g transform="translate(${212 - 245 * 0.954} ${30 - 37 * 0.954}) scale(0.954)">${transition()}</g>`); }
