import { bridge, circuit, metreBridge, potentiometer } from "../circuitFigures";
import { circle, figure, line, poly, words } from "../figures";
import { bars, split, withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/** A small open arrow head at `to`, pointing away from `from`. */
function head(from: Point, to: Point, step?: number): Shape {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const side = (turn: number): Point => [to[0] - 13 * Math.cos(a + turn), to[1] - 13 * Math.sin(a + turn)];
  return { type: "line", at: [side(0.45), to, side(-0.45)], ink: 1, step };
}

/** Wires meeting at one point: currents coming in on the left, going out on the right. */
function junction(into: string[], out: string[]) {
  const node: Point = [280, 110];
  const wires = (list: string[], x: number, coming: boolean, step: number) =>
    list.flatMap((says, i) => {
      const end: Point = [x, list.length === 1 ? 110 : 30 + (160 * i) / (list.length - 1)];
      const mid: Point = [(end[0] + node[0]) / 2, (end[1] + node[1]) / 2];
      return [
        line(end, node, { step }),
        coming ? head(end, mid, step) : head(node, mid, step),
        words(coming ? x - 12 : x + 12, end[1], says, { side: coming ? "end" : "start", bold: true, step }),
      ];
    });
  return figure(
    `Currents at a junction. In: ${into.join(", ")}. Out: ${out.join(", ")}.`,
    220,
    wires(into, 130, true, 1),
    wires(out, 430, false, 2),
    circle(node[0], node[1], 7, { ink: 0 }),
  );
}

/** One branch from A to B carrying a current: resistors and cells (+ plate first), with the change in potential under each. */
function branch(current: string, parts: ["R" | "cell", string, string][]) {
  const at = (i: number) => 40 + (480 * (i + 1)) / (parts.length + 1);
  const y = 70;
  const ends = [40, ...parts.flatMap(([kind], i) => (kind === "R" ? [at(i) - 30, at(i) + 30] : [at(i) - 7, at(i) + 7])), 520];
  return figure(
    `A branch from A to B carrying ${current}: ${parts.map(([, name, change]) => `${name} (${change})`).join(", ")}.`,
    170,
    Array.from({ length: ends.length / 2 }, (_, i) => line([ends[2 * i], y], [ends[2 * i + 1], y])),
    parts.flatMap(([kind, name, change], i) => {
      const x = at(i);
      return [
        ...(kind === "R" ? [poly([[x - 30, y - 11], [x + 30, y - 11], [x + 30, y + 11], [x - 30, y + 11]])] : [line([x - 7, y - 22], [x - 7, y + 22]), line([x + 7, y - 11], [x + 7, y + 11])]),
        words(x, 28, name),
        words(x, 112, change, { bold: true, step: i + 1 }),
      ];
    }),
    [words(20, y, "A"), words(540, y, "B")],
    [line([50, 145], [130, 145], { ink: 1 }), head([50, 145], [130, 145]), words(142, 145, current, { side: "start", bold: true })],
  );
}

/** A galvanometer G with a shunt S beside it: the main current splits between the two. */
function shunted(main: string, igSays: string, isSays: string, gSays: string, sSays: string) {
  return figure(
    `A galvanometer ${gSays} with a shunt ${sSays} in parallel. The main current ${main} splits: ${igSays} through the galvanometer, ${isSays} through the shunt.`,
    204,
    [line([30, 102], [130, 102]), head([30, 102], [92, 102]), words(72, 78, main, { bold: true })],
    [line([130, 52], [130, 152]), line([430, 52], [430, 152]), line([430, 102], [530, 102])],
    [line([130, 52], [255, 52]), line([305, 52], [430, 52]), circle(280, 52, 25), words(280, 52, "G")],
    [line([130, 152], [250, 152]), line([310, 152], [430, 152]), poly([[250, 141], [310, 141], [310, 163], [250, 163]])],
    [head([130, 52], [222, 52], 1), words(188, 26, igSays, { bold: true, step: 1 }), words(372, 26, gSays)],
    [head([130, 152], [222, 152], 2), words(188, 182, isSays, { bold: true, step: 2 }), words(372, 182, sSays)],
  );
}

/** MHT-CET Physics, Current Electricity. From the notes and the past papers. */
export const CET_PHYSICS_CURRENT_ELECTRICITY = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Current Electricity", slug: "cet-physics-current-electricity" },
  [
    {
      title: "Kirchhoff's two rules and real cells",
      goal: "Use the junction rule and the loop rule, and handle a cell with internal resistance.",
      recall: [
        ask("Side by side", r`$6\ \Omega$ and $3\ \Omega$ are in parallel. What is the total resistance?`, r`$\dfrac{6 \times 3}{6 + 3} = 2\ \Omega$.`, undefined, after(circuit("wire", [[["R 6 Ω"], ["R 3 Ω"]]]))),
        ask("Who gets more?", r`A current of $3$ A splits between $6\ \Omega$ and $3\ \Omega$ in parallel. Find the two currents.`, r`$1$ A in $6\ \Omega$, $2$ A in $3\ \Omega$. The smaller resistance takes more.`, undefined, after(bars(split("3 A", [1, "1 A"], [2, "2 A"])))),
      ],
      basic: [
        ask("Nothing piles up", "5 A and 4 A flow into a point. 3 A flows out on one wire. What flows out on the other?", "5 + 4 − 3 = 6 A.", undefined, after(junction(["5 A", "4 A"], ["3 A", "6 A"]))),
        idea("Two rules", r`\sum I_{in} = \sum I_{out} \qquad \sum E = \sum IR`, ["Junction rule: it keeps charge.", "Loop rule: it keeps energy.", "A current with a minus sign flows the other way."], junction(["I₁", "I₂"], ["I₃", "I₄"])),
        q("d097a81e-e637-487f-a39f-1ba98ebc0e48"),
        q("6341c22a-23d8-45ad-a10c-fcdecf9b8b32", { faster: r`Add only the other four: in $= 17.5$, out $= 6$, so OP carries the rest, going out.` }),
        q("4c5b46df-28ee-4c50-a8bb-cbf5af3c0cac", { trap: r`(d) has the right two in the wrong order. The voltage law is named first, so energy comes first.` }),
      ],
      build: [
        idea("Walking from A to B", r`V_A - V_B = \text{sum of the drops}`, ["Along the current, a resistor drops $IR$.", "Entering a cell at + and leaving at −, it drops $E$.", "Meet a cell the other way, and it is a rise."], branch("1 A", [["R", "3 Ω", "drop 3 V"], ["cell", "4 V", "drop 4 V"], ["R", "2 Ω", "drop 2 V"]])),
        q("c5dc6ae5-66ea-447a-996a-0c328bd6e0d9", { trap: r`(b) $3$ V takes the cell as a rise: $4 + 2 - 3$. Look at which plate you meet first.` }),
        q("00908e2c-1748-4403-bb15-9949eb4385af", { trap: r`(b) $13$ V is $12 + 6 - 5$: the sign of the cell is wrong.` }),
        q("8d1fd0ae-2699-464c-a920-9a1a5966163b", { faster: "Cells against each other: subtract the e.m.f.s, then divide once." }),
        q("70fbf613-5f17-4622-8848-6a8c05ff2204", { trap: r`(a) gives $4$ V, which is the net e.m.f. Across $9\ \Omega$ the voltage is $IR$.`, faster: r`The voltage must be $9I$. Only one option pair fits that.` }),
      ],
      exam: [
        idea("A real cell", r`V = E - Ir \qquad r = \frac{E - V}{V/R}`, ["$r$ is the resistance inside the cell.", "While current flows, the terminal voltage $V$ is less than $E$.", "No current: $V = E$."], circuit(["cell E", "R r"], ["R R"])),
        q("f4497e71-4790-4c2c-9795-2de56dde9f17", circuit(["cell 3 V", "R r"], ["V 150 Ω"]), { faster: r`The volts split like the resistances: $2.5 : 0.5 = 150 : r$, so $r = 30\ \Omega$.` }),
        q("87dfcc37-ea62-4f54-beae-bc570f612259", circuit(["cell E", "R r₁", "cell E", "R r₂"], ["R R"]), { trap: "Zero voltage across a cell does not mean zero current. Its whole e.m.f. is used up inside it." }),
        q("ea433ca6-6c7c-42b9-80f9-bc6db0804537", { faster: r`Cells in parallel, + to +: the reading lies between $6$ V and $12$ V, nearer the cell with the smaller $r$.` }),
        challenge("009fb0bc-a5fe-4125-a23b-9310becf6225", { trap: r`(b) $8\ \Omega$ is $x + 2$. The $50$ W is for the whole section AB, so take away the $2\ \Omega$.` }),
      ],
      close: [
        wrong("The sign of a cell", "Every cell in the path is added.", "Draw the path. Mark each cell as a drop or a rise, then add.", branch("2 A", [["R", "1 Ω", "drop 2 V"], ["cell", "3 V", "drop 3 V"]])),
        recap("In = out at every junction.", "Round a loop, e.m.f.s equal the $IR$ drops.", "Along a branch, sign each resistor and cell.", "$V = E - Ir$ when the cell gives current."),
        ...homework("e1165a0b-ec7a-408b-a87c-b93c9cb8e62d", "fb01d7f8-95d1-4e1a-8112-76a235a31c0a", "c96764f5-3c9b-4f2c-9705-fe77afceaa42", "48458785-8a96-4656-a41f-03ab84c2aad1", "b1492e01-b4c7-4391-aa81-568231bb1f55", "faa064b7-cb27-4f50-ba46-8d7bd77058cd"),
      ],
    },
    {
      title: "Wheatstone bridge and metre bridge",
      goal: "Spot a balanced bridge, and find resistances from the null point of a metre bridge.",
      recall: [
        ask("Two paths", r`$20\ \Omega$ and $60\ \Omega$ are in parallel. What is the total?`, r`$\dfrac{20 \times 60}{80} = 15\ \Omega$.`, undefined, after(circuit("wire", [[["R 20 Ω"], ["R 60 Ω"]]]))),
        ask("In series first", r`One path has $10\ \Omega$ and $15\ \Omega$ in series. Another has $20\ \Omega$ and $30\ \Omega$. Each path?`, r`$25\ \Omega$ and $50\ \Omega$.`, undefined, after(bars(split("upper", [10, "10 Ω"], [15, "15 Ω"]), split("lower", [20, "20 Ω"], [30, "30 Ω"])))),
      ],
      basic: [
        ask("Same voltage?", r`Arms $10, 20$ on top and $15, 30$ below. Do B and D sit at the same potential?`, "Yes. Each path cuts the voltage in the ratio 1 : 2.", undefined, bridge(["10 Ω", "20 Ω", "15 Ω", "30 Ω"])),
        idea("Balance", r`\frac{P}{Q} = \frac{R}{S}`, ["At balance no current crosses the middle.", "So remove the middle arm, whatever it is.", "Two series paths are left, side by side."], bridge(["P", "Q", "R", "S"], { balanced: true })),
        q("62310872-ab17-4f21-ac12-5748d4434a4a", after(bridge(["10 Ω", "10 Ω", "30 Ω", "30 Ω"], { balanced: true, source: "3 V" })), { trap: r`(b) $0.15$ A is only the current in one path. The battery feeds both.` }),
        q("3710e383-49da-48c5-ac45-be21f9c59307", { faster: r`One path is twice the other, so the total is $\dfrac23$ of the smaller path.` }),
      ],
      build: [
        ask("Where is the balance?", r`A metre bridge has equal resistances in its two gaps. Where is the null point?`, "At 50 cm, the middle.", undefined, after(metreBridge(50, "R", "R"))),
        idea("The metre bridge", r`\frac{X}{R} = \frac{l}{100 - l}`, ["$l$ is measured from the end beside $X$.", "Swap the gaps: $l$ becomes $100 - l$.", "Scale both resistances: $l$ does not move."], metreBridge(40, "X", "R")),
        q("2ebd5dcd-eb1c-42ba-8c37-0f6c40b2b809", after(metreBridge(40, "40 Ω", "60 Ω")), { faster: r`The two add to $100$, so $l = 40$ cm at once.` }),
        q("4613dac4-2cbc-47c7-ba1e-083964cf3268", after(metreBridge(25, "10 Ω", "30 Ω")), { faster: r`Swapping moves $l$ to $100 - l$, so the shift is $100 - 2l$.` }),
        q("9805042e-a9d4-4fd0-9e8d-d4f29bea5cfb", metreBridge(40, "x", "9 Ω"), { trap: r`(a) puts the $3\ \Omega$ on the side that is already bigger. The null point then moves further from $50$ cm.`, faster: r`Balance at $50$ cm means the gaps are equal. Find $x$, then see what makes $9$.` }),
      ],
      exam: [
        q("5208879f-cee2-4bc4-b669-f6f45e814acd", metreBridge(20, "X", "Y"), { faster: r`Put the option in: if $X = 12$ then $Y = 48$, and $32 : 48 = 2 : 3$, as $40$ cm needs.` }),
        q("f0e693b8-9037-45ff-a343-c1de33c42f2a", metreBridge(40, "wire A", "wire B"), { trap: r`(a) $2:1$ uses the diameter ratio once. $\rho \propto Rd^2$.` }),
        q("2b650c2c-bcfa-465b-80af-97418b8980b3", after(metreBridge(40, "2 Ω", "3 Ω")), { trap: r`$1.2\ \Omega$ is the new right gap, not $X$. $X$ is what sits beside $3\ \Omega$.` }),
        challenge("9f16cd81-e009-4e82-9031-44f8b1b5ddef", { faster: r`Test $R = 15$: $l_1 = 25$ cm, and with $7.5\ \Omega$ it is $40$ cm $= 1.6 \times 25$.` }),
      ],
      close: [
        wrong("Balanced by looks", "The bridge is drawn evenly, so no current in the middle.", "Check the ratio P/Q = R/S first. If it fails, current flows in the middle.", bridge(["4 Ω", "4 Ω", "1 Ω", "3 Ω"])),
        recap("$P/Q = R/S$: remove the middle arm.", "$X/R = l/(100 - l)$, with $l$ beside $X$.", "A shunt makes a gap smaller; series makes it bigger.", "$l$ from the centre is $|l - 50|$."),
        ...homework("213a028d-9c81-42ea-a7a3-8669166ab127", "416c18f6-d9c4-4363-9abe-c650c8db3aa4", "3888b567-9592-4fb1-aa02-60f9fc1e5cc9", "a319cab3-2e40-4b0b-8baa-12f55ee4206b", "40ac5db3-9ede-449e-8830-fe4b4ac78e61", "4d7bb3de-532b-47e6-927f-904482dfc4cc"),
      ],
    },
    {
      title: "Galvanometer to ammeter: the shunt",
      goal: "Find a shunt, the share of current through the galvanometer, and the new range.",
      recall: [
        ask("Same voltage", r`$G = 99\ \Omega$ and $S = 1\ \Omega$ are in parallel. $100$ mA comes in. How much goes through G?`, "1 mA. G is 99 times larger, so it gets 1 part in 100.", undefined, after(shunted("100 mA", "1 mA", "99 mA", "G = 99 Ω", "S = 1 Ω"))),
        ask("Parallel total", r`What is the resistance of $99\ \Omega$ beside $1\ \Omega$?`, r`$\dfrac{99 \times 1}{100} = 0.99\ \Omega$, less than the smaller one.`, undefined, after(circuit("wire", [[["G 99 Ω"], ["R 1 Ω"]]]))),
      ],
      basic: [
        ask("A small meter", "A galvanometer can take only 1 mA. You must measure 100 mA. What do you do with the other 99 mA?", "Give it a second path beside the galvanometer: a shunt.", undefined, after(shunted("100 mA", "1 mA", "99 mA", "G", "S"))),
        idea("The shunt", r`I_g G = (I - I_g)S \qquad S = \frac{fG}{1 - f}`, ["$S$ is small and joins in parallel.", "$f$ is the share through the GALVANOMETER.", "Both paths have the same voltage."], shunted("I", "Ig", "I − Ig", "G", "S")),
        q("20255562-1082-4626-b500-fa640d8a82a1", after(shunted("100%", "5%", "95%", "G", "S")), { trap: r`(d) $G/21$ adds $1$ to $20$. The rule is $S = G/(n - 1)$.`, faster: r`Range goes up $n = 100/5 = 20$ times, so $S = G/19$.` }),
        q("5df3e247-819e-44dc-815f-5b7bf69512b2", shunted("100%", "4%", "96%", "G = ?", "S = 5 Ω"), { faster: r`Shunt takes $96$ parts, G takes $4$. So G is $24$ times the shunt.` }),
        q("8c231b65-bdba-41b9-8f0f-52177a5a79c2"),
      ],
      build: [
        idea("Ratios to remember", r`\frac{I_g}{I} = \frac{S}{S + G}`, ["Deflection is proportional to the current through G.", "Ammeter resistance $= \\dfrac{GS}{G + S} = fG$.", "To keep $I$ the same, add $\\dfrac{G^2}{G + S}$ in series."], shunted("I", "Ig", "I − Ig", "G", "S")),
        q("1235c59f-17f9-45c9-8da4-30b5a3315285", after(bars(split("current I", [1, "G: 4°"], [3, "8 Ω takes 12°"]))), { faster: r`G keeps $1$ part and the shunt takes $3$, so $G = 3 \times 8$.` }),
        q("8c600890-7801-4be7-9b47-4735d4adbe67", { faster: r`Ammeter resistance is the fraction times $G$: $0.25\% = \dfrac{1}{400}$.` }),
        q("ef11bf58-72d7-41cc-8a3e-cc9d8540523c", after(shunted("10 A", "10 mA", "9.99 A", "G = 75 Ω", "S")), { trap: r`First get $G = V/I = 75\ \Omega$. The $0.75$ V is not used anywhere else.`, faster: r`$n = 10\ \text{A} / 10\ \text{mA} = 1000$, so $S = 75/999$.` }),
      ],
      exam: [
        idea("Range goes up n times", r`n = \frac{I}{I_g} = 1 + \frac{G}{S} \qquad S = \frac{G}{n - 1}`, ["$G = S(n - 1)$ for any shunt on the same meter.", "Bigger range needs a smaller shunt."], bars(split("range n × Ig", [1, "Ig"], [4, "shunt: (n − 1) Ig"]))),
        q("de886e65-c231-4d28-a687-2448b9012057", { trap: r`(a) takes the new range as $nI$. It is increased BY $nI$, so it is $(n + 1)I$.` }),
        q("27b8b141-6355-4427-b6dc-36e7f1223867", { faster: r`Put $S' = S$: the answer must be $n$. Only one option gives $n$.` }),
        challenge("66b6386a-45e4-48cd-bd8a-24eaf4b5786a", { faster: r`Check $S = 0$: G is shorted, so you must add the whole $G$. Only one option does.` }),
      ],
      close: [
        wrong("Whose share?", "5% goes through G, so S = 19G.", "G takes the small share, so S is the small resistance: S = G/19.", bars(split("G takes 5%", [5, ""], [95, "shunt 95%"]))),
        recap("Shunt: small, in parallel.", "$S = G/(n - 1)$ for $n$ times the range.", "Ammeter resistance $= fG$.", "Same voltage across G and S."),
        ...homework("12f85edc-909e-4b87-850b-cb824197de47", "7ee91edf-0ec5-4fd5-8ea0-05266265226e", "ae745586-6354-4edc-9fb0-ddfe7f815844", "43db6954-7921-4adf-aa7a-9af2a7d6ae90", "5f0d3c91-a29a-44c7-b74f-9a47be11ffc3"),
      ],
    },
    {
      title: "Galvanometer to voltmeter",
      goal: "Find the series resistance for a voltmeter, and work with two ranges.",
      recall: [
        ask("Volts on the meter", r`A galvanometer of $100\ \Omega$ gives full scale at $1$ mA. What voltage is across it then?`, "1 mA × 100 Ω = 0.1 V.", undefined, after(circuit("cell 0.1 V", ["G 100 Ω"]))),
        ask("Ammeter or voltmeter", "Which has the larger resistance, an ammeter or a voltmeter?", "The voltmeter, by far.", undefined, after(circuit("cell V", ["R R", "G G"]))),
      ],
      basic: [
        ask("Make it read 1 V", r`That meter ($100\ \Omega$, $1$ mA) must show full scale at $1$ V. What total resistance is needed?`, r`$1\ \text{V} / 1\ \text{mA} = 1000\ \Omega$, so add $900\ \Omega$ in series.`, undefined, after(circuit("cell 1 V", ["R 900 Ω", "G 100 Ω"]))),
        idea("The series resistance", r`R = \frac{V}{I_g} - G = G\left(\frac{V}{V_g} - 1\right)`, ["$R$ is large and joins in series.", "$V/I_g$ is the WHOLE voltmeter: take $G$ away.", "$I_g$ = current per division × divisions."], circuit("cell V", ["R R", "G G"])),
        q("9b60b7af-6385-4dcc-913e-dc20a8ae6fe0", { trap: r`(c) divides by $V$. The meter reads $V_g$, so divide by $V_g$.`, faster: r`Take $V = 2V_g$: you need $R = G$. Only one option gives $G$.` }),
        q("71c5499c-9aef-4891-b46b-deddfabc6dfc", { trap: r`(c) has the right number but says parallel. A voltmeter resistance goes in series.` }),
        q("7b6cd0a0-315a-4763-8684-869fad254e7a"),
      ],
      build: [
        idea("Range × n", r`G + R = n\,G \quad\Rightarrow\quad R = (n - 1)\,G`, ["Same current, $n$ times the volts: $n$ times the resistance.", "Here $G$ means the whole meter you start with."], bars(split("range n V", [1, "G"], [3, "add (n − 1) G"]))),
        q("97c64b0f-32fd-4f7f-8fca-5fee9a771071", after(bars(split("new voltmeter", [1, "G"], [3, "nG"]))), { trap: r`(a) $n$ forgets the galvanometer's own share of the voltage.` }),
        q("b3e89d30-e6de-4e44-b4a3-22a5e8af9665", after(bars(split("15 V", [10, "50 Ω: 10 V"], [5, "25 Ω: 5 V"]))), { faster: r`Range grows by half, so add half of $50\ \Omega$.` }),
        q("297f1858-464b-4965-a5a6-22166da925cf", { faster: r`$160$ V is $2000$ times $80$ mV, so $R = 1999 \times 5\ \Omega$.` }),
      ],
      exam: [
        ask("Double the range", "The range of a voltmeter must be doubled. What happens to its total resistance?", "It doubles, because the full scale current stays the same.", undefined, after(bars(split("range V", [1, "G + R"]), split("range 2V", [1, "G + R"], [1, "G + R"])))),
        q("002418ed-55cd-492f-bf60-adc46e999f24", { trap: r`Adding $1000$ to the $100$ gives $900\ \Omega$: not an option. So $1000$ replaces $100$: $2(G + 100) = G + 1000$.` }),
        q("79317796-76ef-4a2a-9fc5-f072c29d8d98", { trap: r`(b) $800\ \Omega$ drops the first $100\ \Omega$. "Another additional" means the total is $R + 1100$.` }),
        q("779fc844-387e-485a-ae94-49c638c50282", { trap: r`(d) $1600$ adds $G$ instead of taking it away.`, faster: r`Doubling means the extra $1500\ \Omega$ equals the old total: $X + 100 = 1500$.` }),
        challenge("d936d06a-f24f-492a-a372-09d2bb0e3ff7", { faster: r`Half the range is half the total. The drop $980 - 470 = 510$ is that half.` }),
      ],
      close: [
        wrong("Forgetting G", "Resistance to add = V/Ig.", "V/Ig is the whole voltmeter. Add only V/Ig − G.", circuit("cell V", ["R V/Ig − G", "G G"])),
        recap("Voltmeter: large resistance in series.", "$R = V/I_g - G$.", "Range $\\times n$: total resistance $\\times n$.", "Read whether a resistance is added or replaced."),
        ...homework("11ae0176-9d84-45df-9543-177e5be2cd72", "6a4b98e7-69fd-4091-9d52-f9caec674fe1", "0590db8c-6924-40e6-8fc6-9b29142b0382", "8e687279-7ded-4fe5-a86d-e087b21fb3db", "7c2c7cab-b88e-4b2f-a0db-57e3d60bde1d"),
      ],
    },
    {
      title: "Potentiometer",
      goal: "Find the potential gradient, compare cells, and find internal resistance from balancing lengths.",
      recall: [
        ask("Volts per metre", r`$4$ V is across a uniform wire $5$ m long. How many volts per metre?`, "0.8 V/m.", undefined, after(bars(split("5 m, 4 V", [1, "0.8 V"], [1, "0.8 V"], [1, "0.8 V"], [1, "0.8 V"], [1, "0.8 V"])))),
        ask("Share in series", r`$3$ V drives $20\ \Omega$ and $10\ \Omega$ in series. Voltage across the $20\ \Omega$?`, "2 V.", undefined, after(circuit("cell 3 V", ["R 20 Ω", "R 10 Ω"]))),
      ],
      basic: [
        ask("Half the wire", "2 V is across a uniform wire. A cell balances at the exact middle. What is its e.m.f.?", "1 V.", undefined, after(potentiometer(100, [[50, "cell"]]))),
        idea("Potential gradient", r`k = \frac{V_{wire}}{L} = \frac{I R_w}{L} \qquad E = kl`, ["At balance the test cell gives no current.", "Find $I$ from the whole main circuit first.", "Only the wire's share of the voltage sets $k$."], potentiometer(400, [[250, "E"]])),
        q("1028c835-e77b-4d2a-af42-57a34cefd1d1", after(potentiometer(500, [[200, "E"]])), { trap: r`(b) $0.8$ is the gradient itself. Multiply by the $2$ m.`, faster: r`$200$ of $500$ cm is $\dfrac25$ of the wire: $\dfrac25 \times 4$ V.` }),
        q("12c07b00-2375-4245-808c-f0cfeda1486f", circuit("cell 3 V", ["R 10 Ω", "R 20 Ω"]), { trap: r`(d) $0.3$ V/m puts all $3$ V on the wire and forgets the $10\ \Omega$.` }),
        q("a4023ce0-8700-4b28-bc65-ef1f1812d869", { faster: r`$I = 4/1000 = 4$ mA. $0.75$ m of the wire is $0.9375\ \Omega$. Multiply.` }),
      ],
      build: [
        idea("A longer wire", r`l = \frac{E}{k}`, ["Same voltage on a longer wire: smaller $k$.", "Then the same cell needs MORE length.", "More series resistance also lowers $k$."]),
        q("671b51cd-ac69-4a38-8c87-3cb6458fe14e", { trap: r`(d) $\dfrac{2L}{15}$ makes the length shorter. A longer wire needs a longer balance.`, faster: r`The length grows as the wire grows: $\dfrac L5 \times \dfrac32$.` }),
        idea("Two cells", r`\frac{E_1}{E_2} = \frac{l_{sum} + l_{diff}}{l_{sum} - l_{diff}}`, ["Helping: $E_1 + E_2$ balances.", "Opposing: $E_1 - E_2$ balances.", "$E_1$ alone, then opposing: $\\dfrac{E_1}{E_1 - E_2} = \\dfrac{l_1}{l_2}$."], potentiometer(400, [[300, "E₁+E₂"], [100, "E₁−E₂"]])),
        q("05ba527c-a814-4cb5-bbae-0e524f6c888f", after(potentiometer(400, [[290, "sum"], [30, "diff"]])), { faster: r`$0.3$ is about a tenth of $2.9$, so the length is about a tenth of $290$.` }),
        q("407738df-7ea2-4279-b3e5-cf9260d3fe2e", { faster: r`Try $E_2 = E_1/2$: then $l_2 = l_1/2$ and the ratio is $2$. Only one option gives $2$.` }),
      ],
      exam: [
        idea("Internal resistance", r`r = R\,\frac{l_0 - l}{l}`, ["$l_0$: cell alone, it reads $E$.", "$l$: cell shunted by $R$, it reads only $V$.", "So $l_0$ is always the longer length."], potentiometer(400, [[300, "open"], [200, "shunted"]])),
        q("12eaf007-edc1-4212-b80d-a319a06653dc", { faster: r`Put $r = 5$ back: $200 \times \dfrac{10}{5} = 400$ and $300 \times \dfrac{20}{15} = 400$. The same $l_0$.` }),
        q("01b538e9-40ad-44ba-b4fb-2cf1faae54b6", { trap: "25 cm is the increase. The second length is 175 cm, not 25 cm." }),
        challenge("9c717ef4-9b84-4e4d-8801-5ebafb475c8a", { trap: "(b) has the right lengths in the wrong order. Helping cells need the longer wire.", faster: r`The lengths are in the ratio $2.4 : 0.2 = 12 : 1$. Only one pair fits.` }),
      ],
      close: [
        wrong("Which length is e.m.f.?", "The shunted length measures E.", "With a shunt the cell gives current, so it reads V. Only the open length measures E.", potentiometer(400, [[300, "E"], [200, "V"]])),
        recap("$E = kl$, with $k$ from the wire's share of voltage.", "Longer wire or more series resistance: longer balance.", "Sum and difference: $(l_1 + l_2)/(l_1 - l_2)$.", "$r = R(l_0 - l)/l$."),
        ...homework("3e7a31fa-3829-4690-9469-fd17018d5e7d", "a4fdcfcf-fb54-4c97-a549-87fe98f57ab0", "392b13ac-b627-405b-aa4a-9a148a9f7614", "237ac801-bc0c-4fcf-be5e-3eb8418f7206", "e4585235-e129-44d1-803e-5894a147a050", "bb2a7d6f-ed7c-4dec-a13d-1f4d5ed2017a"),
      ],
    },
  ],
);
