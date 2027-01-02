import * as k from "./s16-lib.mjs";
const { pic, text, lines, line, poly, path, dot, rect, oval, circ, curve, head, F, INK, GREY } = k;
const ar = (x1,y1,x2,y2,o={}) => line(x1,y1,x2,y2,{arrow:"end",h:26,...o});
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const B = { b: true };

await pic(832, 1.553, 44, 4, () => {
  let s = "";
  s += path("M1003,54 L1064,143 L1064,188 Q1064,201 1051,201 L992,201 Q963,201 963,228 L963,260 L995,262 L995,244 Q995,230 1012,230 L1092,229 Q1110,228 1111,208 L1112,143 L1175,54 Z",{fill:F.sky});
  s += oval(1089,54,86,8,{fill:"#7dd3fc"});
  s += path("M667,343 L1040,343 A97,97 0 0 1 1040,537 L667,537 A97,97 0 0 1 667,343 Z",{w:10});
  for (const x of [667,1040]) { s += circ(x,440,91,{fill:F.dark}) + circ(x,440,72,{fill:"#a5f3fc"}); for (let i=0;i<8;i++){const a=i*Math.PI/4 - Math.PI/2; s += circ(x+52*Math.cos(a), 440+52*Math.sin(a), 12, {fill:F.white});} }
  const grain = (pts, c, n, spread) => { let t = ""; for (let i = 0; i < n; i++) { const u = rnd() * (pts.length - 1), j = Math.floor(u), f = u - j, a = pts[j], b = pts[Math.min(j+1, pts.length-1)]; t += dot(a[0] + (b[0]-a[0])*f + (rnd()-0.5)*spread, a[1] + (b[1]-a[1])*f + (rnd()-0.5)*spread, { r: 3.2, c }); } return t; };
  const top = [[975,270],[945,305],[900,326],[780,326],[660,326],[610,335],[578,355],[560,385]];
  s += grain(top, "#d97706", 520, 30) + grain(top, "#374151", 420, 28);
  s += grain([[560,385],[530,440],[515,520],[500,600],[488,650]], "#d97706", 420, 30);
  s += grain([[565,385],[560,470],[580,530],[620,590],[665,635],[680,650]], "#374151", 260, 24);
  for (const x of [396,609]) s += path(`M${x},638 L${x},780 C${x},805 ${x+142},805 ${x+142},780 L${x+142},638`,{fill:F.sky}) + oval(x+71,638,71,16,{fill:"#7dd3fc"});
  s += grain([[478,636],[505,636]], "#d97706", 40, 16) + grain([[665,636],[690,645]], "#374151", 30, 14);
  s += text("Powdered ore",693,198,B) + line(710,265,710,327,{w:5});
  s += lines(["Nonmagnetic","roller"],1045,283,{b:true,a:"start",gap:55});
  s += lines(["Magnetic","roller"],858,399,{b:true,gap:52});
  s += lines(["Nonmagnetic","ingredient"],198,457,{b:true,a:"start",s:48,gap:65}) + line(365,528,453,618,{w:5});
  s += text("Conveyor belt",864,569,B) + text("Magnetic ingredient",1032,629,{b:true,s:46}) + line(793,630,632,575,{w:5});
  s += text("Collectors",167,706,{b:true,s:48}) + line(318,697,386,697,{w:5}) + text("Collector",870,744,{b:true,s:46}) + line(760,743,722,743,{w:5});
  return s;
});

await pic(833, 1.641, 48, 4, () => {
  let s = "";
  s += rect(248,462,70,40,{fill:F.grey,c:GREY}) + rect(345,858,345,40,{fill:F.grey,c:GREY});
  s += rect(322,458,393,387,{fill:"#5eead4",edge:false});
  for (let i=0;i<170;i++) s += circ(330+rnd()*375, 470+rnd()*360, 2.5+rnd()*3.5, {fill:F.white,edge:false});
  s += rect(325,820,388,25,{fill:"#a8a29e",edge:false});
  s += poly([[310,355],[322,355],[322,845],[715,845],[715,462],[728,462],[728,858],[310,858]],{fill:"#312e81",c:"#312e81"});
  s += poly([[728,537],[848,537],[900,545],[1237,575],[1237,685],[1047,685],[1047,895],[957,895],[957,685],[728,685]],{fill:"#374151"});
  s += poly([[697,795],[762,795],[840,845],[840,885],[762,832],[697,832]],{fill:F.grey,c:GREY});
  s += path("M715,455 L762,455 L850,535 L728,537",{w:5});
  const froth = (x0,x1,y0,y1,n) => { let t=""; for(let i=0;i<n;i++) t += circ(x0+rnd()*(x1-x0), y0+rnd()*(y1-y0), 4+rnd()*6, {fill:F.white,c:GREY,w:1.5}); return t; };
  s += oval(1000,557,225,22,{fill:F.grey});
  s += froth(320,720,440,468,190) + froth(725,775,440,465,20) + froth(775,880,475,540,55) + froth(800,1200,542,570,130);
  s += rect(516,85,19,673,{fill:F.grey,c:GREY});
  s += rect(372,157,292,36,{rx:8,fill:F.dark}) + rect(494,188,58,44,{fill:"#78716c"});
  s += rect(203,298,278,20,{fill:F.grey,c:GREY}) + rect(481,292,89,31,{fill:F.dark});
  s += rect(404,758,241,47,{fill:F.grey}) + [455,510,565,605].map((x)=>line(x,758,x,805,{w:3})).join("") + line(404,765,645,765,{w:3});
  s += path("M492,76 C540,70 592,76 592,87 C592,96 560,101 526,101 C490,101 460,96 460,87 C460,82 466,80 476,78",{w:5}) + head(520,73,490,77,{h:24});
  s += ar(170,361,232,361,{w:8,h:32}) + ar(903,920,949,961,{w:8,h:32});
  s += text("Air supply",203,254,{b:true,s:52}) + text("Froth",737,384,B) + lines(["Concentrated","sulphide ore"],1115,427,{b:true,gap:54}) + ar(1115,496,1115,557,{w:6,h:30});
  s += text("Bubbles",195,634,{b:true}) + line(295,627,390,627,{w:5}) + lines(["Water and","Pine oil"],182,802,{b:true,gap:55}) + line(297,843,392,728,{w:5});
  s += text("Agitator",522,958,{b:true}) + line(529,928,529,775,{w:5}) + text("Gangue",1066,980,{b:true});
  return s;
});

await pic(834, 1.342, 42, 4, () => {
  let s = "";
  s += path("M305,278 L350,278 L350,582 L795,582 L795,278 L838,278 L838,622 L305,622 Z",{fill:F.dark});
  s += rect(362,326,420,200,{fill:F.red,edge:false}) + rect(362,526,420,44,{fill:"#fb923c",edge:false});
  s += poly([[770,545],[795,545],[855,625],[838,648],[765,569]],{fill:"#fb923c",c:"#c2410c"});
  s += poly([[350,255],[362,255],[362,569],[784,569],[784,255],[795,255],[795,582],[350,582]],{fill:INK});
  s += poly([[440,202],[440,110],[787,110]],{open:true,w:7}) + line(577,110,577,202,{w:7}) + line(700,110,700,202,{w:7}) + poly([[803,110],[848,110],[848,185],[793,255]],{open:true,w:7});
  for (const x of [416,549,675]) s += rect(x,202,50,278,{rx:6,fill:F.yellow,c:"#a16207"});
  s += line(787,64,787,153,{c:"#c2410c",w:8}) + line(804,86,804,133,{c:"#c2410c",w:8}) + text("+",747,60,B) + text("−",832,57,B);
  s += text("Anode (Graphite)",363,66,B);
  for (const p of [[414,214],[548,224],[680,213]]) s += ar(311,99,p[0],p[1],{w:3.5,h:20});
  s += lines(["Steel","tank"],188,410,{b:true,gap:46}) + ar(251,414,303,414,{w:4,h:22});
  s += lines(["Molten","aluminium"],54,551,{b:true,a:"start",gap:50}) + ar(251,550,383,550,{w:4,h:22});
  s += lines(["Cathode","(Graphite lining)"],910,252,{b:true,a:"start",gap:49}) + ar(893,262,797,262,{w:4,h:22});
  s += lines(["Mixture of alumina,","cryolite and fluorspar"],1118,406,{b:true,s:41,gap:57}) + ar(897,414,757,414,{w:4,h:22});
  s += lines(["Outlet for molten","aluminium"],916,544,{b:true,a:"start",gap:57}) + ar(903,582,855,620,{w:4,h:22});
  return s;
});

await pic(835, 2.107, 54, 5, () => {
  let s = "";
  s += path("M350,318 L843,318 L843,595 L652,830 L540,830 L350,595 Z",{fill:"#fde2cf",c:"none"});
  for (let y=345;y<760;y+=32) for (let x=370;x<830;x+=46) { const xl = y>595 ? 350+(y-595)*0.81 : 350, xr = y>595 ? 843-(y-595)*0.81 : 843, xx = x + ((y/32|0)%2)*20; if (xx>xl+12 && xx+16<xr) s += line(xx,y,xx+14,y,{c:"#c8a48a",w:4}); }
  s += poly([[540,830],[652,830],[652,897],[825,897],[825,1003],[893,1052],[862,1076],[770,1008],[365,1008],[365,897],[540,897]],{fill:"#d39a5b"});
  s += poly([[418,215],[535,215],[535,280],[636,397],[595,397],[415,282]],{fill:F.green,c:F.green});
  s += path("M415,172 L415,282 L595,397 L636,397 L537,280 L537,177",{w:5});
  s += path("M415,252 L350,252 L350,595 L540,830 M652,830 L843,595 L843,345 M843,297 L843,252 L537,252",{w:5});
  s += path("M843,297 L985,375 M843,345 L983,418",{w:5});
  for (const [x,y] of [[990,385],[1000,400],[985,430],[1000,445],[1028,450],[995,485],[1015,480],[1050,485],[1065,450],[1040,425],[1038,525],[993,415]]) s += line(x,y,x+8,y+15,{c:"#a8794f",w:6});
  s += path("M265,932 L558,932 Q572,932 572,918 L572,793 L620,793 L620,940 Q620,975 582,975 L265,975 Z",{fill:F.sky,c:F.sky});
  s += path("M265,932 L558,932 Q572,932 572,918 L572,793 L590,770 M604,770 L620,793 L620,940 Q620,975 582,975 L265,975",{w:5});
  s += text("powdered ore",508,86,{b:true,s:66}) + ar(483,145,483,242,{c:"#c2410c",w:7});
  s += text("gangue",1021,552,{b:true,s:62}) + text("ore suspension",1078,721,{b:true,s:60}) + line(829,705,682,641,{c:"#c2410c",w:7});
  s += text("water",150,950,{b:true,s:62}) + line(250,956,300,956,{c:"#c2410c",w:7});
  s += lines(["concentrated","ore"],928,1085,{b:true,a:"start",s:60,gap:75}) + line(918,1083,870,1052,{c:"#c2410c",w:7});
  return s;
});
