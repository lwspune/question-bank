import * as k from "./s16-lib.mjs";
const { pic, text, lines, line, poly, path, dot, rect, oval, circ, curve, head, F, INK, GREY } = k;
const B = { b: true };

await pic(836, 2.107, 66, 5, () => {
  let s = "";
  const blue = "#0284c7", red = "#c2410c", m = (364-52)/(570-265);
  s += poly([[146,364],[1238,364],[1238,946],[146,946]]);
  s += line(265,52,570,364,{c:blue,w:6}) + head(455,246,495,287,{c:blue,h:40});
  s += line(570,364,1298,364+728*m,{c:blue,w:5,dash:"22 14"});
  s += line(570,364,781,946,{c:red,w:6}) + head(621,505,637,550,{c:red,h:40});
  const xe = 1085, slope = m;
  s += line(781,946,xe,946+(xe-781)*slope,{c:blue,w:6}) + head(968,946+187*slope,1006,946+225*slope,{c:blue,h:40});
  for (const x of [292,416]) s += dot(x,52+(x-265)*m,{r:9,c:blue});
  for (const x of [902,1065]) s += dot(x,946+(x-781)*slope,{r:9,c:blue});
  s += line(570,142,570,515,{w:6}) + line(781,796,781,1135,{w:6});
  const mark = (a,b,c) => poly([a,b,c],{open:true,w:4});
  s += mark([519,302],[541,286],[564,290]) + mark([572,475],[596,471],[611,452]) + mark([737,835],[756,819],[779,822]) + mark([783,1019],[808,1014],[822,993]);
  s += text("A",243,80) + text("B",353,225) + text("N",645,299) + text("P",121,326) + text("Q",1248,296) + text("R",1290,946) + text("S",82,938) + text("M",705,996) + text("C",940,1019) + text("D",1125,1182);
  s += text("i",512,208,B) + text("r",599,515,B) + text("i_1",750,718,B) + text("e",821,1052,B);
  s += text("Air",1145,188,B) + text("Glass",1114,620,B) + text("Air",1175,1069,B) + lines(["Refraction","of light"],464,702,{b:true,gap:90});
  return s;
});

await pic(837, 2.077, 52, 5, () => {
  let s = circ(881,390,261,{fill:F.sky,edge:false});
  const p = (pts,c) => poly(pts,{open:true,c,w:9});
  s += p([[55,76],[710,199]],"#eab308") + p([[710,199],[1123,303],[740,610],[303,692]],"#be185d") + p([[703,200],[1133,400],[673,557],[238,589]],"#312e81");
  s += poly([[405,130],[428,156],[395,171]],{open:true,w:5});
  s += poly([[482,550],[459,577],[492,592]],{open:true,w:5}) + poly([[548,622],[526,648],[558,662]],{open:true,w:5});
  s += text("Light ray",370,77,{b:true,s:66}) + text("Water droplet",405,367,{b:true,s:62}) + text("Internal reflection",1030,727,{b:true,s:60});
  s += line(1142,352,1200,688,{w:6});
  return s;
});

await pic(838, 1.361, 40, 4, () => {
  let s = "";
  const frame = "M95,32 L1290,32 Q1336,32 1336,80 L1336,685 Q1336,732 1290,732 L95,732 Q47,732 47,685 L47,80 Q47,32 95,32 Z";
  s += path(frame,{c:F.dark,w:3});
  s += path("M884,732 C915,640 1000,545 1100,518 C1180,500 1260,500 1336,505 L1336,685 Q1336,732 1290,732 Z",{fill:"#5eead4",c:"#0f766e"});
  s += path("M945,732 C970,650 1030,575 1120,545 C1200,525 1270,525 1336,528",{w:14});
  s += path("M960,732 C985,660 1040,590 1125,560 C1200,540 1270,540 1336,545 L1336,685 Q1336,732 1290,732 Z",{fill:F.green,c:"none"});
  const dash = (d) => path(d,{c:GREY,w:3,dash:"12 10"});
  s += dash("M590,732 C700,520 860,380 1000,310 C1120,260 1240,258 1336,260") + dash("M675,732 C760,590 880,460 1000,390 C1120,335 1250,330 1336,334") + dash("M767,732 C830,640 900,560 1000,490 C1100,435 1230,418 1336,420");
  s += line(63,501,1322,501,{c:GREY,w:3});
  const sun = "#f97316";
  s += circ(228,235,78,{fill:"#fb923c",c:sun}) + circ(235,606,78,{fill:"#fb923c",c:sun});
  const ray = "#d97706";
  s += line(307,228,1315,503,{c:ray,w:7,dash:"16 11"});
  s += path("M316,595 L800,440 L1000,427 L1100,447 L1315,503",{c:ray,w:7});
  s += head(405,566,440,555,{c:ray,h:36}) + head(965,429.4,1004,427,{c:ray,h:38});
  const pill = (x,y,w,h,t) => rect(x,y,w,h,{rx:h/2,fill:F.white,c:F.dark}) + text(t,x+w/2,y+h/2+1,{b:true,s:39});
  s += pill(955,157,370,76,"Atmospheric layers") + pill(57,322,350,78,"Apparent position") + pill(52,413,198,74,"Horizon") + pill(303,651,275,75,"Real position");
  s += line(1193,233,1138,326,{w:3,c:GREY}) + line(1193,233,1174,409,{w:3,c:GREY}) + line(1193,233,1229,475,{w:3,c:GREY});
  s += text("Earth",1232,640,{b:true,s:46});
  return s;
});

await pic(839, 1.064, 33, 4, () => {
  let s = "";
  const red = "#dc2626", body = F.grey;
  s += path("M157,33 L87,110 L87,243 L100,255 L215,255 L229,243 L229,110 Z",{fill:body}) + line(87,112,229,112);
  s += rect(100,255,114,672,{fill:body}) + rect(100,262,114,148,{fill:red}) + rect(100,562,114,156,{fill:red});
  for (const y of [264,410,562,718,810,905]) s += line(100,y,214,y);
  const booster = (x,w,top) => poly([[x,1292],[x,top+80],[x+w,top+80],[x+w,1292]],{fill:body}) + poly([[x,top+80],[x+w/2,top],[x+w,top+80]],{fill:red}) + line(x,1075,x+w,1075) + line(x,1188,x+w,1188);
  const noz = (x) => poly([[x+5,1292],[x+65,1292],[x+73,1316],[x-4,1316]],{fill:red});
  s += booster(53,40,897) + booster(228,40,897) + booster(72,61,897) + booster(189,61,897) + noz(68) + noz(190);
  s += poly([[133,1190],[150,1203],[173,1203],[190,1190],[190,1292],[178,1296],[181,1306],[142,1306],[145,1296],[133,1292]],{fill:red});
  s += poly([[144,1056],[162,1028],[180,1056],[180,1190],[171,1197],[153,1197],[144,1190]],{fill:body}) + poly([[144,1056],[162,1028],[180,1056]],{fill:red});
  const arrow = (x1,y,x2) => line(x1,y,x2,y,{arrow:"end",c:"#be185d",w:10,h:36});
  const t = (a,x,y,gap) => a.map((v,i)=>text(v,x,y+i*gap,{a:"start"})).join("");
  s += t(["Place for","satellite"],332,172,45) + arrow(317,195,242);
  s += t(["Fourth stage using","liquid fuel"],327,342,46) + arrow(305,365,230);
  s += t(["Third stage","using solid fuel"],327,475,46) + arrow(305,498,232);
  s += t(["Second stage","using liquid","fuel"],332,636,46) + arrow(300,682,225);
  s += t(["First stage","using solid fuel"],325,853,46) + arrow(300,878,225);
  s += t(["Engine using","solid fuel","which provides","the initial thrust"],357,1047,46) + arrow(345,1124,270);
  return s;
});
