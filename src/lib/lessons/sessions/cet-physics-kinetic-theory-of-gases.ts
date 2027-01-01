import { areas, columns, figure, line, circle, numberLine, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];

/** An arrow with a small head at `to`. */
function arrow(from: P, to: P, ink = 0, step?: number): Shape[] {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (d: number): P => [to[0] - 12 * Math.cos(a + d), to[1] - 12 * Math.sin(a + d)];
  return [line(from, to, { ink, step }), line(wing(0.45), to, { ink, step }), line(wing(-0.45), to, { ink, step })];
}
/** `n` molecules spread evenly inside a space, each moved a little so that they do not look drawn in rows. */
function gas(x: number, y: number, w: number, h: number, n: number, rad = 7, paint: "blue" | "orange" = "blue", step?: number): Shape[] {
  const across = Math.max(1, Math.ceil(Math.sqrt((n * w) / h)));
  const down = Math.ceil(n / across);
  return Array.from({ length: n }, (_, i) => {
    const dx = (((i * 7) % 5) - 2) * 2.5;
    const dy = (((i * 3) % 5) - 2) * 2.5;
    return circle(x + ((i % across) + 0.5) * (w / across) + dx, y + (Math.floor(i / across) + 0.5) * (h / down) + dy, rad, { fill: paint, step });
  });
}
type Jar = { w: number; h: number; n: number; says: string[]; found?: string; rad?: number };
/** Closed vessels side by side on one floor, their sizes true to each other, with what is known under each. */
function jars(alt: string, ...list: Jar[]) {
  const tall = Math.max(...list.map((j) => j.h));
  const lines = Math.max(...list.map((j) => j.says.length + (j.found ? 1 : 0)));
  const slot = 560 / list.length;
  const floor = tall + 14;
  return figure(
    alt,
    floor + lines * 30 + 12,
    ...list.map((j, i) => {
      const mid = slot * (i + 0.5);
      const left = mid - j.w / 2;
      return [
        poly([[left, floor - j.h], [left + j.w, floor - j.h], [left + j.w, floor], [left, floor]]),
        ...gas(left, floor - j.h, j.w, j.h, j.n, j.rad ?? 7),
        ...j.says.map((s, k) => words(mid, floor + 24 + k * 30, s, { side: "middle" })),
        ...(j.found ? [words(mid, floor + 24 + j.says.length * 30, j.found, { side: "middle", bold: true, step: 1 })] : []),
      ];
    })
  );
}
type Cyl = { h: number; n: number; says: string[]; found?: string; pinned?: boolean };
/** Cylinders with pistons. The height of the gas is to scale. A pinned piston cannot move. */
function cylinders(alt: string, ...list: Cyl[]) {
  const tall = Math.max(...list.map((c) => c.h));
  const lines = Math.max(...list.map((c) => c.says.length + (c.found ? 1 : 0)));
  const slot = 560 / list.length;
  const floor = tall + 60;
  return figure(
    alt,
    floor + lines * 30 + 12,
    ...list.map((c, i) => {
      const mid = slot * (i + 0.5);
      const top = floor - c.h;
      return [
        line([mid - 55, 10], [mid - 55, floor]),
        line([mid + 55, 10], [mid + 55, floor]),
        line([mid - 55, floor], [mid + 55, floor]),
        poly([[mid - 53, top - 16], [mid + 53, top - 16], [mid + 53, top], [mid - 53, top]], { fill: "orange" }),
        line([mid, top - 16], [mid, top - 44], { ink: 1 }),
        ...(c.pinned ? [line([mid - 70, top - 8], [mid - 55, top - 8], { ink: 1 }), line([mid + 55, top - 8], [mid + 70, top - 8], { ink: 1 })] : []),
        ...gas(mid - 53, top, 106, c.h, c.n, 6),
        ...c.says.map((s, k) => words(mid, floor + 24 + k * 30, s, { side: "middle" })),
        ...(c.found ? [words(mid, floor + 24 + c.says.length * 30, c.found, { side: "middle", bold: true, step: 1 })] : []),
      ];
    })
  );
}
/** One molecule meets a wall head on and goes back with the same speed. */
const bounce = figure(
  "a molecule hits a wall and comes back with the same speed",
  200,
  poly([[470, 20], [492, 20], [492, 180], [470, 180]], { fill: "orange" }),
  circle(250, 65, 16, { fill: "blue" }),
  arrow([275, 65], [455, 65]),
  words(250, 30, "mass m, speed u", { side: "middle" }),
  circle(450, 140, 16, { fill: "blue", step: 1 }),
  arrow([425, 140], [245, 140], 1, 1),
  words(320, 175, "speed u, back", { side: "middle", step: 1 })
);
/** Two equal molecules meet head on and exchange velocities. */
const collide = figure(
  "two equal molecules collide and exchange their velocities, so momentum and energy are kept",
  200,
  words(30, 55, "before", { side: "start" }),
  circle(180, 55, 18, { fill: "blue" }),
  arrow([205, 55], [270, 55]),
  circle(420, 55, 18, { fill: "orange" }),
  arrow([395, 55], [365, 55], 1),
  words(30, 145, "after", { side: "start", step: 1 }),
  circle(240, 145, 18, { fill: "blue", step: 1 }),
  arrow([215, 145], [185, 145], 0, 1),
  circle(360, 145, 18, { fill: "orange", step: 1 }),
  arrow([385, 145], [450, 145], 1, 1)
);
/** Molecules in a box, each with its velocity, and the walls they strike. */
const inBox = figure(
  "molecules moving in all directions in a closed box and striking the walls",
  250,
  poly([[120, 10], [440, 10], [440, 240], [120, 240]]),
  [
    [170, 60, 120, 40], [260, 80, 300, 10], [380, 60, 440, 90], [200, 160, 120, 190],
    [300, 150, 340, 200], [390, 180, 440, 160], [250, 210, 230, 240],
  ].flatMap(([x, y, a, b]) => [circle(x, y, 10, { fill: "blue" }), ...arrow([x, y], [a, b], 1, 1)])
);
/** One atom, a rigid pair, and a pair on a spring: where each can put energy. */
const shapesOfMolecules = figure(
  "a single atom, a rigid diatomic molecule and a vibrating diatomic molecule with their degrees of freedom",
  230,
  circle(90, 80, 26, { fill: "blue" }),
  words(90, 160, "one atom", { side: "middle" }),
  words(90, 195, "f = 3", { side: "middle", bold: true }),
  line([235, 80], [325, 80], { ink: 0, step: 1 }),
  circle(235, 80, 24, { fill: "blue", step: 1 }),
  circle(325, 80, 24, { fill: "blue", step: 1 }),
  words(280, 160, "rigid pair", { side: "middle", step: 1 }),
  words(280, 195, "f = 5", { side: "middle", bold: true, step: 1 }),
  [[420, 80], [432, 65], [444, 95], [456, 65], [468, 95], [480, 80]].slice(1).map((p, i, all) =>
    line(i ? (all[i - 1] as P) : [420, 80], p as P, { ink: 1, step: 2 })
  ),
  circle(410, 80, 24, { fill: "blue", step: 2 }),
  circle(496, 80, 24, { fill: "blue", step: 2 }),
  words(455, 160, "on a spring", { side: "middle", step: 2 }),
  words(455, 195, "f = 7", { side: "middle", bold: true, step: 2 })
);
/** The three directions one atom can move in. */
const threeWays = figure(
  "one atom can move along x, y and z",
  230,
  circle(270, 130, 22, { fill: "blue" }),
  arrow([295, 130], [420, 130], 0, 1),
  words(445, 130, "x", { bold: true, step: 1 }),
  arrow([270, 105], [270, 25], 0, 2),
  words(292, 30, "y", { bold: true, step: 2 }),
  arrow([252, 147], [170, 210], 0, 3),
  words(140, 212, "z", { bold: true, step: 3 })
);
/** A box of gas that moves, and then stops. */
const stopped = figure(
  "a container of gas moving at speed V is stopped suddenly and the gas molecules move faster",
  220,
  poly([[30, 40], [210, 40], [210, 160], [30, 160]]),
  gas(30, 40, 180, 120, 8),
  arrow([70, 190], [180, 190], 1),
  words(125, 20, "moving at V", { side: "middle" }),
  arrow([235, 100], [320, 100], 0, 1),
  poly([[345, 40], [525, 40], [525, 160], [345, 160]], { step: 1 }),
  gas(345, 40, 180, 120, 8, 7, "orange", 1),
  words(435, 20, "stopped", { side: "middle", step: 1 }),
  words(435, 190, "gas gets warmer", { side: "middle", step: 2 })
);
/** Temperature and volume at the two ends of an adiabatic change, to scale in width. */
const expand = (times: number, slower: number) =>
  figure(
    `a gas expands adiabatically to ${times} times its volume and the rms speed is divided by ${slower}`,
    200,
    poly([[20, 60], [20 + 480 / times, 60], [20 + 480 / times, 120], [20, 120]], { fill: "orange" }),
    words(20, 35, "V, speed v", { side: "start" }),
    poly([[20, 60], [500, 60], [500, 120], [20, 120]], { step: 1 }),
    words(500, 35, `${times} V`, { side: "end", bold: true, step: 1 }),
    words(260, 160, `speed v/${slower}, temperature T/${slower * slower}`, { side: "middle", step: 1 })
  );

/** MHT-CET Physics, Kinetic Theory of Gases. From /notes/mht-cet-physics/kinetic-theory-of-gases and the past questions. */
export const CET_PHYSICS_KINETIC_THEORY_OF_GASES = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Kinetic Theory of Gases", slug: "cet-physics-kinetic-theory-of-gases" },
  [
    {
      title: "Gas laws and counting molecules",
      goal: "Use the gas laws in ratios, and PV = nRT for moles, molecules, leaks and density.",
      recall: [
        ask("Kelvin first", "What is 27 °C in kelvin? And −3 °C?", "300 K and 270 K.", "T = t + 273.", after(numberLine(250, 320, [270, "270 K"], [300, "300 K"]))),
        ask("Moles", "How many moles are in 64 g of oxygen (M = 32 g/mol)?", "2 mol.", "$n = m/M = 64/32$."),
      ],
      basic: [
        ask("Push the piston", "A gas is pushed into half its volume, slowly, at the same temperature. What happens to P?", "P doubles.", "Same molecules, half the room, twice the hits on each wall.", after(cylinders("a gas at volume V and at half the volume", { h: 140, n: 12, says: ["V, P"] }, { h: 70, n: 12, says: ["V/2"], found: "2P" }))),
        idea("One law at a time", r`PV = \text{constant}\quad (T \text{ fixed})`, ["Boyle: P up, V down, in inverse ratio.", "Percent changes are not equal.", "Work with factors: 5% less means × 0.95."], graph("pressure against volume at one temperature: a falling curve", { from: 0, to: 2.4, low: 0, high: 1.8, across: [[2.3, "V"]], up: [[1.7, "P"]], curves: [{ f: (v) => 1 / v }], dots: [[1, 1, "V, P"], [2, 0.5, "2V, P/2"]] })),
        q("e5aa9ecd-5025-4239-bec9-2d378ac9af19", after(cylinders("the volume falls by 5 percent", { h: 160, n: 12, says: ["V, P"] }, { h: 152, n: 12, says: ["0.95 V"], found: "1.0526 P" })), { trap: "5% is the volume change. Pressure goes up by 1/0.95, which is more than 5%.", faster: "For a small fall in V, the rise in P is a little more than the same percent." }),
        q("eb728b4a-24f6-4f14-b7ff-bd105884be84", after(cylinders("the pressure falls to 0.8 of its value and the volume becomes 1.25 times", { h: 128, n: 12, says: ["P, V"] }, { h: 160, n: 12, says: ["0.8 P"], found: "1.25 V" })), { faster: "0.8 = 4/5, so V becomes 5/4: up 25%." }),
      ],
      build: [
        idea("Fix V, or change all", r`\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}`, ["T is always in kelvin.", "Closed vessel: V fixed, so P ∝ T.", "Open balloon: P, V and T may all change."], graph("pressure against kelvin temperature at fixed volume: a straight line through zero", { from: 0, to: 4, low: 0, high: 4.4, across: [[3.8, "T"]], up: [[4.1, "P"]], curves: [{ f: (t) => t }], dots: [[1, 1, "T, P"], [3, 3, "3T, 3P"]] })),
        q("a70968a8-5512-4116-8eb8-1414cec4bcd3", after(jars("a tyre at 27 degrees and at 37 degrees", { w: 150, h: 110, n: 10, says: ["300 K", "270 kPa"] }, { w: 150, h: 110, n: 10, says: ["310 K"], found: "279 kPa" })), { trap: "Do not use 37/27. In kelvin the rise is only 10 in 300." }),
        q("bebf2e49-e45d-4b7d-b210-2be8b04bdea9", after(columns(["T", [[160, "160 K"]]], ["T + 4", [[164, "164 K"]]])), { faster: "2.5% of T is 4 K, so T = 4 × 40 = 160 K." }),
        q("c202bbde-7f4c-47c2-a98e-1714c73ac1ce", figure("a balloon of 500 cubic metres and the same balloon when colder and at half the pressure", 260, circle(130, 110, 70, { fill: "blue" }), words(130, 210, "500 m³, 1 atm", { side: "middle" }), words(130, 240, "27 °C", { side: "middle" }), circle(390, 100, 85, { fill: "blue", step: 1 }), words(390, 210, "0.5 atm", { side: "middle", step: 1 }), words(390, 240, "−3 °C", { side: "middle", step: 1 })), { faster: "Pressure half: V × 2. Temperature 270/300: V × 0.9. So 500 × 1.8." }),
      ],
      exam: [
        idea("Count the molecules", r`PV = nRT = NkT,\qquad \rho = \frac{PM}{RT}`, [r`$n = m/M$, so the molecules are $N = PV/kT$.`, "Gas leaks: subtract the moles before and after.", r`Density: $\rho \propto P/T$, and $M \propto \rho/P$ at one T.`], jars("two jars of different size, each with molecules", { w: 160, h: 110, n: 16, says: ["same P, T", "more N"] }, { w: 100, h: 110, n: 10, says: ["same P, T", "fewer N"] })),
        q("a182cd55-3314-4ab0-9179-3b0eb5f9993c", after(jars("jar B holds twice as many molecules as jar A", { w: 160, h: 120, n: 8, says: ["P, V, T"], found: "N" }, { w: 80, h: 60, n: 16, rad: 4, says: ["2P, V/4, T/4"], found: "2N" })), { trap: "Leaving out T gives 2 : 1. Put T in too: jar B is colder, so it holds more." }),
        q("259d3071-11d3-4e65-bef9-49a1410812fc", after(jars("a vessel with 6 g of hydrogen loses 1 g", { w: 150, h: 110, n: 12, says: ["6 g, P", "500 K"] }, { w: 150, h: 110, n: 10, says: ["P/2", "300 K"], found: "5 g left" })), { trap: "Leaving out T gives 3 g (B). And 5 g is what stays, not what leaked." }),
        q("d079918e-5e60-4f3b-b14f-51198f1f0188", after(jars("half of the gas leaves a vessel and the temperature rises", { w: 150, h: 110, n: 16, says: ["20 atm", "300 K"] }, { w: 150, h: 110, n: 8, says: ["half gas", "350 K"], found: "about 12 atm" })), { faster: "Half the gas gives 10 atm. Then × 350/300, a little under 12." }),
        q("914f73d0-818e-4031-9460-eecec70ea4dd", jars("vessel A with twice the pressure of B and 1.5 times the density", { w: 150, h: 110, n: 16, says: ["A: 2P", "1.5 ρ"] }, { w: 150, h: 110, n: 8, says: ["B: P", "ρ"] }), { faster: r`$M \propto \rho/P$: $\frac{1.5}{2} = \frac34$.` }),
        challenge("b1f92461-29bf-4091-9316-ed04537239db", after(cylinders("two gases expand from V to 2V", { h: 70, n: 5, says: ["A at V"], found: "n" }, { h: 70, n: 15, says: ["B at V"], found: "3n" })), { faster: r`Volume doubles, so pressure halves: $\Delta p$ = half the first pressure, which is ∝ mass.` }),
      ],
      close: [
        wrong("Equal percentages", "Volume down 5%, so pressure up 5%.", r`PV is fixed: $P_2 = P_1/0.95$, a rise of 5.26%.`, areas([["before", 100, 100, "V", "P"], ["after", 95, 105.26, "0.95 V", "1.0526 P"]])),
        recap("Change °C to K first.", "Boyle: use factors, not percents.", "PV/T is fixed only if no gas leaves.", "Leak: work with moles."),
        ...homework("82276fc4-7c59-4530-960d-dc074d3c0132", "f91630c0-bba1-4376-b380-c25f37e730b5", "781b9d8e-42dd-4f63-9c43-2dc29f032ded", "e4a641de-6337-4f66-861a-1f3247e87903", "cc278901-6f4f-40cd-a334-4257906593bd", "957e515b-097c-499d-8369-721bd7366928"),
      ],
    },
    {
      title: "Pressure and rms speed",
      goal: "Link pressure to energy, and use the rms speed in ratios.",
      recall: [
        ask("Molar mass in SI", "Oxygen has M = 32 g/mol. What is M in kg/mol?", "0.032 kg/mol."),
        ask("Bounce back", "A molecule of mass m hits a wall head on with speed u and comes back with the same speed. Change in momentum?", "2mu in size.", "It goes from +mu to −mu.", bounce),
      ],
      basic: [
        ask("Who pushes the wall?", "A gas presses on the walls of its box. What is doing the pushing?", "Molecules hitting the walls, again and again.", undefined, after(inBox)),
        idea("The kinetic theory picture", undefined, ["All molecules of one gas are identical.", "Collisions are perfectly elastic: momentum and energy are kept.", "No forces between molecules except at a collision.", "Pressure comes from hits on the walls."], collide),
        q("5a65bac9-f293-47c3-b1b0-7932b9cac973", { trap: "One word decides: pressure is from hits on the walls, not between molecules." }),
        idea("Pressure from energy", r`P=\frac13\rho v_{rms}^2=\frac23\,\frac{E}{V}`, [r`E is the total translational kinetic energy.`, r`$E/V = \frac12\rho v^2$, so P is two thirds of it.`, r`So $E = \frac32 PV$.`], columns(["KE per volume", [[3, "3"]]], ["pressure", [[2, "2"]]])),
        q("c61cee18-562f-4c6c-b0f7-b05b57b5c5df", { faster: r`$\frac13\rho v^2$ over $\frac12\rho v^2$ is $\frac23$.` }),
        q("09442ffe-4f0d-4cd2-81ad-55d1befbcd2e", jars("one litre of gas holding 600 joules", { w: 140, h: 140, n: 14, says: ["1 litre = 10⁻³ m³", "E = 600 J"] }), { trap: "600 J per litre is 6 × 10⁵ J per m³. Change litres first, then take two thirds." }),
        q("f47707dc-ef93-4ba4-a7a4-a65efb4e863b", jars("500 cubic centimetres of gas at 2 times 10 to the 5", { w: 140, h: 140, n: 14, says: ["500 cc, 2 × 10⁵ Pa", "each: 6 × 10⁻²¹ J"] }), { faster: r`Total $E = \frac32 PV = 150$ J. Divide by the energy of one.` }),
      ],
      build: [
        idea("The rms speed", r`v_{rms}=\sqrt{\frac{3RT}{M}}=\sqrt{\frac{3kT}{m}}`, [r`$v \propto \sqrt{T}$, with T in kelvin.`, r`$v \propto 1/\sqrt{M}$.`, "Same T, same gas: pressure or volume changes do not matter."], graph("rms speed against kelvin temperature: a square root curve", { from: 0, to: 4.6, low: 0, high: 2.6, across: [[4.4, "T"]], up: [[2.45, "v"]], curves: [{ f: (t) => Math.sqrt(t) }], dots: [[1, 1, "T, v"], [4, 2, "4T, 2v"]] })),
        q("32e94c89-f548-479d-a4bc-c583e8b125f5", after(numberLine(0, 1000, [205, "205 K"], [820, "820 K"])), { trap: "Use kelvin: 205 K × 4 = 820 K = 547 °C. Forgetting to take away 273 gives 820 °C (D)." }),
        q("20271374-1499-4ee5-92cd-a6cd2c5d14fd", cylinders("a gas compressed at the same temperature", { h: 140, n: 12, says: ["same T"] }, { h: 80, n: 12, says: ["compressed"] }), { faster: "Isothermal means T fixed, so v is fixed." }),
        q("fe735ea1-39a2-4227-90f2-c4a5a1d8ae05", cylinders("a gas heated at constant pressure until its volume is three times", { h: 50, n: 8, says: ["S.T.P.", "speed u"] }, { h: 150, n: 8, says: ["volume × 3"] }), { faster: "At constant P, T ∝ V: 273 × 3 = 819 K, and speed × √3." }),
      ],
      exam: [
        idea("Two gases, one speed", r`\frac{T_1}{M_1}=\frac{T_2}{M_2}\quad(\text{equal } v_{rms})`, [r`In general $\left(\frac{v_1}{v_2}\right)^2=\frac{T_1}{M_1}\cdot\frac{M_2}{T_2}$.`, "Square the speed ratio before you use it.", "Sound is similar: $v=\\sqrt{\\gamma RT/M}$."], jars("a light gas and a heavy gas", { w: 140, h: 120, n: 10, rad: 5, says: ["light: fast"] }, { w: 140, h: 120, n: 10, rad: 11, says: ["heavy: slow"] })),
        q("904355a5-5987-4169-b1f2-b06f6a248de2", jars("helium at 57 degrees and oxygen at an unknown temperature", { w: 140, h: 110, n: 10, rad: 5, says: ["He, M = 4", "57 °C"] }, { w: 140, h: 110, n: 10, rad: 11, says: ["O₂, M = 32", "T = ?"] }), { faster: "M is 8 times, so T is 8 times: 330 × 8." }),
        challenge("030719ee-6c42-4e7a-93bf-d47374bacab5", figure("a box with N light molecules and 2N heavy molecules at the same temperature", 230, poly([[100, 10], [460, 10], [460, 170], [100, 170]]), gas(110, 20, 340, 140, 18, 12, "orange").map((s, i): Shape => (i % 3 ? s : circle(s.type === "circle" ? s.x : 0, s.type === "circle" ? s.y : 0, 7, { fill: "blue" }))), words(190, 200, "N of A, mass m", { side: "middle" }), words(390, 200, "2N of B, 2m", { side: "middle" })), { trap: r`x alone takes one third: $v_x^2 = kT/m$. Using $3kT/m$ for it gives 2 : 1 (D).` }),
      ],
      close: [
        wrong("Speed with T", "Temperature four times, so speed four times.", r`$v \propto \sqrt{T}$: speed only doubles.`, columns(["at T", [[1, "v"]]], ["at 4T", [[2, "2v"]]], ["wrong", [[4, "4v"]]])),
        recap("P = two thirds of energy per volume.", "v ∝ √(T/M), T in kelvin.", "Isothermal: speed does not change.", "Constant pressure: T ∝ V."),
        ...homework("d4e5fd1c-886f-46f8-b4f0-a3c305118e95", "572ff8a5-c8b3-425b-9262-2bccad43a313", "866557b7-a0a0-4ad3-b29b-7d6ed4323f79", "c5aee408-a5d9-4470-8353-70f40a876054", "ac2c953a-0c66-414f-8641-4c912a0bffd9", "9be4a123-c1cc-42bd-afbb-551b60f4af20", "5edd9c08-a4d7-4e31-b0fc-31f9898016d9", "8b38e140-6c30-4763-8413-64f28dcb303d"),
      ],
    },
    {
      title: "Kinetic energy and degrees of freedom",
      goal: "Use energy ∝ kelvin temperature, and count degrees of freedom to get Cv, Cp and γ.",
      recall: [
        ask("In kelvin", "What is 127 °C in kelvin?", "400 K.", undefined, after(numberLine(0, 500, [400, "400 K"]))),
        ask("Speed again", "What must T become for the rms speed to double?", "Four times.", r`$v \propto \sqrt{T}$.`),
      ],
      basic: [
        ask("Light or heavy?", "Helium and oxygen are at the same temperature. Whose molecules have more average kinetic energy of moving from place to place?", "Neither. They are equal.", "Light molecules move faster, so the energy comes out the same.", jars("helium and oxygen at one temperature", { w: 150, h: 110, n: 10, rad: 5, says: ["He, 300 K"] }, { w: 150, h: 110, n: 10, rad: 11, says: ["O₂, 300 K"] })),
        idea("Energy of motion of one molecule", r`\bar E = \tfrac32 kT`, ["This is the energy of moving from place to place. It depends only on T in kelvin.", "Mass and kind of gas do not matter.", "Ideal gas: internal energy is all kinetic."], graph("average kinetic energy against kelvin temperature: a straight line through zero", { from: 0, to: 4.4, low: 0, high: 4.4, across: [[4.2, "T"]], up: [[4.1, "E"]], curves: [{ f: (t) => t }], dots: [[1, 1, "T, E"], [2, 2, "2T, 2E"]] })),
        q("bc29de05-9286-4df2-a19f-bc08d4b37d9b", { trap: "Temperature measures average kinetic energy. Potential energy of an ideal gas is zero." }),
        q("b70c4772-f194-438e-8c50-ba7995f562e6", after(numberLine(0, 800, [336, "336 K = 63 °C"], [672, "672 K"])), { trap: "Half of 399 °C is not the answer. Halve 672 K, then go back to °C." }),
        q("f8530b1a-6a28-4498-a402-358e10f6a823", after(columns(["N₂ at T", [[42, "0.042 eV"]]], ["O₂ at 2T", [[84, "0.084 eV"]]])), { trap: "The molar masses 28 and 32 are only there to mislead." }),
        q("1fb887d1-cb12-4c66-98f4-1ab222492f0a", inBox, { faster: "Closed box: V fixed, so P ∝ T, and F = PA." }),
      ],
      build: [
        ask("Ways to move", "In how many independent directions can a single atom move in space?", "Three: x, y and z.", undefined, after(threeWays)),
        idea("Degrees of freedom", undefined, [r`Each degree of freedom holds $\tfrac12 kT$.`, "One atom: 3. Rigid diatomic: 3 + 2 turns = 5.", "One vibration adds 2: kinetic and potential.", "Polyatomic with vibrations: still more."], shapesOfMolecules),
        idea("From f to γ", r`C_v=\frac f2 R,\quad C_p=C_v+R,\quad \gamma=1+\frac2f`, [r`f = 3: $\gamma = 5/3$.`, r`f = 5: $\gamma = 7/5$.`, r`f = 7: $\gamma = 9/7$.`], columns(["f = 3", [[1.5, "1.5 R"]]], ["f = 5", [[2.5, "2.5 R"]]], ["f = 7", [[3.5, "3.5 R"]]])),
        q("52c534d0-bbca-43dd-8b48-a3d0e200a1f2", after(columns(["move", [[3, "3"]]], ["turn", [[2, "2"]]], ["vibrate", [[2, "2"]]])), { faster: "f = 7, and Cv = f/2 of R." }),
      ],
      exam: [
        idea("Read it backwards", r`\frac{R}{C_v}=\gamma-1=\frac2f`, [r`$R/C_v = 0.4$ gives f = 5.`, r`$C_p = \frac72 R$ gives $C_v = \frac52 R$.`, r`$f = \dfrac{2}{\gamma - 1}$.`], columns(["R/Cv mono", [[67, "0.67"]]], ["rigid", [[40, "0.4"]]], ["vibrating", [[29, "0.29"]]])),
        q("2a9903a9-00dc-4e8f-8c37-b99b8a4ffb9a", { faster: "R/Cv = 2/f = 0.4 gives f = 5." }),
        q("647cc366-59e4-4a9a-bac6-302757a5c925", after(columns(["γ mono", [[1.667, "5/3"]]], ["γ rigid", [[1.4, "7/5"]]])), { trap: "Check which ratio is asked: γ₁/γ₂ is mono over diatomic, so more than 1." }),
        challenge("3c8244cd-c339-4c32-b0cf-ddd4d52e2859", figure("a room 4 m by 4 m by 3 m filled with air", 240, poly([[160, 60], [347, 60], [347, 200], [160, 200]]), poly([[160, 60], [220, 20], [407, 20], [347, 60]]), poly([[347, 60], [407, 20], [407, 160], [347, 200]]), gas(160, 60, 187, 140, 12), words(253, 222, "4 m", { side: "middle" }), words(457, 100, "3 m"), words(160, 30, "4 m", { side: "middle" }), words(90, 130, "10⁵ Pa", { side: "middle" })), { faster: r`Diatomic: $U = \frac52 PV$ with $V = 48$ m³.` }),
      ],
      close: [
        wrong("Vibration counts once", "Vibrating diatomic: f = 5 + 1 = 6.", "A vibration holds kinetic and potential energy. f = 7.", columns(["wrong f", [[6, "6"]]], ["right f", [[7, "7"]]])),
        recap("Average KE depends only on T (kelvin).", "Closed box: wall force ∝ T.", "f = 3, 5 or 7.", "γ = 1 + 2/f."),
        ...homework("1b1a714c-9434-40c0-8f24-6d861bb06949", "2f720df9-3456-4ea8-84ce-f67277adf39a", "5419f557-064f-4228-b055-ede81464c210", "c3e92ff6-d1c3-48cf-8e84-53384ee75edf", "4183b575-1a44-4aa2-b21c-1c93ec118928", "08b3ad52-6ef7-4a60-a1b5-fd4b7c738afd", "94613f4c-9a1c-4af4-9983-1a5dbff3678c", "58b758ac-397f-4fc2-b294-16ec84a861f3"),
      ],
    },
    {
      title: "Specific heats at work",
      goal: "Find heat, temperature rise and expansion using Cv, Cp and γ.",
      recall: [
        ask("Rigid diatomic", "Give Cv and Cp in terms of R.", r`$C_v=\frac52R$, $C_p=\frac72R$.`, undefined, after(columns(["Cv", [[2.5, "2.5 R"]]], ["Cp", [[3.5, "3.5 R"]]]))),
        ask("Monoatomic", "What is γ for helium?", "5/3.", "f = 3, so γ = 1 + 2/3."),
      ],
      basic: [
        ask("Free or fixed?", "Give the same heat to two equal gases. One piston is free, one is fixed. Which gets hotter?", "The fixed one.", "The free one also does work while it expands.", cylinders("one cylinder with a free piston and one with a fixed piston", { h: 100, n: 10, says: ["A: free"] }, { h: 100, n: 10, says: ["B: fixed"], pinned: true })),
        idea("Where the heat goes", r`C_p - C_v = R,\qquad C_p = \frac{\gamma R}{\gamma-1}`, [r`At fixed volume: $Q = nC_v\Delta T$.`, r`At fixed pressure: $Q = nC_p\Delta T$.`, r`Also $C_v = \dfrac{R}{\gamma - 1}$.`], columns(["fixed V", [[5, "Cv"]]], ["fixed P", [[5, "Cv"], [2, "R"]]])),
        q("aac769e9-8ddb-4307-871f-48fe3e50ef09", { faster: r`Test γ = 7/5: $C_p$ must be $\frac72R$. Only $\frac{\gamma R}{\gamma-1}$ gives it.` }),
        q("cd4b3ce5-e24b-4d59-b519-45ab8f4fe141", after(columns(["at constant V", [[144, "144 J"]]], ["at constant P", [[310, "310 J"]]])), { faster: "Take away nRΔT = 2 × 8.3 × 10 = 166 J from 310 J." }),
        q("4f620775-d7be-4e95-a51d-1d763128f64b", cylinders("14 g of nitrogen heated at constant pressure", { h: 110, n: 10, says: ["14 g N₂"] }, { h: 128, n: 10, says: ["48 °C hotter"] }), { trap: "14 g of N₂ is half a mole, not one mole." }),
      ],
      build: [
        idea("The three shares", r`\Delta Q = \Delta U + \Delta W`, [r`$\Delta U = nC_v\Delta T$ and $\Delta W = nR\Delta T$.`, r`$\Delta Q = nC_p\Delta T$.`, r`Same heat, fixed and free piston: $\dfrac{\Delta T_{fixed}}{\Delta T_{free}} = \gamma$.`], columns(["work", [[2, "2"]]], ["ΔU (1 atom)", [[3, "3"]]], ["heat", [[5, "5"]]])),
        q("bc2a0e91-ae5c-4b35-90b4-260263075cff", { faster: r`W : U : Q = R : $C_v$ : $C_p$.` }),
        q("0d11f7d3-b772-4a0e-86c1-08dc5550798f", after(cylinders("the same heat raises B by 49 K and A by 35 K", { h: 110, n: 10, says: ["A: free"], found: "35 K" }, { h: 100, n: 10, says: ["B: fixed", "49 K"], pinned: true })), { trap: "The free gas warms less. Divide 49 by 1.4, do not multiply." }),
        idea("Stopped box", r`\tfrac12 (nm)V^2 = nC_v\,\Delta T`, ["The box stops, the ordered motion becomes random.", "All of it warms the gas: the box is insulated.", r`Here m is the molar mass: $\Delta T = \dfrac{mV^2}{2C_v}$.`], stopped),
        q("7a2564af-715f-47ca-ab9b-54b2e4541ca5", after(columns(["mono ΔT", [[5, "mV²/3R"]]], ["rigid ΔT", [[3, "mV²/5R"]]])), { faster: r`Monoatomic $2C_v = 3R$, rigid diatomic $5R$: $\Delta T = mV^2/3R$ or $/5R$.` }),
      ],
      exam: [
        idea("Adiabatic and speed", r`TV^{\gamma-1}=\text{constant}`, [r`Speed ÷ k means T ÷ $k^2$.`, r`So V × $k^{2/(\gamma-1)}$.`, r`γ = 1.5: V × $k^4$.`], graph("temperature falls as a gas with gamma 1.5 expands adiabatically", { from: 0, to: 18, low: 0, high: 1.3, across: [[17, "V"]], up: [[1.22, "T"]], curves: [{ f: (v) => (v < 1 ? NaN : 1 / Math.sqrt(v)) }], dots: [[1, 1, "V, T"], [9, 1 / 3, "9V, T/3"]] })),
        q("0f57b122-b885-4c3d-8151-8c6e01622b5c", after(expand(16, 2)), { trap: "Speed halves, but temperature becomes one fourth. Put 4 in the volume rule, not 2." }),
        q("fcb36902-fa63-440a-8912-4ca34694eb84", after(expand(81, 3)), { faster: "γ = 1.5: volume × 3⁴." }),
        challenge("0220e952-5c13-4a00-9e99-6332f077d22b", after(columns(["4 mol H₂", [[10, "10R"]]], ["2 mol He", [[3, "3R"]]], ["1 mol H₂O", [[3, "3R"]]])), { trap: "16R/7 (C) is only Cv of the mixture. Add R to get Cp." }),
      ],
      close: [
        wrong("Stopped box", r`$\tfrac12 mV^2 = \tfrac32 R\,\Delta T$ for every gas.`, r`Use $C_v$ of that gas: $\tfrac52R$ for rigid diatomic.`, columns(["mono 2Cv", [[3, "3R"]]], ["rigid 2Cv", [[5, "5R"]]])),
        recap("Cp − Cv = R.", "Fixed piston: Cv. Free piston: Cp.", "Stopped box: kinetic energy becomes Cv ΔT.", "Adiabatic: square the speed factor first."),
        ...homework("d0d4462d-b356-4c69-a8b4-59c2ac91032a", "cb2a1686-e0f2-4b26-935b-d1e7055ca9f8", "dd695a46-4cda-40bc-b56c-fcbf3f19d1ef", "048c1a38-d000-46ac-84e6-5f700c66e81e", "d20d4fc5-0869-4941-b207-79a4aa1ab9b4", "2902b8ef-fb1b-432a-b60f-84e37f86a9b3"),
      ],
    },
  ]
);
