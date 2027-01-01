import { box, circle, figure, line, poly, words } from "../figures";
import { piston, pv } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

type Pt = [number, number];
const arrow = (from: Pt, to: Pt, step?: number): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const tip = (turn: number): Pt => [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)];
  return [line(from, to, { step, ink: 0 }), poly([to, tip(0.45), tip(-0.45)], { step, ink: 0, fill: "blue" })];
};

/** A system in a box: heat on the left, work on the right, each arrow in or out as its sign says. */
const flow = (heat: string, heatIn: boolean, work: string, workIn: boolean, inside: string) =>
  figure(
    `A system. Heat ${heatIn ? "goes in" : "comes out"}: ${heat}. Work is done ${workIn ? "on" : "by"} it: ${work}. ${inside}`,
    200,
    box(200, 50, 160, 120, { fill: 0 }),
    words(280, 24, "system", { bold: true }),
    ...arrow(heatIn ? [40, 110] : [192, 110], heatIn ? [192, 110] : [40, 110], 1),
    words(108, 82, heat, { step: 1 }),
    ...arrow(workIn ? [520, 110] : [368, 110], workIn ? [368, 110] : [520, 110], 2),
    words(452, 82, work, { step: 2 }),
    words(280, 110, inside, { step: 3, bold: true })
  );

/** Open, closed and isolated vessels, with what can cross each wall. */
const systems = () =>
  figure(
    "Three vessels: open lets matter and heat cross, closed only heat, isolated nothing.",
    270,
    ...[
      ["open", "matter, heat"],
      ["closed", "heat only"],
      ["isolated", "nothing"],
    ].flatMap(([name, crosses], i): Shape[] => {
      const x = 40 + i * 180;
      const step = i + 1;
      return [
        box(x + 20, 110, 80, 60, { fill: 0, step }),
        { type: "line", at: [[x + 20, 70], [x + 20, 170], [x + 100, 170], [x + 100, 70]], step, ink: 0 },
        ...(i > 0 ? [line([x + 12, 70], [x + 108, 70], { step, ink: 0 })] : []),
        ...(i === 2 ? [{ type: "line", at: [[x + 8, 62], [x + 8, 182], [x + 112, 182], [x + 112, 62], [x + 8, 62]], step, ink: 1 } as Shape] : []),
        ...(i === 0 ? arrow([x + 60, 96], [x + 60, 30], step) : []),
        ...(i < 2 ? arrow([x + 88, 140], [x + 140, 140], step) : []),
        words(x + 60, 212, name, { bold: true, step }),
        words(x + 60, 246, crosses, { step }),
      ];
    })
  );

type Mole = [name: string, count: number, gas: boolean];
/** Gas moles as dots, one dot a mole; a solid or liquid is a flat slab and counts nothing. */
const moles = (left: Mole[], right: Mole[], says: string) => {
  const all = [...left, ...right];
  const wide = 92;
  const start = 280 - (all.length * wide + 60) / 2;
  const at = (i: number) => start + i * wide + (i >= left.length ? 60 : 0);
  const mid = start + left.length * wide + 30;
  return figure(
    `Gas moles drawn as dots. ${left.map((m) => m[0]).join(" + ")} gives ${right.map((m) => m[0]).join(" + ")}. ${says}`,
    250,
    ...all.flatMap(([name, n, gas], i): Shape[] => {
      const x = at(i) + 6;
      const step = i < left.length ? 1 : 2;
      return [
        box(x, 20, 80, 130, { step }),
        ...(gas
          ? Array.from({ length: Math.ceil(n) }, (_, j) => circle(x + 24 + (j % 2) * 32, 128 - Math.floor(j / 2) * 32, j + 1 > n ? 7 : 12, { fill: 0, step }))
          : [box(x + 4, 112, 72, 34, { fill: 2, step })]),
        words(x + 40, 176, name, { step }),
      ];
    }),
    ...arrow([mid - 22, 85], [mid + 22, 85], 2),
    words(280, 225, says, { step: 3, bold: true })
  );
};

/** Levels of enthalpy, higher is more, with arrows from one level to another. Heights run down the picture. */
const ladder = (levels: [name: string, y: number][], moves: [x: number, from: number, to: number, says: string][]) =>
  figure(
    `Enthalpy levels ${levels.map((l) => l[0]).join(", ")}. ${moves.map((m) => `${levels[m[1]][0]} to ${levels[m[2]][0]}: ${m[3]}`).join("; ")}.`,
    Math.max(...levels.map((l) => l[1])) + 30,
    ...levels.flatMap(([name, y]): Shape[] => [line([30, y], [530, y], { ink: 1 }), words(34, y - 18, name, { side: "start" })]),
    ...moves.flatMap(([x, from, to, says], i): Shape[] => {
      const [a, b] = [levels[from][1], levels[to][1]];
      // The label goes in the clear gap nearest the middle of its arrow, never on a level line.
      const [lo, hi, mid] = [Math.min(a, b), Math.max(a, b), (a + b) / 2];
      const cuts = [lo, ...levels.map((l) => l[1]).filter((y) => y > lo && y < hi).sort((m, n) => m - n), hi];
      const gaps = cuts.slice(1).map((y, j) => [cuts[j], y]).filter(([top, low]) => low - top >= 28);
      const centres = gaps.map(([top, low]) => (top + low) / 2).sort((m, n) => Math.abs(m - mid) - Math.abs(n - mid));
      return [...arrow([x, a], [x, b], i + 1), words(x + 12, centres[0] ?? mid, says, { side: "start", step: i + 1 })];
    })
  );

/** Which signs of ΔH and ΔS make a change spontaneous. */
const signGrid = () =>
  figure(
    "A table. ΔH negative with ΔS positive: every T. Both negative: low T. Both positive: high T. ΔH positive with ΔS negative: never.",
    200,
    words(230, 24, "ΔS +", { bold: true }),
    words(430, 24, "ΔS −", { bold: true }),
    words(70, 82, "ΔH −", { bold: true }),
    words(70, 152, "ΔH +", { bold: true }),
    ...(
      [
        [130, 50, "every T", 1, 0],
        [330, 50, "low T", 2, 1],
        [130, 120, "high T", 3, 1],
        [330, 120, "never", 4, 2],
      ] as const
    ).flatMap(([x, y, says, step, fill]): Shape[] => [box(x, y, 200, 66, { fill, step }), words(x + 100, y + 33, says, { step, bold: true })])
  );

/** A temperature line with the turning point, and the side where the change goes on its own. */
const tline = (turn: string, side: "below" | "above") =>
  figure(
    `A temperature line. The change is spontaneous ${side} ${turn}.`,
    170,
    box(side === "below" ? 40 : 280, 66, 240, 28, { fill: 0, step: 2 }),
    ...arrow([30, 80], [540, 80]),
    circle(280, 80, 9, { fill: 1, step: 1 }),
    words(280, 128, turn, { step: 1, bold: true }),
    words(160, 40, side === "below" ? "ΔG < 0" : "ΔG > 0", { step: 2 }),
    words(400, 40, side === "below" ? "ΔG > 0" : "ΔG < 0", { step: 2 }),
    words(520, 128, "T", { side: "end" })
  );

/** Solid, liquid and gas: the same nine particles, more and more spread. */
const phases = () => {
  const spots: Pt[][] = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i): Pt => [55 + (i % 3) * 26, 100 + Math.floor(i / 3) * 26]),
    [[22, 112], [50, 130], [80, 108], [110, 132], [34, 148], [66, 156], [98, 158], [128, 110], [130, 156]],
    [[18, 30], [72, 52], [126, 24], [40, 96], [104, 90], [16, 152], [70, 128], [132, 150], [96, 165]],
  ];
  return figure(
    "Solid, liquid and gas boxes with the same particles: ordered, jumbled, far apart.",
    230,
    ...["solid", "liquid", "gas"].flatMap((name, i): Shape[] => {
      const x = 30 + i * 175;
      return [
        box(x, 10, 150, 170, { step: i + 1 }),
        ...spots[i].map(([px, py]) => circle(x + px, py, 9, { fill: 0, step: i + 1 })),
        words(x + 75, 208, name, { step: i + 1, bold: true }),
      ];
    })
  );
};

/** One litre of hot water poured into two cups. */
const twoCups = () => {
  const cup = (x: number, water: number, says: string, step: number): Shape[] => [
    box(x, 150 - water, 90, water, { fill: 0, step }),
    { type: "line", at: [[x, 30], [x, 150], [x + 90, 150], [x + 90, 30]], step, ink: 0 },
    words(x + 45, 182, says, { step, bold: true }),
  ];
  return figure("One cup holds 1 L at 80 °C. Poured into two cups, each holds half a litre, still at 80 °C.", 210, ...cup(40, 100, "1 L, 80 °C", 1), ...arrow([170, 100], [240, 100], 2), ...cup(270, 50, "80 °C", 2), ...cup(420, 50, "80 °C", 2));
};

/** One gas, one starting state, four ways to change it. */
const fourPaths = () => {
  const at = (v: number, p: number): Pt => [110 + (v - 1) * 140, 230 - p * 180];
  const curve = (g: number): Pt[] => Array.from({ length: 21 }, (_, i) => at(1 + i / 10, Math.pow(1 + i / 10, -g)));
  return figure(
    "Four paths from one starting state on a p-V diagram: isobaric flat, isochoric straight down, isothermal falling, adiabatic falling faster.",
    290,
    ...arrow([70, 250], [70, 16]),
    ...arrow([70, 250], [540, 250]),
    words(48, 24, "p"),
    words(524, 274, "V"),
    circle(110, 50, 7, { fill: 1 }),
    line([110, 50], at(3, 1), { step: 1, ink: 0 }),
    words(402, 50, "isobaric", { side: "start", step: 1 }),
    line([110, 50], at(1, 0.15), { step: 2, ink: 1 }),
    words(122, 212, "isochoric", { side: "start", step: 2 }),
    { type: "line", at: curve(1), step: 3, ink: 0 },
    words(402, 170, "isothermal", { side: "start", step: 3 }),
    { type: "line", at: curve(1.67), step: 4, ink: 1 },
    words(402, 208, "adiabatic", { side: "start", step: 4 })
  );
};

/** A reversible expansion: the outside pressure is lowered in many small steps. */
const smallSteps = () => {
  const at = (v: number): Pt => [110 + (v - 1) * 130, 230 - 180 / v];
  const vs = Array.from({ length: 9 }, (_, i) => 1 + (i * 3) / 8);
  const stairs = vs.slice(1).flatMap((v, i): Pt[] => [[at(vs[i])[0], at(v)[1]], at(v)]);
  return figure(
    "The gas pressure falls along a curve as the volume grows; the outside pressure follows it down in many small steps.",
    290,
    ...arrow([70, 250], [70, 16]),
    ...arrow([70, 250], [540, 250]),
    words(48, 24, "p"),
    words(524, 274, "V"),
    { type: "line", at: Array.from({ length: 31 }, (_, i) => at(1 + i / 10)), step: 1, ink: 0 },
    words(180, 60, "gas pressure", { side: "start", step: 1 }),
    { type: "line", at: [at(1), ...stairs], step: 2, ink: 1 },
    words(300, 210, "outside, in steps", { step: 2 })
  );
};

/** Heat crossing between a system and its surroundings, with what it does to an entropy. */
const surr = (heat: string, out: boolean, inside: string, says: string) =>
  figure(
    `A system inside its surroundings. Heat ${out ? "goes out to" : "comes in from"} the surroundings: ${heat}. ${says}`,
    250,
    box(40, 20, 480, 170),
    words(130, 46, "surroundings", { bold: true }),
    box(150, 70, 160, 90, { fill: 0 }),
    words(230, 115, inside, { bold: true }),
    ...arrow(out ? [312, 115] : [480, 115], out ? [480, 115] : [312, 115], 1),
    words(415, 88, heat, { step: 1 }),
    words(280, 226, says, { step: 2, bold: true })
  );

/** ΔH and TΔS as two bars to one scale; what is left over is ΔG. */
const bars = (dh: number, tds: number, says: [dh: string, tds: string, dg: string]) => {
  const long = (v: number) => (v / Math.max(dh, tds)) * 260;
  return figure(
    `Two bars to one scale. ΔH ${says[0]}, TΔS ${says[1]}. ${says[2]}.`,
    200,
    words(60, 47, "ΔH", { bold: true }),
    box(110, 30, long(dh), 34, { fill: 0, step: 1 }),
    words(122 + long(dh), 47, says[0], { side: "start", step: 1 }),
    words(60, 111, "TΔS", { bold: true }),
    box(110, 94, long(tds), 34, { fill: 1, step: 2 }),
    words(122 + long(tds), 111, says[1], { side: "start", step: 2 }),
    words(280, 170, says[2], { step: 3, bold: true })
  );
};

/** A gas sticking to a solid surface: its particles lose their freedom. */
const adsorb = () => {
  const free: Pt[] = [[60, 40], [120, 70], [190, 35], [80, 100], [160, 110], [215, 80]];
  return figure(
    "Left, gas particles moving freely above a solid. Right, the same particles held in a row on its surface: less disorder.",
    220,
    box(30, 20, 220, 150, { step: 1 }),
    box(30, 140, 220, 30, { fill: 2, step: 1 }),
    ...free.map(([x, y]) => circle(x, y, 9, { fill: 0, step: 1 })),
    ...arrow([262, 100], [298, 100], 2),
    box(310, 20, 220, 150, { step: 2 }),
    box(310, 140, 220, 30, { fill: 2, step: 2 }),
    ...free.map((_, i) => circle(335 + i * 34, 131, 9, { fill: 0, step: 2 })),
    words(140, 196, "gas, free", { step: 1 }),
    words(420, 196, "held: ΔS < 0", { step: 2, bold: true })
  );
};

/** MHT-CET Chemistry, Chemical Thermodynamics and Energetics. From /notes and the past questions. */
export const CET_CHEMISTRY_CHEMICAL_THERMODYNAMICS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Chemical Thermodynamics and Energetics", slug: "cet-chemistry-chemical-thermodynamics" },
  [
    {
      title: "Systems and the first law",
      goal: "Name systems, properties and processes, and get the signs in ΔU = q + W right.",
      recall: [
        ask("Boiling water", "Water boils in an open pan. What leaves the pan?", "Heat, and water vapour. Both energy and matter."),
        ask("Two cups", "Split 1 L of water at 80 °C into two cups. What is halved: mass or temperature?", "Mass. The temperature stays 80 °C.", undefined, after(twoCups())),
      ],
      basic: [
        ask("Which system?", "Hot water in a sealed steel bottle. Does heat get out? Does water?", "Heat yes, water no. This is a closed system."),
        idea("Systems and properties", undefined, ["Open: matter and energy cross. Closed: energy only. Isolated: neither.", "Intensive: same for a part and the whole (T, p, density).", "Extensive: depends on the amount (mass, V, U, heat capacity).", "State function: depends only on the state. Heat and work depend on the path."], systems()),
        q("49482f3a-6357-4bad-b760-d1f9dbb9d783", { faster: "Ask: if I double the sample, does it double? Internal energy does." }),
        q("865f66ac-58c2-4dbf-8f01-73406a8d59a9", { trap: "Option (b) has the right pair in the wrong order. Read the word respectively." }),
        q("4a64d8fb-8efb-470a-8f01-0d0049fe2048", { faster: "Heat and work are the two path functions." }),
      ],
      build: [
        ask("Keep T fixed", "An ideal gas is kept at one temperature while it expands. Does its internal energy change?", "No. U of an ideal gas depends only on T.", undefined, after(pv([[1, 4, "A"], [4, null, "B"]], ["T"]))),
        idea("Four processes", undefined, ["Isothermal: T fixed, ΔU = 0 for an ideal gas, so q = −W.", "Adiabatic: q = 0, so ΔU = W.", "Isochoric: V fixed, W = 0, so ΔU = q.", "Isobaric: p fixed. The heat taken in is ΔH."], fourPaths()),
        q("2193c95e-38b4-4d78-a7cc-3b2bb7b8e91e", pv([[1, 4, "start"], [3, null, "end"]], ["T"]), { trap: "Constant temperature does not mean no heat. No heat is adiabatic." }),
        q("68dac6a0-9136-4e7e-8478-c3ebe62da90e", after(flow("q in", true, "W out", false, "ΔU = 0"))),
        q("39d6ef5c-ee4b-4212-accd-11688e71d566", after(pv([[2, 1, "start"], [2, 3, "end"]], ["V"])), { faster: "Constant volume: w = 0 at once. Only one option has w = 0 with q = ΔU = +500 J." }),
      ],
      exam: [
        idea("The sign rule", r`\Delta U = q + W`, ["Heat taken in: q positive. Heat given out: q negative.", "Work done ON the system: W positive.", "Work done BY the system: W negative."], flow("q > 0", true, "W > 0", true, "ΔU")),
        q("ba6eb15e-4ab0-473c-b123-526db1085b29", after(flow("q = −2 kJ", false, "W = −15 kJ", false, "ΔU = −17")), { trap: "Both leave the system, so both are minus. Do not subtract them from each other." }),
        q("2c9269ce-7314-4d1b-aab8-d2a5e7de79ba", after(flow("q = −8000 J", false, "W = −660 J", false, "ΔU = ?")), { trap: "(a) −7340 J comes from adding +660. Work on the surroundings leaves the system: −660 J." }),
        challenge("6b12e035-00ad-480e-a4d1-c1985c8a6220", after(flow("q = −Q", false, "W in", true, "ΔU")), { trap: "Here Q is the heat given out, so q = −Q in ΔU = q + W." }),
      ],
      close: [
        wrong("Sign of work", "The system does 20 J of work, so $W = +20$ J.", "Work done BY the system leaves it: $W = -20$ J.", flow("q", true, "W = −20 J", false, "ΔU")),
        recap("Open, closed, isolated: ask what crosses the wall.", "Extensive doubles with the amount. Intensive does not.", "Ideal gas isothermal: ΔU = 0. Adiabatic q = 0, isochoric W = 0.", "ΔU = q + W, with in positive and out negative."),
        ...homework("607bde1f-7155-421b-8e7d-c750209bff4e", "e3a68591-c383-4337-bba5-342dd19d02e7", "1b843dbe-294b-4eb3-a881-80c13458fe88", "28f04dd9-9d46-4114-b454-7296ae1cd83f", "5049f286-d15f-424b-af85-84a395b71daa", "089c45f2-b007-4a34-ad03-4c29191a35b3"),
      ],
    },
    {
      title: "Work at constant pressure",
      goal: "Find the work of expansion and compression with the right unit, and then ΔU.",
      recall: [
        ask("By or on?", "A gas pushes a piston out. Is the work done by the gas or on it?", "By the gas, so W is negative.", undefined, piston([[0.35, "before"], [0.75, "after"]])),
        ask("One unit", "How many joules is 1 bar × 1 dm³?", "$10^5$ Pa × $10^{-3}$ m³ = 100 J."),
      ],
      basic: [
        ask("Find the work", "A gas goes from 2 dm³ to 5 dm³ against 1 bar. What is W?", "−1 × 3 = −3 dm³ bar = −300 J.", undefined, after(pv([[2, 1, "2"], [5, 1, "5"]], ["P"], { under: "−300 J" }))),
        idea("Work at constant pressure", r`W = -P_{\text{ext}}\,(V_2 - V_1)`, ["Expansion: W negative. Compression: W positive.", "1 dm³ bar = 100 J. 1 L atm = 101.3 J.", "With N m⁻², change cm³ to m³: multiply by 10⁻⁶.", "Free expansion (P = 0): no work."], pv([[1, 2, "V₁"], [3, 2, "V₂"]], ["P"], { under: "W" })),
        q("50d55641-ce2f-4756-92d5-62bbd3b7f833", after(pv([[5, 1.5, "5"], [10, 1.5, "10"]], ["P"], { under: "1.5 × 5" })), { trap: "(a) has no minus sign. The gas expanded, so the work is negative." }),
        q("14f85e85-20ec-4b9e-8800-e23e601b5891", after(piston([[0.4, "V"], [0.7, "V + 1.5 L"]])), { faster: "1 L atm is about 100 J, so 3 L atm is about 300 J, and negative." }),
        q("c4e4c26c-574d-49ca-bf74-dca2380c8879", after(piston([[0.5, "5 dm³"], [0.7, "7 dm³"]])), { trap: "7 × 10⁻³ m³ is 7 dm³. Put both volumes in one unit first." }),
      ],
      build: [
        ask("Backwards", "A gas does 400 J of work as it grows by 2 dm³. What is the pressure?", "400 J = 4 dm³ bar, and 4 ÷ 2 = 2 bar.", undefined, after(pv([[1, 2, "V"], [3, 2, "V + 2"]], ["P"], { under: "400 J" }))),
        idea("Turn the formula round", r`P_{\text{ext}} = \dfrac{-W}{\Delta V},\qquad V_2 = V_1 + \Delta V`, ["First change joules to dm³ bar: divide by 100.", "Negative W: the volume grew. Positive W: it shrank."], piston([[0.75, "large V"], [0.4, "small V"]])),
        q("7b521d43-ee7c-4bc7-94ba-ebabdc1c98b9", after(pv([[15, 1.2, "15"], [20, 1.2, "20"]], ["P"], { under: "600 J" })), { faster: "600 J is 6 dm³ bar. Divide by the change, 5 dm³: 1.2 bar." }),
        q("be70e08e-befc-4454-b950-308cdae46fea", after(pv([[25, 4, "25"], [13, 4, "13"]], ["P"], { under: "+4800 J" }))),
      ],
      exam: [
        idea("Now add the heat", r`\Delta U = q - P_{\text{ext}}\,\Delta V`, ["Find W first, with its sign.", "Put q and W in the same unit, then add.", "Expansion takes energy out of q."], flow("q in", true, "W out", false, "ΔU = q + W")),
        q("d9104974-47d8-46a6-9622-33e271299840", after(flow("q = 1800 J", true, "W = −600 J", false, "ΔU = 1200 J")), { trap: "The gas expanded, so take the 600 J away. Adding it gives 2400 J, which is an option." }),
        q("1e72def6-4169-4bd4-a700-0b42330750ce", after(flow("q = 150 J", true, "W = −60 J", false, "ΔU = 90 J")), { faster: "2 × 10⁵ Pa × 300 cm³ is 2 × 300 ÷ 10 = 60 J out, so ΔU = 150 − 60 = 90 J." }),
        q("9d862f08-6191-41e1-bcba-9d18f2ed045e", after(flow("q = 10 kJ", true, "W = −600 J", false, "ΔU = ?"))),
        challenge("c2512a0c-f27b-4cb8-9b52-ca4ff7440697", after(flow("q = ?", false, "W in", true, "ΔU = 0")), { faster: "Isothermal ideal gas: ΔU = 0, so heat out = work done on it = 4 × 15 × 100 J = 6 kJ." }),
      ],
      close: [
        wrong("Wrong unit", r`$W = -2 \times (7 - 5) = -4$ J.`, "That number is in dm³ bar. In joules it is −400 J.", pv([[5, 2, "5"], [7, 2, "7"]], ["P"], { under: "4 dm³ bar" })),
        recap("W = −P ΔV, and expansion is negative.", "1 dm³ bar = 100 J. 1 L atm = 101.3 J.", "ΔU = q + W, both in one unit.", "Isothermal ideal gas: q = −W."),
        ...homework("efe8edfb-9de2-411c-9c1f-12e4fb2ed97b", "8b7408d7-349c-4091-82dc-f9845b429da5", "a786d1b7-0e5b-4e34-990e-2d104f9505b1", "240d1bf0-e4f7-4928-b22b-33dc30e87a8e", "6871cfcd-7227-4929-add3-f404c2d52587", "f592d9bb-9f89-4425-966b-fe3486fa960a"),
      ],
    },
    {
      title: "Reversible work and reaction work",
      goal: "Find work in a reversible isothermal change, and in a reaction that makes or uses gas.",
      recall: [
        ask("Two logs", r`What are $\log_{10} 10$ and $\log_{10} 2$?`, "1 and 0.3010."),
        ask("Same temperature", "An ideal gas expands at constant T. What is ΔU, and how are q and W related?", "ΔU = 0, so q = −W.", undefined, after(flow("q in", true, "W out", false, "ΔU = 0"))),
      ],
      basic: [
        ask("Many small steps", "In a reversible expansion a gas grows in very many tiny steps. Is the outside pressure one fixed number?", "No. It falls with the gas pressure, so we add up the steps.", undefined, smallSteps()),
        idea("Reversible isothermal work", r`W = -2.303\,nRT\log_{10}\dfrac{V_2}{V_1} = -2.303\,nRT\log_{10}\dfrac{P_1}{P_2}`, ["Volume: final over initial. Pressure: initial over final.", "R = 8.314 J K⁻¹ mol⁻¹ and T in kelvin.", "Expansion negative, compression positive."], pv([[1, 4, "1"], [4, null, "2"]], ["T"], { under: "W" })),
        q("e77560cc-91f3-4b33-b3bd-557ea5b796f8", after(pv([[10, 2, "10"], [20, null, "20"]], ["T"], { under: "−3458 J" })), { faster: "2.303 × 8.314 × 300 is 5744. Times 2 mol, times 0.301: about 3458." }),
        q("dc4b2743-f2dc-4b75-9c1d-1c130710eb24", after(pv([[1, 10, "10 bar"], [10, null, "1 bar"]], ["T"], { under: "−5.74 kJ" })), { faster: "1 mol, 300 K, tenfold change: 5.74 kJ. Learn this number." }),
        q("7420d485-5905-409f-900e-3f356a6aa55c", after(pv([[2, 1, "x"], [1, null, "2x"]], ["T"], { under: "+1729 J" })), { faster: "x cancels: only the ratio 2 matters. 5744 J × 0.301 = 1729 J." }),
      ],
      build: [
        ask("Double the moles", "1 mol at 300 K grows tenfold: W = −5.74 kJ. What is W for 2 mol?", "−11.49 kJ. Work grows with n.", undefined, after(pv([[1, 8, "V"], [10, null, "10V"]], ["T"], { under: "2 × 5.74" }))),
        q("7cd0c75f-3f0d-4100-a211-7ba4f0bb8234", after(pv([[1, 8, "1 dm³"], [8, null, "1 m³"]], ["T"], { under: "ratio 1000" })), { trap: "1 m³ is 1000 dm³, not 1. The log of 1000 is 3." }),
        q("a5f2fe4b-321f-4de1-aeb7-7c8ceb840874", after(pv([[2, 5, "2"], [20, null, "20"]], ["T"], { under: "−17.232 kJ" })), { faster: "Tenfold at 300 K gives 5.744 kJ a mole. 17.232 ÷ 5.744 = 3." }),
      ],
      exam: [
        ask("Count the gas", r`$\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$. What is $\Delta n_g$?`, "2 − 4 = −2.", undefined, after(moles([["N₂", 1, true], ["3H₂", 3, true]], [["2NH₃", 2, true]], "Δn = 2 − 4 = −2"))),
        idea("Work from a reaction", r`W = -\Delta n_g\,RT`, [r`$\Delta n_g$ = gas moles made minus gas moles used.`, "Solids and liquids count as zero.", "Given gas volumes: use W = −P ΔV."], moles([["solid", 1, false]], [["gas", 2, true]], "gas made: W < 0")),
        q("25b1df32-1d30-419a-a8ce-6eca3aca14f8", after(moles([["4SO₂", 4, true], ["2O₂", 2, true]], [["4SO₃", 4, true]], "Δn = 4 − 6 = −2")), { trap: "(b) 2494.2 J takes Δn = −1. Use the numbers as written: 4 − 6 = −2." }),
        q("43a650b8-c707-46c1-82a9-1fb553048e0f", after(moles([["solid", 1, false]], [["N₂O", 1, true], ["2H₂O", 2, true]], "Δn = 3")), { faster: "The solid counts zero. W = −3 × 2.494 kJ." }),
        q("b480ef6a-cb0f-43d8-90af-bec53449e1ec", after(piston([[0.75, "350 mL"], [0.45, "200 mL"]])), { faster: "150 mL of each reacts to give 150 mL. The loss is 150 mL: W = +15 J." }),
        challenge("fe4cd6ab-cbee-4f87-8184-d9fe1b190cba", after(pv([[10, 5, "10 L"], [50, null, "50 L"]], ["T"], { under: "−7.975 kJ" })), { trap: "One option says −7975 kJ. That is the number in joules with the wrong unit." }),
      ],
      close: [
        wrong("Liquid counted as gas", r`$\text{C}_2\text{H}_2 + \tfrac52\text{O}_2 \to 2\text{CO}_2 + \text{H}_2\text{O}(l)$: $\Delta n = 3 - 3.5$.`, r`Water is liquid: $\Delta n_g = 2 - 3.5 = -1.5$.`, moles([["C₂H₂", 1, true], ["2½O₂", 2.5, true]], [["2CO₂", 2, true], ["H₂O(l)", 1, false]], "Δn = −1.5")),
        recap("Reversible isothermal: −2.303 nRT log(V₂/V₁) or log(P₁/P₂).", "Change the units before taking the ratio.", "Reaction work: W = −Δn RT, gases only.", "Gas volumes given: W = −P ΔV."),
        ...homework("664250d7-cc0f-4e23-8b0e-b303c4ebddba", "f609bc00-dc23-43ff-9217-a8452ef81d58", "a8751b5d-6749-47a0-82b6-ab1586228419", "c81f9d70-49f9-4e12-aa0d-7e9bf9b4e4ff", "f561f4e8-8445-41cc-ad87-71598403f32f", "17d2ca81-689e-44a9-b7c5-556678a15fe0"),
      ],
    },
    {
      title: "Enthalpy and heat at constant pressure",
      goal: "Link ΔH with ΔU, and turn heat for a given mass into ΔH per mole.",
      recall: [
        ask("Constant volume", "At constant volume, the heat supplied equals which quantity?", "ΔU, because W = 0.", undefined, after(pv([[2, 1, "A"], [2, 3, "B"]], ["V"]))),
        ask("Moles", "How many moles are in 16 g of methane (M = 16)?", "1 mol."),
      ],
      basic: [
        ask("Heat at constant p", "A gas takes 100 J at constant pressure and does 40 J of work. What is ΔU?", "100 − 40 = 60 J. The 100 J, heat at constant p, is ΔH.", undefined, after(flow("q = 100 J", true, "W = −40 J", false, "ΔU = 60 J"))),
        idea("Enthalpy", r`H = U + PV,\qquad \Delta H = q_P = \Delta U + P\,\Delta V`, ["Heat taken in at constant p is ΔH.", "ΔH positive: endothermic (melting, vaporising).", "ΔH negative: exothermic (freezing, condensing).", "Per mole: divide the heat by the moles, not by the grams."], ladder([["higher H", 40], ["lower H", 150]], [[200, 1, 0, "takes heat: +"], [380, 0, 1, "gives heat: −"]])),
        q("e0e22d34-9381-453a-b5eb-1b71a3b49199", after(flow("q = 632 J", true, "W = −200 J", false, "ΔU = 432 J")), { trap: "(b) 232 J subtracts the work. The gas does the work, so add it: ΔH = ΔU + PΔV." }),
        q("078f6b8c-cc22-4ede-a194-07f46bfb196f", after(ladder([["Cl(g) + e⁻", 40], ["Cl⁻(g)", 150]], [[300, 0, 1, "energy out"]])), { trap: "Breaking a bond or removing an electron needs energy. Gaining an electron usually gives it out." }),
        q("392375a6-f0a3-49c5-a12c-07bb2c34a1f4", { faster: "13 g is one sixth of a mole of benzene (78). So multiply 5.1 by 6." }),
      ],
      build: [
        ask("Gas moles again", r`$\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$. How are $\Delta H$ and $\Delta U$ related?`, r`$\Delta n_g = 1 - 1 = 0$, so $\Delta H = \Delta U$.`, undefined, after(moles([["C(s)", 1, false], ["O₂", 1, true]], [["CO₂", 1, true]], "Δn = 0"))),
        idea("ΔH and ΔU", r`\Delta H = \Delta U + \Delta n_g\,RT`, ["Only gases count.", r`$\Delta n_g = 0$: $\Delta H = \Delta U$.`, "At 300 K, RT is about 2.49 kJ per mole."], moles([["gas", 2, true]], [["gas", 1, true]], "Δn < 0: ΔH < ΔU")),
        q("470f86f6-1371-4251-a7fa-b1f3269be364", after(moles([["C₃H₈", 1, true], ["5O₂", 5, true]], [["3CO₂", 3, true], ["4H₂O", 1, false]], "Δn = 3 − 6 = −3")), { trap: "The water is liquid. Counting it as gas gives +RT, which is an option." }),
        q("a035df1e-660d-4c6d-8feb-a817620ac8e7", after(moles([["CO", 1, true], ["½O₂", 0.5, true]], [["CO₂", 1, true]], "Δn = −½"))),
        q("55de7c8f-90cd-45f0-a168-e6ace71f38a6", after(moles([["C₂H₅OH", 1, false], ["3O₂", 3, true]], [["2CO₂", 2, true], ["3H₂O", 3, false]], "Δn = 2 − 3 = −1")), { trap: "ΔU = ΔH − ΔnRT with Δn = −1, so ΔU is 2.5 kJ less negative than ΔH." }),
      ],
      exam: [
        idea("Read the equation's ΔH", undefined, ["ΔH belongs to the moles written in the equation.", "Per mole of a product: divide by its number.", "For a mass: find the moles, then scale."], ladder([["N₂ + 3H₂", 40], ["2NH₃", 150]], [[300, 0, 1, "−92 kJ"]])),
        q("fde1bca0-ad55-49cc-aac5-7f66e5be5b7a", after(ladder([["½N₂ + 3/2 H₂", 40], ["NH₃", 150]], [[300, 0, 1, "−46 kJ"]])), { trap: "−92 kJ is for 2 mol of NH₃. Formation means 1 mol." }),
        q("d67b9b96-bfc4-4376-bdd5-30e006fcc5a6", after(ladder([["4CO + 2NO₂", 40], ["4CO₂ + 2N₂", 150]], [[300, 0, 1, "−1200 kJ"]])), { faster: "1 mol CO gives −300 kJ. 6 g is 6/28 mol: 300 × 6 ÷ 28 is about 64." }),
        challenge("d6408985-8d69-4c2d-bd7c-45c1f0ed4844", after(moles([["NH₂CN", 1, true], ["1½O₂", 1.5, true]], [["N₂", 1, true], ["CO₂", 1, true], ["H₂O(l)", 1, false]], "Δn = −½")), { faster: "Δn is only −½, so ΔH is about 1.2 kJ below ΔU. One option fits." }),
      ],
      close: [
        wrong("Dividing by grams", "5.1 kJ for 13 g, so $\\Delta H_{\\text{vap}} = 5.1 \\div 13$.", r`ΔH is per mole: $5.1 \div \tfrac{13}{78} = 30.6$ kJ mol⁻¹.`, ladder([["benzene vapour", 40], ["benzene liquid", 150]], [[320, 1, 0, "30.6 kJ/mol"]])),
        recap("ΔH = ΔU + PΔV, and ΔH = ΔU + Δn RT.", "Only gas moles count in Δn.", "ΔH positive takes heat in; negative gives it out.", "Per mole: divide by moles, not grams."),
        ...homework("12570346-fa47-418c-b71e-7fe801ca6943", "4102bfef-ded4-4b84-b80d-4b0960a02bdc", "36ab957c-300a-4b1a-954c-0a085c9686a8", "a71913c1-58e1-40c5-a8b3-2fdd3260c891", "cce730d5-66f4-497e-85a6-d21699aa3ef5", "88e762a5-0375-4141-b680-5a5062091ffd"),
      ],
    },
    {
      title: "Formation, Hess and bond energy",
      goal: "Get the enthalpy of a reaction from formation values, from other equations, and from bonds.",
      recall: [
        ask("An element", r`What is $\Delta_f H^\circ$ of $\text{O}_2(g)$?`, "Zero. It is an element in its standard state."),
        ask("Backwards", "A → B has ΔH = −50 kJ. What is ΔH for B → A?", "+50 kJ.", undefined, ladder([["A", 40], ["B", 140]], [[200, 0, 1, "−50 kJ"], [340, 1, 0, "+50 kJ"]])),
      ],
      basic: [
        ask("Two steps", "A → B has ΔH = 30 kJ. B → C has ΔH = −80 kJ. What is ΔH for A → C?", "30 − 80 = −50 kJ.", undefined, ladder([["B", 30], ["A", 80], ["C", 170]], [[200, 1, 0, "+30"], [310, 0, 2, "−80"]])),
        idea("From formation values", r`\Delta_r H^\circ = \sum \Delta_f H^\circ_{\text{products}} - \sum \Delta_f H^\circ_{\text{reactants}}`, ["Multiply each value by its number in the equation.", "An element in its standard state counts zero.", "Products minus reactants."], ladder([["elements", 40], ["reactants", 100], ["products", 170]], [[260, 0, 1, "ΔfH(R)"], [420, 0, 2, "ΔfH(P)"]])),
        q("3f4070a0-748d-42c8-bee2-595c6fe3d25a", after(ladder([["CH₄ + 2O₂", 40], ["CO₂ + 2H₂O", 150]], [[300, 0, 1, "−891 kJ"]])), { faster: "−394 − 572 + 75. The plus comes from taking away methane's −75." }),
        q("03a6d0f2-4859-4578-86b8-39b1b599c25c", after(ladder([["C₂H₄ + 3O₂", 30], ["2C + 2H₂ + 3O₂", 80], ["2CO₂ + 2H₂O", 200]], [[320, 0, 2, "−1411"], [450, 1, 2, "−1356"]])), { trap: "The unknown is a reactant, so it enters with a minus sign." }),
      ],
      build: [
        idea("Hess's law", r`\Delta H = \Delta H_1 + \Delta H_2 + \cdots`, ["Only the start and end matter, not the path.", "Reverse an equation: change the sign of ΔH.", "Multiply an equation: multiply its ΔH too.", "Salt in water: ΔsolH = ΔLH (lattice) + ΔhydH."], ladder([["start", 40], ["middle", 100], ["end", 170]], [[200, 0, 1, "ΔH₁"], [300, 1, 2, "ΔH₂"], [430, 0, 2, "ΔH"]])),
        q("1e51cb62-c7c4-48ba-ada0-856701b131f8", after(ladder([["S + 3/2 O₂", 30], ["SO₂ + ½O₂", 90], ["SO₃", 180]], [[320, 0, 2, "−5Y"], [230, 1, 2, "−3Y"]]))),
        q("ea251b38-08e7-4408-9408-dbd678de51c4", after(ladder([["C + 2H₂ + 2O₂", 30], ["CH₄ + 2O₂", 80], ["CO₂ + 2H₂O", 200]], [[240, 0, 2, "−960"], [390, 1, 2, "−890"]])), { faster: "Combustion data: reactants minus product. −390 − 570 + 890 = −70." }),
        q("61ed6e0d-bbda-48a0-9d91-1a8da36d1e04", after(ladder([["cyclohexene + H₂ + O₂", 30], ["cyclohexane + O₂", 80], ["CO₂ + H₂O", 200]], [[300, 0, 2, "−4041"], [430, 1, 2, "−3920"]])), { trap: "With combustion values use reactants minus product. The other order gives +121." }),
      ],
      exam: [
        ask("Break or make?", "Which takes energy in: breaking a bond or making one?", "Breaking. Making a bond gives energy out.", undefined, after(ladder([["atoms", 30], ["molecules", 150]], [[240, 1, 0, "break: +"], [390, 0, 1, "make: −"]]))),
        idea("Bond energy", r`\Delta_r H = \sum \text{bonds broken} - \sum \text{bonds formed}`, ["All species must be gases.", "Draw every bond before you count.", "For formation, write the equation for 1 mol of product."], ladder([["atoms", 30], ["reactants", 110], ["products", 180]], [[260, 1, 0, "broken"], [400, 0, 2, "formed"]])),
        q("cce8b1af-2f3f-4311-a5b6-8e3f6b7f3b25", after(ladder([["2CH₂ + 2H", 30], ["C₂H₄ + H₂", 110], ["C₂H₆", 180]], [[270, 1, 0, "+1050"], [450, 0, 2, "−1175"]])), { faster: "Four C−H are on both sides. Break C=C and H−H (1050), make C−C and two C−H (1175)." }),
        q("fee5b5c4-e3d6-42a5-b8c4-a48123f4c341", after(ladder([["N + 3H", 30], ["½N₂ + 3/2 H₂", 110], ["NH₃", 180]], [[270, 1, 0, "+1124.5"], [450, 0, 2, "−1167"]])), { trap: "Per mole of NH₃ take half an N₂. A whole N₂ gives the answer for 2 mol." }),
        q("25c088cb-68a7-40fe-8dd0-3c64d0e49a6f", after(ladder([["CH₃ + OH + H + Cl", 30], ["CH₃OH + HCl", 110], ["CH₃Cl + H₂O", 165]], [[300, 1, 0, "+766"], [450, 0, 2, "−789"]])), { faster: "Only C−O and H−Cl break; only C−Cl and O−H form: 766 − 789." }),
        challenge("9aba18e3-c918-461f-b654-0bca1b1fc753", after(ladder([["H₂ + ½O₂", 30], ["H₂O(g)", 120], ["H₂O(l)", 170]], [[200, 0, 1, "−57"], [330, 0, 2, "−68.3"]])), { trap: "11.3 kcal is for 18 g. Here there are 9 g, half a mole." }),
      ],
      close: [
        wrong("Formation for 2 mol", r`$\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$, $\Delta H = -92$ kJ, so $\Delta_f H = -92$.`, r`Formation is for 1 mol: $\Delta_f H = -46$ kJ mol⁻¹.`, ladder([["N₂ + 3H₂", 40], ["2NH₃", 150]], [[300, 0, 1, "2 × (−46)"]])),
        recap("Formation: products minus reactants, times the numbers.", "Hess: reverse changes the sign, multiply scales ΔH.", "Bonds: broken minus formed.", "Combustion values: reactants minus products."),
        ...homework("521d72c8-4bd3-4904-9fd3-5f4e82f8266f", "8cdaa7ee-5ae8-4811-8e15-3274850c8c1c", "f3b984db-e4c8-4826-8f0e-e73aa968caf0", "16b17a66-3da0-488a-8521-ebfd5ff5483f", "92485cb1-1814-4ed9-906b-a4d608f25a89", "417925d0-5293-4702-8de0-f9ebe58d6b3a"),
      ],
    },
    {
      title: "Entropy and Gibbs energy",
      goal: "Predict the sign of ΔS, and use ΔG to say when a change happens on its own.",
      recall: [
        ask("More disorder", "Which is more disordered: ice, water or steam?", "Steam.", undefined, phases()),
        ask("Heat out", "A reaction gives out heat. Do the surroundings become more or less disordered?", "More. Their particles gain energy."),
      ],
      basic: [
        ask("Guess the sign", r`$\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$. Is $\Delta S$ positive or negative?`, "Positive. A gas appears.", undefined, after(moles([["CaCO₃", 1, false]], [["CaO", 1, false], ["CO₂", 1, true]], "gas made: ΔS > 0"))),
        idea("Entropy", undefined, ["Entropy measures disorder: gas ≫ liquid > solid.", "More gas moles: ΔS positive. Fewer: negative.", "A solid dissolving: positive. A gas sticking to a surface: negative."], adsorb()),
        q("7b36deca-2170-4413-9487-07fd16b538d2", after(moles([["2H₂", 2, true], ["O₂", 1, true]], [["2H₂O", 1, false]], "3 gas moles to 0")), { faster: "Look for gas turning into liquid or solid." }),
      ],
      build: [
        idea("Surroundings and total", r`\Delta S_{\text{surr}} = -\dfrac{\Delta H}{T},\qquad \Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}}`, ["ΔH in joules, T in kelvin.", "ΔS total positive: the change is spontaneous."], surr("heat", true, "system", "ΔS surr = −ΔH/T")),
        q("28f67945-9c26-4dd5-be98-43ddbf5a11e9", after(surr("7 kJ", false, "ice", "ΔS surr = −23.3 J/K")), { trap: "Melting takes heat from the surroundings, so their entropy falls." }),
        q("4f3c7d3e-cfd0-46ef-9478-6f3ea77cc57d", after(surr("28.1 kJ", false, "ΔS +108.7", "total = 108.7 − 93.7 J/K")), { trap: "28.1 ÷ 300 is in kJ K⁻¹. Use 28100 J before subtracting from 108.7." }),
        q("783f104a-f83a-4cc1-af70-7c78d3d9da89", after(surr("726 kJ", true, "ΔS +42", "total = 42 + 2436 J/K")), { faster: "726000 ÷ 298 is about 2436. Add 42: about 2478 J, which is 2.478 kJ." }),
      ],
      exam: [
        ask("Two good signs", "ΔH is negative and ΔS is positive. Is there any T at which it will not happen?", "No. ΔG is negative at every T.", undefined, after(signGrid())),
        idea("Gibbs energy", r`\Delta G = \Delta H - T\Delta S,\qquad \Delta G^\circ = -2.303\,RT\log_{10}K`, ["ΔG negative: spontaneous. ΔG zero: equilibrium.", "Keep ΔH and TΔS both in kJ.", r`The turning temperature is $T = \Delta H \div \Delta S$.`], bars(20, 30, ["20 kJ", "30 kJ", "ΔG = 20 − 30 = −10 kJ"])),
        q("8cab6886-424d-41d2-b3ba-18c028d421b3", after(tline("ΔH/ΔS", "above")), { faster: "Only at high T: ΔS positive, so −TΔS can win, and ΔH positive, so low T fails." }),
        q("7fa5c576-b0d0-4646-bc06-d3d8a19cb828", after(bars(7, 7.44, ["7 kJ", "7.44 kJ", "ΔG = −0.44 kJ"])), { trap: "24.8 J K⁻¹ is 0.0248 kJ K⁻¹. Mixed units give a huge wrong number." }),
        q("0d62d344-c025-4f2f-9aa9-16cf96463411", after(bars(31400, 40736, ["31400 J", "40736 J", "ΔG = −9336 J"])), { trap: "Change the temperature to kelvin: 1000 °C is 1273 K." }),
        q("7a0dc3aa-1322-451b-8e2c-0dcb9d30b18c", after(tline("421 K", "below")), { faster: "Both negative, so it happens below T = ΔH ÷ ΔS = 84200 ÷ 200." }),
        challenge("ac766602-e5a6-420b-bfc1-b645ba39fb41", { faster: "log 100 = 2, and 2.303RT at 298 K is about 5.7 kJ. Product: 11.4." }),
      ],
      close: [
        wrong("Joules with kilojoules", "$\\Delta G = 7 - 300 \\times 24.8$.", r`$\Delta G = 7 - 300 \times 0.0248 = -0.44$ kJ.`, tline("282 K", "above")),
        recap("More gas, more disorder: ΔS positive.", "ΔS surroundings = −ΔH/T, in joules.", "ΔG = ΔH − TΔS, negative means spontaneous.", "ΔG° = −2.303 RT log K."),
        ...homework("2ec3c2d5-25a1-40d0-bac0-b1caaf910982", "a67a13b1-a5a5-46e8-816a-a8e86f9f2a3f", "e0c2c2f5-4988-4fc3-ae10-0aaa72b4ea8d", "c2de9581-e2b1-4d10-8206-e5c900ed050f", "58067281-96a5-4de9-a3f9-60dbb9b41539", "2b517403-d91e-4342-80d5-c09e82545e9a"),
      ],
    },
  ]
);
