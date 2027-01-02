import * as K from "./s7-h.mjs";
const { pic, line, poly, path, circ, oval, dot, text, lines, curve, arc, F, INK, BL, xx, hd, on2, at2, rect, on, label } = K;
{ // 305
  const { save } = pic(305, 409, 387, 82, 6); let b = "";
  b += line(205,70,205,992,{w:7}) + line(205,992,1215,992,{w:7});
  b += curve([[245,938],[280,800],[320,668],[390,522],[470,392],[560,303],[680,235],[780,210],[860,202],[945,207]],{w:5});
  b += line(292,942,832,397,{w:5});
  b += path("M678 235C635 180 625 110 700 106",{w:5}) + hd([690,106],[728,105],{h:32});
  b += path("M775 452C730 390 720 330 800 325",{w:5}) + hd([790,326],[830,326],{h:32});
  b += text("A",770,90,{s:90}) + text("B",870,310,{s:90});
  b += text("Species richness",112,722,{r:-90}) + line(143,345,143,208,{arrow:"end",h:36,w:8});
  b += text("Area",520,1050) + line(705,1036,838,1036,{arrow:"end",h:36,w:7});
  await save(b);
}
const oc = (s,x,y) => circ(x,y,21,{fill:"white",w:2}) + text(s,x,y,{s:24});
{ // 306
  const { save } = pic(306, 693, 1039, 30, 2); let b = "";
  const RD = "#b91c1c", S = { c: "#64748b", w: 2.4 };
  const cell = (x1,y1,x2,y2) => rect(x1,y1,x2-x1,y2-y1,{rx:(y2-y1)/2,fill:"#fef9c3",c:"#64748b",w:2.5});
  const chr = (x,y) => curve([[x-16,y-4],[x-2,y-14],[x+8,y-2],[x-8,y+8],[x-12,y-6],[x+6,y-10],[x+14,y+6],[x,y+13],[x-6,y],[x+12,y-4]],{c:BL,w:2});
  const pl = (x,y,r=15) => circ(x,y,r,{fill:"white",c:BL,w:2.2}) + rect(x-8,y-r-5,17,10,{fill:RD,edge:false});
  const ar = (x,y1,y2) => line(x,y1,x,y2,{c:RD,w:3,arrow:"end",h:18});
  const ld = (x1,y1,x2,y2) => line(x1,y1,x2,y2,S);
  b += text("Donor cell",184,53) + cell(80,84,285,128) + circ(170,105,14,{fill:"white",c:BL,w:2}) + curve([[162,102],[170,96],[178,106],[166,112],[164,103],[176,100],[172,111]],{c:RD,w:2});
  b += ar(178,133,168) + oc("A",99,167);
  b += curve([[120,262],[140,235],[175,215],[260,195],[272,225],[235,255],[190,245],[200,225],[225,235],[215,258],[150,250],[118,262]],{c:RD,w:2}) + curve([[132,190],[165,172],[200,188],[170,205],[125,215],[135,185],[190,178],[240,190],[245,215],[200,232],[130,228],[132,190]],{c:RD,w:2}) + oval(168,183,12,10,{c:RD,w:2});
  b += circ(118,260,11,{fill:RD,edge:false}) + line(112,262,80,275) + lines(["Target","DNA"],105,312,{gap:38});
  b += ar(180,271,336);
  for (const [x,y,a] of [[120,354,-11],[193,361,6],[88,386,-12],[153,398,-11]]) b += `<rect x="${x-23}" y="${y-6}" width="46" height="12" fill="${RD}" transform="rotate(${a} ${x} ${y})"/>`;
  b += oc("B",101,437);
  b += text("Vector",685,53) + text("(a plasmid or bacteriophage)",685,93) + circ(664,175,53,{c:BL,w:2.5}) + text("Vector",664,174) + ar(674,234,330);
  b += path("M651 347A59 53 0 1 0 709 337",{c:BL,w:2.5}) + text("Vector DNA",819,327) + ld(781,348,749,386);
  b += lines(["Isolation of","desired DNA"],475,221,{gap:40}) + ld(285,226,355,226);
  b += lines(["Enzymatic","fragmentation","by restriction","enzyme"],453,353,{gap:40}) + ld(227,317,350,317) + ld(516,317,638,317);
  b += poly([[250,392],[445,473],[601,404]],{open:true,...S}) + ar(446,477,518) + oc("C",340,473);
  b += lines(["Joining of target DNA and","cloning vector by DNA ligase"],690,501,{gap:39});
  b += circ(453,597,59,{fill:"white",c:BL,w:2.5}) + rect(430,533,35,11,{fill:RD,edge:false}) + text("rDNA",452,599) + lines(["Target","DNA"],237,548,{gap:38}) + ld(273,552,418,549);
  b += oc("D",315,629) + lines(["Introduction into a bacterial","host cell (Transformation","viral infection)"],712,664,{gap:39});
  b += cell(58,650,300,702) + chr(98,676) + text("Host bacteria",184,724) + path("M318 669C380 670 420 695 456 728",S) + oc("E",367,724);
  b += ar(457,666,766) + cell(348,771,571,820) + chr(383,797) + pl(523,797);
  b += lines(["Transformed host","cell containing rDNA","molecule"],738,797,{gap:39});
  b += ar(462,826,865) + ar(462,877,930) + oc("F",367,864) + ld(479,845,573,886) + lines(["Selection, identification","and amplification"],739,910,{gap:39});
  b += cell(352,937,580,986) + chr(387,962) + pl(485,961) + pl(531,961);
  b += ar(467,993,1035) + ar(467,1047,1102) + oc("G",367,1025) + ld(476,1010,540,1010) + text("Cell multiplication",678,1009) + ld(480,1065,540,1065);
  b += lines(["Protein production from","cloned gene"],715,1088,{gap:40});
  b += cell(348,1109,593,1160) + chr(386,1135) + pl(489,1133) + pl(540,1133);
  for (const [x,y] of [[466,1124],[472,1113],[483,1115],[500,1114],[510,1122],[518,1113],[528,1115],[556,1115],[560,1126],[548,1111]]) b += circ(x,y,3,{fill:RD,edge:false});
  b += ld(558,1138,660,1163) + lines(["Protein encoded by","insert DNA"],739,1197,{gap:39}) + ar(470,1167,1232);
  b += rect(349,1249,252,50,{c:BL,w:2.5}) + text("Protein harvesting",475,1274);
  await save(b);
}
{ // 307
  const { save } = pic(307, 651, 1176, 31, 2); let b = "";
  const COL = { r: "#dc2626", g: "#16a34a", c: "#67e8f9", y: "#fde047" }, top = "rgcycrggycr", bot = "cyrgrcyygrc";
  const xs = Array.from({ length: 11 }, (_, i) => 173 + i * 27.8);
  const bar = (y, fill = "#1e3a8a", x1 = 159, x2 = 480) => rect(x1,y,x2-x1,15,{fill,w:1});
  const teeth = (seq, y, ix = [0,1,2,3,4,5,6,7,8,9,10]) => ix.map((i) => rect(xs[i],y,15,28,{fill:COL[seq[i]],w:1})).join("");
  const big = (x,y1,y2) => poly([[x-7,y1],[x+7,y1],[x+7,y2-16],[x+14,y2-16],[x,y2],[x-14,y2-16],[x-7,y2-16]],{fill:INK,w:1});
  b += text("1 copy of desired gene",352,50);
  b += bar(79) + teeth(top,94) + teeth(bot,123) + bar(151) + big(320,176,250);
  b += bar(271) + teeth(top,286) + teeth(bot,387) + bar(416);
  b += big(320,441,515) + bar(545) + teeth(top,560) + teeth(bot,589,[0,1]) + bar(617,"#e9d5ff",161,232);
  const open = (pts) => poly(pts,{fill:"white",w:1.6});
  b += open([[236,619],[252,619],[252,612],[269,624],[252,636],[252,629],[236,629]]);
  b += bar(646,"#e9d5ff",411,481) + open([[408,648],[390,648],[390,641],[373,653],[390,665],[390,658],[408,658]]) + teeth(bot,660,[9,10]) + teeth(top,685) + bar(714,"#1e3a8a");
  // strand under the lower primer pairs with the bottom set
  b += big(320,737,797);
  b += bar(811) + teeth(top,826) + teeth(bot,854) + bar(882,"#e9d5ff") + bar(935,"#e9d5ff") + teeth(top,950) + teeth(bot,978) + bar(1006);
  b += big(320,1025,1068) + big(325,1182,1233);
  b += line(97,85,97,1017,{w:2}) + line(97,85,140,85,{w:2}) + line(97,1017,140,1017,{w:2});
  b += text("First cycle completes",70,554,{r:-90});
  const num = (s,x,y) => circ(x,y,22,{fill:"#fde047",w:1.6}) + text(s,x,y,{s:34});
  b += num("1",605,172) + text("Denaturation (90-98 ^{0}C)",596,224);
  b += lines(["DNA strands","separated"],589,333,{gap:39});
  b += num("2",582,442) + lines(["Annealing of primers","(40-60 ^{0}C)"],591,506,{gap:40});
  b += lines(["Replicating DNA","strands using","Taq polymerase","(70-75 ^{0}C)"],619,670,{gap:39});
  b += num("3",579,829) + lines(["2 copies of","desired gene","(renaturation)"],592,910,{gap:39});
  b += lines(["Second cycle continues to form","4 copies of desired DNA"],320,1119,{gap:39});
  b += lines(["Cycle continues to produce","2^{n} copies of DNA"],322,1265,{gap:40});
  await save(b);
}
{ // 311
  const { save } = pic(311, 697, 549, 44, 5); let b = "";
  const A=[708,82], L=[214,998], Rr=[1205,998];
  const at = (y) => [A[0]+((L[0]-A[0])*(y-A[1]))/(L[1]-A[1]), A[0]+((Rr[0]-A[0])*(y-A[1]))/(Rr[1]-A[1])];
  const band = (y1,y2,fill) => { const [a,b2]=at(y1), [c,d]=at(y2); return poly([[a,y1],[b2,y1],[d,y2],[c,y2]],{fill,w:0.1,c:fill}); };
  b += band(83,333,"#fefce8") + band(333,520,"#fef9c3") + band(520,733,"#fef08a") + band(733,998,"#fde047");
  for (const y of [333,520,733]) { const [a,c]=at(y); b += line(a,y,c,y,{w:10}); }
  b += poly([A,Rr,L],{w:11});
  b += lines(["Tertiary","Consumer"],441,178,{gap:60}) + lines(["Secondary","Consumers"],337,391,{gap:62}) + lines(["Primary","Consumers"],228,596,{gap:62}) + text("Producers",178,815);
  b += lines(["10 kg","owls"],709,265,{gap:66}) + text("50 kg snakes",701,421) + text("100 kg mice",688,610) + text("900 kg grasses",709,845);
  b += lines(["4^{th} Trophic","level"],830,188,{gap:60,a:"start"}) + lines(["3^{rd} Trophic","level"],928,402,{gap:62,a:"start"}) + lines(["2^{nd} Trophic","level"],1028,604,{gap:62,a:"start"});
  b += text("1^{st}",1236,778) + text("Trophic",1240,842) + text("level",1240,908);
  await save(b);
}
