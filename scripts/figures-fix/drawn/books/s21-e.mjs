import { start, save, line, poly, rect, circ, dot, text, head, right, cut, foot, INK } from "./kit.mjs";
let S = 1;
const go = (i, w, h, s, fs, sw) => { S = s; start("b" + i, w, h, { fs: fs, sw: sw }); };
const done = (b) => save(`<g transform="scale(${1 / S}) translate(-44 -24)">${b}</g>`);
const onc = (o, r, p) => { const d = Math.hypot(p[0] - o[0], p[1] - o[1]); return [o[0] + ((p[0] - o[0]) / d) * r, o[1] + ((p[1] - o[1]) / d) * r]; };

// 1069
{ go(1069, 334, 418, 3.0, 96, 12);
const O = [583,596], R = 383;
const A = onc(O,R,[258,399]), B = onc(O,R,[797,278]), C = [A[0], 2*O[1]-A[1]], D = [B[0], 2*O[1]-B[1]];
const P = foot(O,A,B), Q = foot(O,C,D);
let b = circ(...O,R) + line(...A,...B) + line(...C,...D) + line(...P,...O) + line(...Q,...O) + right(P,B,O,84) + right(Q,D,O,84) + dot(...O,{r:30});
b += text("O",677,595) + text("P",512,282) + text("Q",505,905) + text("A",187,377) + text("B",853,238) + text("C",179,793) + text("D",868,966) + text("Fig. 6.12",592,1130,{s:132,b:true});
await done(b); }

// 1072
{ go(1072, 372, 417, 3.0, 96, 11);
const O = [603,534], R = 445, r = 243, y = 655;
const h = Math.sqrt(R*R - (y-O[1])**2), A = [O[0]-h,y], B = [O[0]+h,y];
let b = circ(...O,R) + circ(...O,r) + line(...A,...B) + dot(...O,{r:21});
b += text("O",603,462) + text("A",142,713) + text("P",366,715) + text("Q",836,722) + text("B",1074,718) + text("Fig. 6.9",606,1138,{s:132,b:true});
await done(b); }

// 1080
{ go(1080, 654, 458, 1.99, 78, 4);
const C = [432,483], R = 324, y = 303, h = Math.sqrt(R*R - (C[1]-y)**2);
const Rr = [C[0]-h,y], Sx = [C[0]+h,y], P = [C[0],y];
let b = circ(...C,R) + line(C[0],C[1]-R,C[0],C[1]+R) + line(...Rr,...Sx) + right(P,Sx,[C[0],C[1]-R],32) + dot(...C,{r:8});
b += text("Q",437,101) + text("R",115,276) + text("S",739,265) + text("P",470,366) + text("C",477,491) + text("T",432,868) + text("Fig. 6.19",1116,788,{s:96,b:true});
await done(b); }

// 1081
{ go(1081, 706, 484, 1.84, 70, 3.8);
const P = [575,470], R = 407;
const B = onc(P,R,[328,148]), C = [2*P[0]-B[0], B[1]], A = onc(P,R,[981,472]), D = [2*P[0]-A[0], A[1]];
const E = [P[0], B[1] + (A[1]-B[1]) * (P[0]-B[0]) / (A[0]-B[0])];
let b = circ(...P,R) + line(P[0],P[1]-R,P[0],P[1]+R) + line(...B,...A) + line(...C,...D) + dot(...E,{r:8}) + dot(...P,{r:8});
b += circ(535,310,11) + circ(607,310,11);
b += text("B",262,102) + text("C",863,122) + text("E",605,186) + text("D",108,466) + text("A",1018,492) + text("P",607,470) + text("Fig. 6.20",1131,790,{s:86,b:true});
await done(b); }

// 1082
{ go(1082, 757, 595, 1.72, 66, 3.8);
const O = [493,538], R = 397, y = 747, h = Math.sqrt(R*R - (y-O[1])**2);
const C = [O[0],O[1]-R], D = [O[0],O[1]+R], A = [O[0]-h,y], B = [O[0]+h,y], E = [O[0],y];
let b = circ(...O,R) + line(...C,...D) + line(...A,...B) + line(...C,...A) + line(...C,...B) + right(E,A,O,40) + right(E,B,O,40) + dot(...O,{r:8});
b += text("C",493,88) + text("O",527,537) + text("A",104,790) + text("B",858,800) + text("E",528,809) + text("D",490,988) + text("Fig. 6.21",1150,948,{s:86,b:true});
await done(b); }

// 1083
{ go(1083, 954, 894, 1.367, 52, 3.8);
const X = (v) => 609 + v * 115.5, Y = (v) => 616 - v * 115.5;
let b = line(70,616,1200,616) + head(100,616,42,616,{h:30}) + head(1170,616,1225,616,{h:30}) + line(609,190,609,1050) + head(609,220,609,158,{h:30}) + head(609,1010,609,1076,{h:30});
for (let v = -4; v <= 4; v++) b += dot(X(v),616,{r:8.5});
for (let v = -3; v <= 3; v++) if (v) b += dot(609,Y(v),{r:8.5});
for (const [x,y] of [[1,3],[-2,2],[4,-1],[-3,-2]]) b += dot(X(x),Y(y),{r:8.5});
for (const v of [-4,-3,-2,-1,1,2,3,4]) b += text(String(v).replace("-","−"), X(v) - (v < 0 ? 12 : 0), 661);
b += text("0",630,650);
for (const v of [-3,-2,-1,1,2,3]) b += text(String(v).replace("-","−"), v < 0 ? 572 : 585, Y(v) - (v > 0 ? 25 : -10));
b += text("Y",608,128,{s:56}) + text("X",1253,617,{s:56}) + text("P",772,270) + text("Q",324,385) + text("R",1122,743) + text("S",261,898) + text("T",658,738) + text("M",958,577) + text("Fig.7.11",598,1137,{s:68,b:true});
await done(b); }
