import { circle, columns, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/** An arrow with a two-line head. */
const arrow = (from: Point, to: Point, step?: number, ink?: number): Shape[] => {
  const turn = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (a: number): Point => [to[0] - 13 * Math.cos(turn + a), to[1] - 13 * Math.sin(turn + a)];
  return [line(from, to, { step, ink }), line(wing(0.5), to, { step, ink }), line(wing(-0.5), to, { step, ink })];
};

/** A leg on a P-V plan: a straight line, or the curve P × V^g = constant from its first point. */
type Leg = { from: [v: number, p: number]; to: number | [v: number, p: number]; g?: number; step?: number; ink?: number; head?: boolean };
type Dot = [v: number, p: number, says: string, dx: number, dy: number, step?: number];
type Plan = { v: number; p: number; legs: Leg[]; dots?: Dot[]; area?: [v: number, p: number][]; areaStep?: number; side?: [string, number?][]; vt?: [number, string][]; pt?: [number, string][] };

/** Pressure up, volume across, to scale. */
function pv(alt: string, o: Plan) {
  const [left, foot, wide, tall] = [66, 196, 260, 172];
  const at = (v: number, p: number): Point => [left + (v / o.v) * wide, foot - (p / o.p) * tall];
  const shapes: Shape[] = [];
  if (o.area) shapes.push(poly(o.area.map(([v, p]) => at(v, p)), { fill: 0, step: o.areaStep }));
  shapes.push(line([left, foot], [left + wide + 14, foot]), line([left, foot], [left, 14]), words(left + wide + 28, foot, "V", { bold: true }), words(left - 16, 18, "P", { bold: true }));
  for (const [v, says] of o.vt ?? []) shapes.push(line(at(v, 0), [at(v, 0)[0], foot + 6]), words(at(v, 0)[0], foot + 22, says));
  for (const [p, says] of o.pt ?? []) shapes.push(line(at(0, p), [left - 6, at(0, p)[1]]), words(left - 10, at(0, p)[1], says, { side: "end" }));
  for (const leg of o.legs) {
    const [v1, p1] = leg.from;
    const points: Point[] = Array.isArray(leg.to)
      ? [at(v1, p1), at(...leg.to)]
      : Array.from({ length: 41 }, (_, i) => {
          const v = v1 + (((leg.to as number) - v1) * i) / 40;
          return at(v, p1 * (v1 / v) ** (leg.g ?? 1));
        });
    shapes.push({ type: "line", at: points, step: leg.step, ink: leg.ink ?? 0 });
    if (leg.head) {
      const m = Math.floor(points.length / 2);
      const [a, b]: Point[] = points.length === 2 ? [points[0], [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2]] : [points[m - 1], points[m]];
      shapes.push(...arrow(a, b, leg.step, leg.ink ?? 0));
    }
  }
  for (const [v, p, says, dx, dy, step] of o.dots ?? []) {
    const [x, y] = at(v, p);
    shapes.push(circle(x, y, 6, { fill: 1, step }), words(x + dx, y + dy, says, { bold: true, step }));
  }
  (o.side ?? []).forEach(([says, step], i) => shapes.push(words(366, 50 + i * 38, says, { side: "start", step })));
  return figure(alt, 230, shapes);
}

/** A gas under a piston, before and after: the column lengths to scale, the piston sliding to its new place. */
function pistons(alt: string, before: [length: number, says: string[]], after_: [length: number, says: string[]]) {
  const one = (x: number, [length, says]: [number, string[]], moved: number, step?: number): Shape[] => {
    const [top, foot, wide] = [20, 176, 110];
    const head = foot - length * 30;
    return [
      line([x, top], [x, foot]), line([x, foot], [x + wide, foot]), line([x + wide, foot], [x + wide, top]),
      poly([[x + 2, head], [x + wide - 2, head], [x + wide - 2, foot - 2], [x + 2, foot - 2]], { fill: 0, step }),
      { type: "poly", at: [[x + 2, head - 14], [x + wide - 2, head - 14], [x + wide - 2, head], [x + 2, head]], fill: "black", step, ...(moved && { away: [0, moved] as Point }) },
      ...says.map((s, i) => words(x + wide + 12, 110 + i * 32, s, { side: "start", step })),
    ];
  };
  return figure(alt, 190, one(30, before, 0), one(310, after_, (after_[0] - before[0]) * 30, 1), arrow([235, 60], [285, 60], 1));
}

/** Two heated cylinders: A's piston is free and rises, B's is pinned where it was. */
function twoCylinders(alt: string) {
  const one = (x: number, name: string, moved: number): Shape[] => [
    line([x, 20], [x, 160]), line([x, 160], [x + 110, 160]), line([x + 110, 160], [x + 110, 20]),
    poly([[x + 2, 100], [x + 108, 100], [x + 108, 158], [x + 2, 158]], { fill: 0 }),
    { type: "poly", at: [[x + 2, 86], [x + 108, 86], [x + 108, 100], [x + 2, 100]], fill: "black", ...(moved && { step: 1, away: [0, moved] as Point }) },
    words(x + 55, 182, name, { bold: true }),
  ];
  return figure(alt, 200, one(90, "A: free", -45), one(350, "B: fixed", 0), line([336, 86], [350, 86]), line([460, 86], [474, 86]));
}

/** Hot source, engine and cold sink, with what flows between them. A fridge runs the arrows the other way. */
function engine(alt: string, o: { hot: string; cold: string; in_: string; out: string; work: string; fridge?: boolean }) {
  const [cx, top, foot] = [190, 44, 190];
  const flow = (a: Point, b: Point, step: number) => (o.fridge ? arrow(b, a, step, 0) : arrow(a, b, step, 0));
  return figure(
    alt,
    236,
    poly([[90, 4], [290, 4], [290, top], [90, top]], { fill: 1 }),
    words(cx, 24, o.hot, { bold: true }),
    poly([[90, foot], [290, foot], [290, 230], [90, 230]], { fill: 0 }),
    words(cx, 210, o.cold, { bold: true }),
    circle(cx, 117, 36),
    words(cx, 117, o.fridge ? "F" : "E", { bold: true }),
    flow([cx, top], [cx, 81], 1),
    words(cx + 14, 62, o.in_, { side: "start", step: 1 }),
    flow([cx, 153], [cx, foot], 2),
    words(cx + 14, 172, o.out, { side: "start", step: 2 }),
    flow([226, 117], [330, 117], 3),
    words(340, 117, o.work, { side: "start", bold: true, step: 3 }),
  );
}

/** Heat in, and where it goes, as columns to one scale. */
const split = (q_: number, u: number, w: number, says: [string, string, string] = [`${q_}`, `${u}`, `${w}`]) =>
  columns(["heat Q", [[q_, says[0]]]], ["ΔU", [[u, says[1]]]], ["work W", [[w, says[2]]]]);

/** A Carnot pair of temperatures on a thermometer line, in kelvin. */
function temps(alt: string, marks: [at: number, says: string, step?: number][], from: number, to: number) {
  const x = (t: number) => 40 + ((t - from) / (to - from)) * 480;
  return figure(
    alt,
    110,
    line([20, 55], [540, 55]),
    marks.flatMap(([t, says, step], i) => [circle(x(t), 55, 8, { fill: i % 2, step }), words(x(t), i % 2 ? 90 : 22, says, { step, bold: true })]),
  );
}

/** MHT-CET Physics, Thermodynamics. From /notes/mht-cet-physics and the past papers. */
export const CET_PHYSICS_THERMODYNAMICS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Thermodynamics", slug: "cet-physics-thermodynamics" },
  [
    {
      title: "First law and heat at constant pressure",
      goal: "Keep the signs of Q, ΔU and W right, and split heat given at constant pressure.",
      recall: [
        ask("Who does work?", "A gas pushes a piston out. Is the work done BY the gas positive or negative?", "Positive. If the piston pushes in, it is negative.", undefined, after(pistons("A piston moving out as the gas expands.", [2, ["before"]], [4, ["pushed out"]]))),
        ask("Two heat capacities", r`For one mole of any ideal gas, what is $C_p - C_v$?`, r`$R$. At constant pressure the gas also does work.`),
      ],
      basic: [
        ask("Keep account", "A gas takes 100 J of heat and does 30 J of work. By how much does its internal energy rise?", "70 J.", r`$\Delta U = 100 - 30$.`, after(split(100, 70, 30, ["100 J", "70 J", "30 J"]))),
        idea("First law", r`Q = \Delta U + W`, [r`$Q$ is positive when heat goes in.`, r`$W$ is work done BY the gas. Pushed in: $W$ is negative.`, r`$\Delta U$ follows the temperature: $\Delta U = nC_v\Delta T$.`, r`At constant pressure: $W = P\Delta V$.`], split(5, 3, 2, ["Q", "stays", "leaves"])),
        q("f36cb18a-ccb5-4fad-a2e1-e3ebceb62bfa", after(pistons("The gas squeezed from 10 cubic metres to 4 at constant pressure.", [4, ["10 m³"]], [1.6, ["4 m³"]])), { trap: "“Decreased by 200 J” uses W = +300 J. In a compression W is negative." }),
        q("0d59c4c3-a6fa-4d73-9066-0dd6b192d4a4", { trap: "Heat goes in, but the temperature cannot rise: isothermal holds it fixed." }),
      ],
      build: [
        idea("Heat at constant pressure", r`\frac{\Delta U}{Q} = \frac{1}{\gamma}, \qquad \frac{W}{Q} = \frac{\gamma - 1}{\gamma}`, [r`$Q = nC_p\Delta T$ and $\Delta U = nC_v\Delta T$.`, r`Monoatomic $\gamma = \frac53$: $Q : \Delta U : W = 5 : 3 : 2$.`, r`Diatomic $\gamma = \frac75$: $Q : \Delta U : W = 7 : 5 : 2$.`], split(7, 5, 2)),
        q("73a6bfb8-9383-4310-9501-061c3f3c926e", after(split(5, 3, 2)), { trap: "60% is the part that stays as internal energy, not the work.", faster: "Monoatomic: Q : ΔU : W = 5 : 3 : 2. Work is 2 parts of 5." }),
        q("07158fc0-36d0-4f7b-bb7b-75a3a60d0f9c", after(split(7, 5, 2, ["Q", "5/7 of Q", "2/7"])), { trap: "3/5 is the monoatomic share. A diatomic gas has γ = 7/5, so 1/γ = 5/7." }),
        q("bf8031ca-0fda-45ed-9a7d-001eef16b825", after(split(7, 5, 2, ["7 J", "5 J", "2 J"])), { faster: "ΔU + W must equal Q. 5 + 2 = 7. The set 5 : 3 : 2 is monoatomic." }),
        q("11096de5-96bf-4449-b44f-4b7b940bfbef", { faster: "Take γ = 5/3: Q : ΔU : W = 5 : 3 : 2. So Q/ΔU = 5/3 and Q/W = 5/2." }),
      ],
      exam: [
        idea("Internal energy at constant pressure", r`\Delta U = \frac{P\,\Delta V}{\gamma - 1}`, [r`Work is $W = P\Delta V$.`, r`$C_v = \frac{R}{\gamma - 1}$, so $\Delta U = \frac{nR\Delta T}{\gamma - 1}$.`, r`And $nR\Delta T = P\Delta V$ at constant pressure.`], pv("Constant pressure P from V to 3V, the area under it shaded.", { v: 3.4, p: 1.5, area: [[1, 0], [1, 1], [3, 1], [3, 0]], areaStep: 2, legs: [{ from: [1, 1], to: [3, 1], step: 1, head: true }], vt: [[1, "V"], [3, "3V"]], pt: [[1, "P"]], side: [["area = work", 2], ["W = P × 2V", 2]] })),
        q("ea33c650-bb55-4231-aa9f-804239d80f5b", { faster: "Only PV/(γ − 1) and PV/(γ + 1) have the unit of energy. The minus goes with γ − 1." }),
        q("99d0ddb8-a7af-4bd4-9f77-f6438a469723", after(pv("Constant pressure of 100000 pascal, volume from 1 litre to 2 litres.", { v: 2.4, p: 1.5, area: [[1, 0], [1, 1], [2, 1], [2, 0]], areaStep: 1, legs: [{ from: [1, 1], to: [2, 1], head: true }], vt: [[1, "1 L"], [2, "2 L"]], pt: [[1, "10⁵"]], side: [["W = 100 J", 1], ["ΔU = 250 J", 2]] })), { trap: "250 J is only ΔU. The heat also pays for 100 J of work." }),
        q("7c4af9db-0093-435e-9f35-249d39072bc4", twoCylinders("Cylinder A has a piston that moves up when heated; cylinder B has a fixed piston."), { trap: r`$dT_A/\gamma$ turns it round. All of B's heat warms the gas, so B gets hotter.` }),
        challenge("e7f118d9-eefc-4133-ad45-0996e935e498", after(split(4, 3, 1, ["Q", "3Q/4", "Q/4"]))),
      ],
      close: [
        wrong("Losing the sign of work", "A gas is compressed, so put W = +300 J.", r`Work BY the gas is $-300$ J, so $\Delta U = Q + 300$.`, pistons("A piston pushed in: the work done by the gas is negative.", [4, ["before"]], [2, ["pushed in"]])),
        recap(r`$Q = \Delta U + W$, with signs.`, r`Isothermal: $\Delta U = 0$.`, r`Constant pressure: $\Delta U : Q = 1 : \gamma$.`, "Fixed piston: all the heat warms the gas."),
        ...homework("d2d0a137-42d0-448f-8601-266b5ef80009", "bbfa19fa-4c2a-4544-9d30-2cf2dd3b6f91", "4eca483b-4c26-4ecb-bedb-7d25d2c7456f", "f402378a-ad0d-4365-845d-68d534f7d454", "9905cce7-3525-4325-8a69-91430819f6ca", "82ddce30-0bcb-4fcc-9531-107e17cc64f7"),
      ],
    },
    {
      title: "The four processes and cycles",
      goal: "Name each process on a P-V graph, and find the work in a cycle.",
      recall: [
        ask("Which law?", r`A gas at constant temperature goes from $V$ to $2V$. What happens to $P$?`, r`It halves, as $PV$ stays fixed.`, undefined, after(pv("A curve of constant PV from V to 2V, pressure halving.", { v: 2.6, p: 2.6, legs: [{ from: [0.8, 2.5], to: 2.4 }], dots: [[1, 2, "P, V", 44, -6], [2, 1, "P/2, 2V", 20, -26]] }))),
        ask("Held fixed", "The volume of a gas is held fixed while it is heated. How much work does it do?", r`None. So $Q = \Delta U$.`),
      ],
      basic: [
        ask("Four names", "Which word fits: temperature fixed, no heat, pressure fixed, volume fixed?", "Isothermal, adiabatic, isobaric, isochoric.", undefined, after(pv("Four processes leaving one point: flat, upright, and two falling curves.", { v: 3.2, p: 2.4, legs: [{ from: [1, 2], to: [2.6, 2], step: 1, ink: 1 }, { from: [1, 2], to: [1, 0.6], step: 2, ink: 1 }, { from: [1, 2], to: 2.8, step: 3 }, { from: [1, 2], to: 2.4, g: 1.67, step: 4 }], dots: [[2.6, 2, "isobaric", 64, 0, 1], [1, 0.6, "isochoric", 0, 20, 2], [2.8, 0.714, "isothermal", 74, -10, 3], [2.4, 0.464, "adiabatic", 12, 18, 4]] }))),
        idea("Read the P-V graph", undefined, [r`Isochoric: $V$ fixed, an upright line, $W = 0$.`, r`Isobaric: $P$ fixed, a flat line, $W = P\Delta V$.`, r`Isothermal: $T$ fixed, a curve, $\Delta U = 0$.`, r`Adiabatic: no heat, a steeper curve, $Q = 0$.`], pv("A flat line with the area under it shaded, and an upright line with no area.", { v: 3.2, p: 3, area: [[1, 0], [1, 2], [2.6, 2], [2.6, 0]], areaStep: 2, legs: [{ from: [1, 2], to: [2.6, 2], head: true, step: 1 }, { from: [1, 2], to: [1, 0.5], ink: 1, step: 1 }], side: [["flat: W = area", 2], ["upright: W = 0", 2]] })),
        q("1b358858-9c78-4d01-8177-e9dfabc48af5", { faster: "Isochoric means V stays put: look for the line parallel to the P axis." }),
        q("0c36cf08-125d-4c6f-b458-c4b48b1cb321", { trap: "Isochoric fixes the volume, not the pressure. Fixed pressure is isobaric." }),
        q("57db2c13-d7b9-4be8-badd-6911a5787583", after(pistons("An insulated gas pushes the piston out and cools.", [2, ["insulated"]], [4, ["cooler"]])), { faster: "Adiabatic: Q = 0, so 0 = ΔU + W at once." }),
      ],
      build: [
        idea("Where the heat goes", undefined, [r`Isothermal: $Q = W$. All the heat leaves as work.`, r`Isochoric: $Q = \Delta U$. All the heat warms the gas.`, r`Adiabatic: $\Delta U = -W$. Squeeze and it warms.`], columns(["isothermal", [[3, "all W"]]], ["isochoric", [[3, "all ΔU"]]])),
        q("91b0fa27-e473-4035-a235-0985deefbad3", after(pv("An upright line on a P-V graph, going down: fixed volume, falling pressure.", { v: 2.4, p: 3, legs: [{ from: [1.2, 2.4], to: [1.2, 0.8], head: true }], side: [["dW = 0"], ["dQ < 0"]] })), { trap: "V is fixed and T falls, so P must fall too. It cannot go up." }),
        idea("Free expansion", undefined, ["Gas rushes into an empty space: no piston to push.", r`$W = 0$, $Q = 0$, so $\Delta U = 0$.`, "It is sudden and not in balance, so it cannot be drawn on a P-V graph."], figure("A box split by a wall: gas on the left, empty on the right. The wall goes and the gas fills both halves.", 190, poly([[30, 30], [230, 30], [230, 160], [30, 160]], {}), poly([[32, 32], [130, 32], [130, 158], [32, 158]], { fill: 0 }), line([130, 30], [130, 160]), words(80, 176, "gas"), words(180, 95, "empty"), arrow([250, 95], [300, 95], 1), poly([[320, 30], [520, 30], [520, 160], [320, 160]], {}), poly([[322, 32], [518, 32], [518, 158], [322, 158]], { fill: 0, step: 1 }), words(420, 176, "wall gone", { step: 1 }))),
        q("33a13a51-977b-4d4c-9396-db033b0fac38", { faster: "An expansion with no path on the P-V graph: pick free expansion at once." }),
      ],
      exam: [
        idea("A cycle", r`\Delta U = 0, \qquad Q_{net} = W_{net}`, ["Work is the area inside the loop.", "Clockwise: work done by the gas is positive.", "Anticlockwise: it is negative."], pv("A rectangular cycle run clockwise on a P-V graph, its area shaded.", { v: 4, p: 4, area: [[1, 1], [1, 3], [3, 3], [3, 1]], areaStep: 2, legs: [{ from: [1, 1], to: [1, 3], head: true, step: 1 }, { from: [1, 3], to: [3, 3], head: true, step: 1 }, { from: [3, 3], to: [3, 1], head: true, step: 1 }, { from: [3, 1], to: [1, 1], head: true, step: 1 }], side: [["clockwise", 1], ["W = + area", 2]] })),
        q("98a729b6-36cf-4fde-a27a-f2aad2396f9a", after(pv("A rectangle loop 2V0 wide and 2P0 high.", { v: 6, p: 5, area: [[3, 2], [3, 4], [5, 4], [5, 2]], legs: [{ from: [3, 2], to: [3, 4] }, { from: [3, 4], to: [5, 4] }, { from: [5, 4], to: [5, 2] }, { from: [5, 2], to: [3, 2] }], vt: [[3, "3V₀"], [5, "5V₀"]], pt: [[2, "2P₀"], [4, "4P₀"]], side: [["area = 4P₀V₀"]] })), { faster: "Magnitude only: count the area of the loop, side times side." }),
        q("5cb19d6d-8ab2-4d24-9a68-406362a6eab0", { trap: "2P₀V₀ is the area. The loop runs anticlockwise, so the work is negative." }),
        challenge("e026e939-f025-45cd-a798-3c018cf7f74c", { trap: "Round the whole cycle ΔU is 0, whatever the path.", faster: "ΔU needs only end temperatures: (5/2)R(600 − 800) for BC." }),
      ],
      close: [
        wrong("Adiabatic means fixed temperature", "No heat goes in, so the temperature stays the same.", r`No heat, but work changes $U$: $\Delta U = -W$.`, pv("The adiabatic curve falls faster than the isothermal from the same point.", { v: 3.2, p: 3, legs: [{ from: [1, 2.4], to: 3, ink: 0 }, { from: [1, 2.4], to: 3, g: 1.67, ink: 1 }], dots: [[3, 0.8, "same T", 50, -24], [3, 0.384, "cooler", 50, -14]] })),
        recap("Upright: isochoric. Flat: isobaric.", "Adiabatic is steeper than isothermal.", "Free expansion: Q, W and ΔU are all zero.", "Cycle: work is the area, clockwise positive."),
        ...homework("a29d0bbb-2fc9-4774-ab36-a5e4f0615ec4", "3bccd83a-e2e8-4872-8d4c-9d5e3aa3007b", "db3d0be3-d3ad-4b05-90af-1b29919a1758", "9b94f851-e9a1-463d-adfc-ca55e66a4d51", "7aa9a0ed-eeb7-4eaf-8152-33a7275c82b6", "8c41d219-0bf5-461b-89b9-f49b73d7966c"),
      ],
    },
    {
      title: "Adiabatic change: P, V and T",
      goal: "Find the new pressure or temperature after a sudden change, and the powers that link them.",
      recall: [
        ask("Powers of 8", r`What are $8^{5/3}$ and $4^{3/2}$?`, "32 and 8.", r`$8 = 2^3$, so $8^{5/3} = 2^5$. $4 = 2^2$, so $4^{3/2} = 2^3$.`),
        ask("Sudden", "A gas is squeezed very suddenly. Does heat have time to leave?", "No. So the change is adiabatic."),
      ],
      basic: [
        ask("Hotter or colder?", "A bicycle pump is pushed hard and fast. What happens to the air inside?", "It gets hotter: the work done on it stays in.", undefined, after(pistons("A gas squeezed to a quarter of its length, getting hot.", [4, ["cool"]], [1, ["hot"]]))),
        idea("Adiabatic rules", r`PV^{\gamma} = \text{const}, \qquad TV^{\gamma - 1} = \text{const}`, [r`Squeezed to $\frac1k$ of the volume: $P$ becomes $k^{\gamma}$ times.`, r`$T$ becomes $k^{\gamma - 1}$ times.`, r`Monoatomic $\gamma = \frac53$, diatomic $\frac75$, polyatomic $\frac43$.`], pv("An adiabatic curve rising steeply as the volume shrinks to a ninth.", { v: 10, p: 30, legs: [{ from: [9, 1], to: 1, g: 1.5 }], dots: [[9, 1, "P, V", 10, -28], [1, 27, "27P, V/9", 74, 0, 1]], vt: [[1, "V/9"], [9, "V"]] })),
        q("bb912ce1-1a28-466b-a73c-0f6df0e2225d", after(pv("Pressure against volume: squeezed to a quarter, the adiabatic climbs to 8 times, the isothermal only to 4.", { v: 4.4, p: 9, legs: [{ from: [4, 1], to: 1, g: 1.5, ink: 0 }, { from: [4, 1], to: 1, ink: 1, step: 1 }], dots: [[1, 8, "8P", 36, 0], [1, 4, "4P", -30, 0, 1]], vt: [[1, "V/4"], [4, "V"]] })), { trap: "4 times is Boyle's law, for a slow squeeze. Sudden means adiabatic." }),
        q("711f6ce4-973c-4cc3-9d29-aa1e26d432a6", { faster: r`$8 = 2^3$, so $8^{5/3} = 2^5 = 32$.` }),
        q("de9ecafb-2026-4c9b-9039-24f8d30ba02e", { trap: r`$8P_0$ is what a slow, isothermal squeeze gives.` }),
      ],
      build: [
        idea("Temperature form", r`\frac{T_2}{T_1} = \left(\frac{V_1}{V_2}\right)^{\gamma - 1}`, ["Always use kelvin: add 273 to °C.", r`For temperature the power is $\gamma - 1$, not $\gamma$.`, r`Read what is asked: final $T$, or the rise.`], columns(["before", [[300, "300 K"]]], ["after", [[600, "600 K"]]])),
        q("5716d1c1-dba7-4e26-857d-dcdf31e6989b", after(pistons("A monoatomic gas squeezed to an eighth of its volume.", [4, ["300 K"]], [0.5, ["1200 K"]])), { faster: r`$8^{2/3} = 4$, so $4 \times 300$ K.` }),
        q("f8533690-fc34-4549-b625-aff301562976", { trap: "675 K is the final temperature. The rise is 675 − 300." }),
        q("d75917b7-e51f-42f6-8dbb-c7862a1bc27e", pistons("A column of gas getting longer from L1 to L2 when the piston is released.", [2, ["L₁", "T₁"]], [4, ["L₂", "T₂"]]), { trap: "Temperature takes the power γ − 1 = 2/3, not γ." }),
      ],
      exam: [
        idea("Pressure and temperature", r`P \propto T^{\frac{\gamma}{\gamma - 1}}`, [r`Also: $P^{1-\gamma}T^{\gamma}$ is constant.`, r`Monoatomic: $P \propto T^{5/2}$. Diatomic: $P \propto T^{7/2}$.`, r`Density: $P \propto \rho^{\gamma}$, as $\rho$ goes as $\frac1V$.`], columns(["monoatomic", [[2.5, "2.5"]]], ["diatomic", [[3.5, "3.5"]]])),
        q("beb7f861-4545-417f-803d-00e7789b803a", { faster: "Power x = γ/(γ − 1): monoatomic 2.5, diatomic 3.5." }),
        q("48815782-b08a-4de7-9ec3-1c7d6566d577", { trap: "3 is the power of T, not γ. Solve γ/(γ − 1) = 3." }),
        q("c4c43ec0-9d80-450a-8994-d5e111040f9f", after(pv("A curve with PV squared constant: half the volume gives four times the pressure.", { v: 2.4, p: 4.6, legs: [{ from: [2, 1], to: 0.95, g: 2 }], dots: [[2, 1, "V, T", 10, -28], [1, 4, "V/2, 2T", 66, 0, 1]] })), { trap: r`2 comes from T: $2^{\gamma - 1} = 2$ gives $\gamma = 2$, so $PV^2$, not $PV$.` }),
        challenge("fab5064b-d323-4507-aed7-dd6b6a55fba9", { trap: "Density up means volume down, so P goes up as ρ^γ. 1/128 has it upside down." }),
      ],
      close: [
        wrong("Using γ for temperature", r`Volume to $\frac18$, $\gamma = \frac53$: $T$ becomes $32$ times.`, r`$T$ takes $\gamma - 1$: $8^{2/3} = 4$ times.`, columns(["P", [[32, "32 ×"]]], ["T", [[4, "4 ×"]]])),
        recap(r`Sudden or insulated: adiabatic.`, r`$P$ takes $\gamma$, $T$ takes $\gamma - 1$.`, r`$P \propto T^{\gamma/(\gamma - 1)}$.`, "Kelvin first, then read what is asked."),
        ...homework("98443fd0-f799-4837-9048-7d19536a9ff7", "6cc6f953-bf1e-46ed-bd8e-efa9c3cdceff", "c3fb59d2-6135-4917-bccc-848f2c7ccc71", "c9bbf7c9-a0f5-4d13-9bca-0529e1443822", "0f293d13-b8e1-421f-9f36-6c01a47b48ee", "64419c32-1ef2-45f1-8189-a07bcad762df"),
      ],
    },
    {
      title: "Comparing processes, work and speed",
      goal: "Chain isothermal and adiabatic legs, and use them for work and molecular speed.",
      recall: [
        ask("Two rules", "Which product stays fixed in an isothermal change, and which in an adiabatic one?", r`$PV$, and $PV^{\gamma}$.`),
        ask("Speed of molecules", r`How does $v_{rms}$ depend on temperature?`, r`$v_{rms} \propto \sqrt{T}$, in kelvin.`),
      ],
      basic: [
        ask("Which is higher?", "Two equal samples are squeezed to half: one slowly, one suddenly. Which has more pressure?", "The sudden one: it also got hotter.", undefined, after(pv("Both squeezed to half: the adiabatic ends above the isothermal.", { v: 2.4, p: 4, legs: [{ from: [2, 1], to: 1, ink: 0 }, { from: [2, 1], to: 1, g: 1.67, ink: 1 }], dots: [[1, 2, "slow", -44, 8], [1, 3.17, "sudden", -56, 0]], vt: [[1, "V/2"], [2, "V"]] }))),
        idea("Adiabatic is steeper", r`\text{slope of adiabatic} = \gamma \times \text{slope of isothermal}`, ["From a shared point, on compression the adiabatic ends higher.", "Expansion: the adiabatic ends lower.", r`Same squeeze to $\frac1k$: $P_{iso} : P_{adia} = 1 : k^{\gamma - 1}$.`], pv("From one point the adiabatic goes above the isothermal on squeezing and below it on expanding.", { v: 3.4, p: 4, legs: [{ from: [1.7, 1.4], to: 0.9, ink: 0 }, { from: [1.7, 1.4], to: 3, ink: 0 }, { from: [1.7, 1.4], to: 0.9, g: 1.67, ink: 1, step: 1 }, { from: [1.7, 1.4], to: 3, g: 1.67, ink: 1, step: 1 }], dots: [[1.7, 1.4, "start", 20, -26]], side: [["blue: T fixed"], ["orange: Q = 0", 1]] })),
        q("b5105b3d-24bf-4be0-8142-1aa497e1ea7e", { faster: r`In any squeeze the adiabatic ends higher, so $P_A$ is the smaller one.` }),
        q("3f3d7951-6bb9-4fa8-9480-f3896a109bf3", after(pv("Squeezed to an eighth: slowly to 8P, suddenly to 32P.", { v: 8.8, p: 36, legs: [{ from: [8, 1], to: 1, ink: 0 }, { from: [8, 1], to: 1, g: 1.67, ink: 1 }], dots: [[1, 8, "A: 8P", 66, -30], [1, 32, "B: 32P", 56, 0]], vt: [[1, "V/8"], [8, "V"]] })), { faster: r`$P_A/P_B = 8^{1 - \gamma} = 8^{-2/3} = \frac14$.` }),
      ],
      build: [
        idea("One leg at a time", r`P_1V_1 = P_2V_2, \qquad P_2V_2^{\gamma} = P_3V_3^{\gamma}`, ["Write the pressure at the joint first.", "Use the rule of that leg only.", "Keep powers of 2 or 3: they cancel."], pv("An isothermal expansion, then an adiabatic squeeze back to the starting volume, ending higher.", { v: 4.6, p: 2.6, legs: [{ from: [1, 1], to: 4, ink: 0, step: 1, head: true }, { from: [4, 0.25], to: 1, g: 1.5, ink: 1, step: 2, head: true }], dots: [[1, 1, "start", -40, 14], [4, 0.25, "joint", 20, -26, 1], [1, 2, "end", 36, -10, 2]], vt: [[1, "V"], [4, "4V"]] })),
        q("2824f441-2993-4c50-a81a-abb2e6469ea5", after(pv("Isothermal from V to 4V takes P to a quarter; adiabatic back to V takes it to 2P.", { v: 4.6, p: 2.6, legs: [{ from: [1, 1], to: 4, ink: 0, head: true }, { from: [4, 0.25], to: 1, g: 1.5, ink: 1, head: true }], dots: [[4, 0.25, "P/4", 20, -26], [1, 2, "2P", 30, -8]], vt: [[1, "V"], [4, "4V"]], pt: [[1, "P"]] })), { trap: "P is right only if both legs follow the same rule. The way back is adiabatic.", faster: r`Isothermal out to $kV$, adiabatic back: you end at $k^{\gamma - 1}P = 4^{1/2}P$.` }),
        q("32198f32-5c6c-4a6b-87f6-bc61f9b3cbef", { trap: "The second leg is 3V to 81V: 27 times, not 81.", faster: r`$P \times 3^{-1} \times 27^{-5/3} = P \times 3^{-6}$.` }),
        idea("Work with no heat", r`W = \frac{nR(T_1 - T_2)}{\gamma - 1}`, [r`$W = -\Delta U = nC_v(T_1 - T_2)$.`, "Gas does work: it cools. Work done on it: it warms."], columns(["U before", [[5, "U₁"]]], ["U after", [[3, "U₂"]]], ["work done", [[2, "U₁ − U₂"]]])),
        q("7bf039af-f89b-4c12-890b-1ee1e895726d", { trap: "(T + 4) K warms the gas. With no heat, doing work must cool it." }),
      ],
      exam: [
        idea("Molecular speed in an adiabatic expansion", r`v_{rms} \propto \sqrt{T} \propto V^{-\frac{\gamma - 1}{2}}`, [r`For $\gamma = 1.5$: $v_{rms} \propto V^{-1/4}$.`, r`Then, to cut the speed $n$ times, make the volume $n^4$ times.`], columns(["speed", [[2, "÷ n"]]], ["volume", [[16, "× n⁴"]]])),
        q("12272a08-514d-4af3-a50c-db37dc728a12", { faster: r`Adiabatic, $\gamma = 1.5$: volume $=$ (speed factor)$^4 = 2^4$.` }),
        q("75369fa4-35e4-486c-a5d4-3897f5334157", { trap: r`64 is $4^3$ and 8 is $4 \times 2$. The power is 4, as $v \propto V^{-1/4}$.` }),
        ask("Stop the box", "A box of monoatomic gas, molar mass $M$, moves at speed $V$ and stops suddenly. It is insulated. By how much does $T$ rise?", r`$\Delta T = \dfrac{MV^2}{3R}$.`, r`For one mole: $\frac12 MV^2 = \frac32 R\,\Delta T$.`, after(figure("A gas box moving with speed V is stopped, and its motion turns into heat.", 160, poly([[40, 40], [200, 40], [200, 110], [40, 110]], { fill: 0 }), words(120, 75, "moving"), arrow([205, 75], [270, 75], undefined, 0), words(238, 50, "V"), poly([[330, 40], [490, 40], [490, 110], [330, 110]], { fill: 1, step: 1 }), words(410, 75, "stopped", { step: 1 }), words(280, 135, "½MV² = (3/2)RΔT", { step: 2 })))),
        challenge("c0485a87-a730-4ebb-be5b-67c4edc2c7e1", after(pv("Volume doubled: isothermal halves the pressure, adiabatic divides it by 2 to the 1.5, isobaric keeps it. All end at the same pressure.", { v: 2.5, p: 3.2, legs: [{ from: [1, 2], to: 2, ink: 0 }, { from: [1, 2.83], to: 2, g: 1.5, ink: 1 }, { from: [1, 1], to: [2, 1], ink: 0 }], dots: [[2, 1, "same end", 68, 0]], vt: [[1, "V"], [2, "2V"]], pt: [[1, "P"], [2, "2P"], [2.83, "2.8P"]] })), { faster: "Start pressures are 2, 2^1.5 and 1 times the final one." }),
      ],
      close: [
        wrong("One rule for a whole chain", r`Use $PV^{\gamma}$ from the first state to the last.`, "Each leg has its own rule. Stop at the joint.", pv("An isothermal leg then an adiabatic leg, with the joint marked.", { v: 4.6, p: 2.6, legs: [{ from: [1, 2], to: 2, ink: 0 }, { from: [2, 1], to: 4, g: 1.67, ink: 1 }], dots: [[2, 1, "joint", 36, -18]] })),
        recap("Adiabatic is the steeper curve.", "Chains: one leg, one rule.", r`No heat: $W = nR(T_1 - T_2)/(\gamma - 1)$.`, r`Adiabatic, $\gamma = 1.5$: volume goes as (speed factor)$^4$.`),
        ...homework("5b248139-9aad-4612-bfe4-ba968209f16c", "5714ef0d-cb31-4af5-be17-65fe11d52e96", "b324b687-0bea-47d6-a1e2-99c2010460af", "3fd43276-30fc-4eb3-b7d1-f7e07ad52ee8", "a843aa4d-78bd-4c4f-80c4-812a1a4f4435", "27afec8d-b756-499c-b642-d89b03e09819"),
      ],
    },
    {
      title: "Carnot engine and refrigerator",
      goal: "Find efficiency, work and temperatures, and link a fridge to an engine.",
      recall: [
        ask("To kelvin", r`What are $227^\circ$C and $27^\circ$C in kelvin?`, "500 K and 300 K.", undefined, after(temps("227 degrees and 27 degrees on a kelvin line.", [[300, "300 K"], [500, "500 K"]], 250, 550))),
        ask("Efficiency", "An engine takes 100 J of heat and does 40 J of work. What is its efficiency, and what is thrown out?", "40%. It throws out 60 J."),
      ],
      basic: [
        ask("Can it be 100%?", "An engine works between 400 K and 300 K. At most, what part of the heat can become work?", "One quarter: 25%.", r`$\eta = 1 - \frac{300}{400}$.`, after(engine("An engine between 400 K and 300 K: 100 in, 25 out as work, 75 to the sink.", { hot: "400 K", cold: "300 K", in_: "100 J", out: "75 J", work: "25 J" }))),
        idea("Carnot engine", r`\eta = \frac{W}{Q_1} = 1 - \frac{T_2}{T_1}`, [r`$W = Q_1 - Q_2$.`, r`$T_1$ source, $T_2$ sink, both in kelvin.`, r`Cycle: isothermal, adiabatic, isothermal, adiabatic.`], engine("Heat Q1 from the source, work W out, heat Q2 to the sink.", { hot: "source T₁", cold: "sink T₂", in_: "Q₁", out: "Q₂", work: "W" })),
        q("8a67e06f-0344-4f2e-be3d-1b3dbb3d2838", pv("A Carnot cycle: two isothermals joined by two adiabatics, run clockwise.", { v: 5.6, p: 4.4, legs: [{ from: [1, 4], to: 2, ink: 0, head: true }, { from: [2, 2], to: 5, g: 1.67, ink: 1, head: true }, { from: [5, 0.433], to: 2.5, ink: 0, head: true }, { from: [2.5, 0.866], to: 1, g: 1.67, ink: 1, head: true }], side: [["two isothermals"], ["two adiabatics"]] })),
        q("5f0468dc-6d05-4722-9b63-6ec6105b5842", after(engine("Carnot engine between 500 K and 300 K, taking 50 kJ.", { hot: "500 K", cold: "300 K", in_: "50 kJ", out: "30 kJ", work: "20 kJ" })), { trap: "Use 500 K and 300 K. In °C the efficiency comes out far too big." }),
        q("8766480b-56e1-493d-b01b-2626c7a82174", { faster: "η = 1 − 300/600 = 1/2, so Q₁ = 2W." }),
      ],
      build: [
        idea("Same sink, new source", r`T_2 = T_1(1 - \eta)`, ["The sink stays, so find it first.", r`Then $T_1' = \dfrac{T_2}{1 - \eta'}$.`], temps("Sink at 300 K, source first at 400 K and then at 500 K.", [[300, "sink 300 K"], [400, "400 K: 25%"], [500, "500 K: 40%", 1]], 270, 540)),
        q("3ae66a45-ab94-41e1-84c2-9e0702062909", { faster: "Same sink, so T₁(1 − η) stays: 600 × 0.6 = T₁ × 0.4, T₁ = 900 K." }),
        idea("Sink lowered by x", r`\eta' - \eta = \frac{x}{T_1}`, [r`The source does not move.`, r`So the rise in efficiency is drop in sink over $T_1$.`], temps("The sink slides down by x while the source stays.", [[200, "new sink", 1], [300, "sink"], [450, "source"]], 150, 500)),
        q("3172b3d2-4b3b-4838-b7ac-587341b0e437", after(temps("Source 342 K, sink 285 K, then 228 K.", [[228, "228 K", 1], [285, "285 K"], [342, "342 K"]], 200, 370)), { trap: "285 K is the sink. The question asks for the source.", faster: "(1/3 − 1/6) × T₁ = 57, so T₁ = 6 × 57." }),
        q("34ba5188-94f3-4c89-a975-245dbd10bc45", { faster: "(0.5 − 0.2) T₁ = 45, so T₁ = 150 K." }),
      ],
      exam: [
        idea("Refrigerator", r`\beta = \frac{Q_2}{W} = \frac{T_2}{T_1 - T_2}`, [r`A fridge is a Carnot engine run backwards.`, r`The hot side gets both: $Q_1 = Q_2 + W$.`], engine("A fridge: work in, heat taken from the cold body and given to the hot one.", { hot: "room T₁", cold: "freezer T₂", in_: "Q₁", out: "Q₂", work: "W in", fridge: true })),
        q("0d2ce984-6498-429e-9e8d-b6c6a1d862d7", after(temps("Freezer at 260 K, air at 312 K.", [[260, "260 K"], [312, "312 K", 1]], 230, 340)), { trap: "Use 260 K for the freezer, and change the answer back to °C: 312 − 273." }),
        q("7de71820-689d-43cd-af44-de820db680ac", { faster: "Try η = 0.4: Q₁ = 10, W = 4, Q₂ = 6, β = 1.5. Only 1/(β + 1) gives 0.4." }),
        challenge("2197cb5e-db6f-4554-8c45-deca24fcd28f", after(engine("The two temperatures are in the ratio 4 to 1.", { hot: "T₁", cold: "T₁/4", in_: "4 parts", out: "1 part", work: "3 parts" })), { trap: r`0.25 is $T_2/T_1$, not the efficiency.`, faster: r`$32^{2/5} = 4$, so $T_2/T_1 = \frac14$ and $\eta = \frac34$.` }),
      ],
      close: [
        wrong("Celsius in the ratio", r`$\eta = 1 - \frac{27}{227}$`, r`$\eta = 1 - \frac{300}{500} = 40\%$.`, temps("The same two temperatures in kelvin.", [[300, "300 K = 27 °C"], [500, "500 K = 227 °C"]], 150, 620)),
        recap(r`$\eta = 1 - T_2/T_1$, in kelvin.`, "Same sink: keep T₂ fixed.", "Lower sink: rise in η = x/T₁.", r`Engine run backwards: $\eta = \dfrac{1}{\beta + 1}$.`),
        ...homework("05a22ec0-3a72-450c-aafa-5a5c101de07b", "9ac5cae8-131f-449d-bd69-e5992380aa6d", "61a3dc5c-69b6-442e-85e9-c8d5810fe31f", "e836e86f-847c-4f24-a780-14b3c5473b67", "e16bd635-3f98-46b4-a57c-44182ad6b689", "6ae743d7-73c1-40f8-9eac-15fe902d1d23"),
      ],
    },
  ]
);
