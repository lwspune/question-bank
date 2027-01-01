import { dipoleInField, hysteresis, materials, solenoid, toroid } from "../fieldFigures";
import { circle, columns, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
type Opt = { step?: number; ink?: number; dashed?: boolean };

/** A thick line with a head at its far end. */
const arrow = (from: P, to: P, o: Opt = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = (turn: number): P => [to[0] - 13 * Math.cos(a + turn), to[1] - 13 * Math.sin(a + turn)];
  const look = { ink: 0, ...o };
  return [line(from, to, look), line(head(0.5), to, look), line(head(-0.5), to, look)];
};
const path = (at: P[], o: Opt = {}): Shape => ({ type: "line", at, ...o });
/** Part of an oval; turns are in degrees, anticlockwise from the right. */
const arc = (x: number, y: number, rx: number, ry: number, from: number, to: number): P[] =>
  Array.from({ length: 49 }, (_, i) => {
    const t = ((from + ((to - from) * i) / 48) * Math.PI) / 180;
    return [x + rx * Math.cos(t), y - ry * Math.sin(t)] as P;
  });
/** A bar magnet from its S end to its N end, in any direction. */
const magnet = (s: P, n: P, o: { step?: number; wide?: number } = {}): Shape[] => {
  const len = Math.hypot(n[0] - s[0], n[1] - s[1]);
  const w = (o.wide ?? 36) / 2;
  const side: P = [(-(n[1] - s[1]) / len) * w, ((n[0] - s[0]) / len) * w];
  const mid: P = [(s[0] + n[0]) / 2, (s[1] + n[1]) / 2];
  const half = (a: P, b: P, fill: number) => poly([[a[0] + side[0], a[1] + side[1]], [b[0] + side[0], b[1] + side[1]], [b[0] - side[0], b[1] - side[1]], [a[0] - side[0], a[1] - side[1]]], { fill, step: o.step });
  const at = (a: P, b: P): P => [a[0] + (b[0] - a[0]) * 0.55, a[1] + (b[1] - a[1]) * 0.55];
  return [half(s, mid, 0), half(mid, n, 1), words(...at(mid, s), "S", { bold: true, step: o.step }), words(...at(mid, n), "N", { bold: true, step: o.step })];
};

/* ---------- session 1 ---------- */
const poles = figure("A bar magnet: pole strength m at each end, the ends 2l apart. Its moment points from S to N.", 200,
  magnet([140, 80], [420, 80]), words(120, 80, "−m", { side: "end" }), words(440, 80, "+m", { side: "start" }),
  path([[140, 125], [420, 125]], { step: 1 }), path([[140, 115], [140, 135]], { step: 1 }), path([[420, 115], [420, 135]], { step: 1 }), words(280, 148, "2l", { step: 1 }),
  arrow([215, 40], [345, 40], { step: 2, ink: 1 }), words(360, 40, "M", { side: "start", bold: true, step: 2 }), words(280, 185, "M = m × 2l", { step: 3 }));
const packed = figure("A block of material with many tiny moments all pointing the same way. Total moment divided by volume gives the magnetisation.", 210,
  poly([[60, 40], [300, 40], [300, 170], [60, 170]], { fill: 0 }),
  [75, 105, 140].flatMap((y) => [80, 155, 230].flatMap((x) => arrow([x, y], [x + 45, y], { step: 1, ink: 1 }))),
  words(180, 192, "volume V", {}), words(330, 80, "total moment", { side: "start", step: 2 }), words(330, 112, "divide by V", { side: "start", step: 3 }), words(330, 150, "Mz in A/m", { side: "start", bold: true, step: 3 }));
const slab = figure("A magnet 4 cm long with an end face of 2 square centimetres: the volume is 8 cubic centimetres.", 210,
  magnet([140, 110], [400, 110], { wide: 70 }), path([[140, 165], [400, 165]]), path([[140, 155], [140, 175]]), path([[400, 155], [400, 175]]), words(270, 190, "4 cm"),
  words(420, 95, "face 2 cm²", { side: "start", step: 1 }), words(270, 45, "V = 8 × 10⁻⁶ m³", { step: 2 }));
const massBar = figure("Mass divided by density gives the volume, then moment divided by volume gives the magnetisation.", 170,
  poly([[20, 55], [150, 55], [150, 115], [20, 115]], { fill: 0 }), words(85, 85, "66 g"), arrow([160, 85], [230, 85], { step: 1 }),
  poly([[240, 55], [370, 55], [370, 115], [240, 115]], { fill: 1, step: 1 }), words(305, 85, "V", { step: 1, bold: true }), arrow([380, 85], [450, 85], { step: 2 }),
  words(495, 85, "M/V", { step: 2, bold: true }), words(195, 40, "÷ ρ", { step: 1 }), words(305, 140, "in m³", { step: 1 }));
const bend = figure("A straight magnet of length L bent into a semicircle. The poles are now a diameter apart, which is shorter than L.", 220,
  magnet([20, 90], [220, 90]), words(120, 135, "length L"),
  path(arc(420, 140, 90, 90, 0, 180), { ink: 1, step: 1 }), circle(330, 140, 8, { fill: 0, step: 1 }), circle(510, 140, 8, { fill: 1, step: 1 }),
  words(330, 165, "S", { bold: true, step: 1 }), words(510, 165, "N", { bold: true, step: 1 }), words(420, 30, "arc = L", { step: 1 }),
  path([[338, 140], [502, 140]], { dashed: true, step: 2 }), words(420, 165, "2L/π", { step: 2 }), words(260, 205, "M′ = m × 2L/π", { step: 3 }));
const cut = figure("A magnet cut along its length into two halves, each of moment M₁/2, placed at right angles with unlike poles touching.", 240,
  magnet([20, 60], [200, 60], { step: 1 }), magnet([20, 110], [200, 110], { step: 1 }), words(110, 155, "cut along axis", { step: 1 }),
  arrow([300, 190], [450, 190], { step: 2 }), words(380, 215, "M₁/2", { step: 2 }),
  arrow([450, 190], [450, 45], { step: 2 }), words(462, 118, "M₁/2", { side: "start", step: 2 }),
  arrow([300, 190], [448, 47], { step: 3, ink: 1 }), words(345, 105, "M₂", { bold: true, step: 3 }));
const workGraph = graph("Work done in turning a magnet from the field direction, against the angle turned: MB(1 − cos θ).",
  { from: 0, to: 200, low: 0, high: 2.3, curves: [{ f: (t) => (t <= 180 ? 1 - Math.cos((t * Math.PI) / 180) : NaN) }], dots: [[60, 0.5, "0.5"], [90, 1, "1"], [180, 2, "2"]], up: [[2.25, "W"]], across: [[60, "60°"], [90, "90°"], [180, "180°"]] });
const swing = figure("A magnet hung by a thread in a field swings about the field direction.", 220,
  [60, 180].flatMap((y) => arrow([40, y], [520, y])), words(540, 180, "B", { bold: true, side: "end" }),
  path([[280, 10], [280, 120]], {}), magnet([200, 150], [360, 90], { step: 1 }), path(arc(280, 120, 150, 60, -20, 20), { dashed: true, step: 2, ink: 1 }), words(470, 120, "swings", { step: 2 }));
const joined = figure("Two magnets held together: like poles together the moments add to 3M, unlike poles together they subtract to M.", 240,
  magnet([30, 40], [230, 40]), magnet([30, 82], [230, 82]), words(130, 125, "like: 2M + M = 3M", { step: 1 }),
  magnet([330, 40], [530, 40], { step: 2 }), magnet([530, 82], [330, 82], { step: 2 }), words(430, 125, "unlike: 2M − M = M", { step: 2 }),
  words(280, 180, "T ∝ 1/√M", { step: 3, bold: true }), words(280, 215, "bigger M, quicker swing", { step: 3 }));
const orbitLoop = figure("An electron moving anticlockwise on its orbit. Its angular momentum points up, its magnetic moment points down.", 260,
  path(arc(280, 130, 160, 45, 0, 360), { ink: 0 }), circle(440, 130, 11, { fill: 1 }), words(468, 130, "e⁻", { side: "start" }),
  arrow([375, 167], [390, 165], {}), circle(280, 130, 8, { fill: 2 }),
  arrow([280, 122], [280, 20], { step: 1 }), words(298, 28, "L", { side: "start", bold: true, step: 1 }),
  arrow([280, 138], [280, 240], { step: 2, ink: 1 }), words(298, 232, "μ", { side: "start", bold: true, step: 2 }));
const straight = figure("L points up and the magnetic moment points down: the angle between them is 180 degrees.", 240,
  arrow([280, 120], [280, 20]), words(298, 30, "L", { side: "start", bold: true }), arrow([280, 120], [280, 220], { step: 1, ink: 1 }), words(298, 210, "M", { side: "start", bold: true, step: 1 }),
  circle(280, 120, 8, { fill: 2 }), path(arc(280, 120, 50, 50, 90, 270), { step: 2 }), words(218, 120, "180°", { side: "end", step: 2 }));

/* ---------- session 2 ---------- */
const twoLengths = figure("Two magnets of the same pole strength, the second with its poles twice as far apart, so its moment is twice as big.", 212,
  magnet([40, 60], [180, 60]), words(110, 105, "2l"), arrow([75, 25], [145, 25], { step: 1, ink: 1 }), words(160, 25, "M", { side: "start", bold: true, step: 1 }),
  magnet([240, 150], [520, 150]), words(380, 192, "4l"), arrow([310, 115], [450, 115], { step: 2, ink: 1 }), words(465, 115, "2M", { side: "start", bold: true, step: 2 }));
const bentBars = columns(["straight: L apart", [[Math.PI, "M"]]], ["bent: 2L/π apart", [[2, "2M/π"]]]);
const chain = figure("The field H of the coil, times the susceptibility 500, gives the magnetisation of the core.", 150,
  circle(90, 70, 48, { fill: 0 }), words(90, 70, "H", { bold: true }), words(90, 138, "100 A/m"), arrow([150, 70], [400, 70], { step: 1 }), words(275, 45, "× χ = 500", { step: 1 }),
  circle(465, 70, 48, { fill: 1, step: 2 }), words(465, 70, "M", { bold: true, step: 2 }), words(465, 138, "? A/m", { step: 2 }));
const face = figure("A face of area 10 to the power minus 4 square metres with field lines passing straight through it.", 200,
  poly([[230, 40], [300, 20], [300, 150], [230, 170]], { fill: 0 }), [60, 95, 130].flatMap((y) => arrow([80, y], [460, y], { step: 1 })), words(265, 190, "A = 10⁻⁴ m²"), words(465, 30, "Φ = 10⁻⁴ Wb", { step: 1 }));
const wound = figure("A rod 40 cm long and 2 square centimetres in cross section, wound with 400 turns carrying 0.4 A.", 220,
  poly([[80, 80], [480, 80], [480, 140], [80, 140]], { fill: 0 }), Array.from({ length: 11 }, (_, i) => path([[105 + 35 * i, 65], [120 + 35 * i, 155]], { ink: 1, step: 1 })),
  words(280, 35, "400 turns, 0.4 A", { step: 1 }), path([[80, 180], [480, 180]]), path([[80, 170], [80, 190]]), path([[480, 170], [480, 190]]), words(280, 205, "40 cm"), words(495, 110, "2 cm²", { side: "start" }));
const filled = columns(["air core", [[1, "B"]]], ["filled core", [[1, "B"], [2, "χB"]]]);
const ironCoil = solenoid({ turns: 12, field: "H", current: "3 A" });
const ironIn = figure("A solenoid with an iron core: the current makes H, the core adds its own magnetisation M, and together they give B.", 230,
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => path(arc(120 + 45 * i, 75, 14, 48, 0, 360), { ink: 1 })),
  poly([[90, 55], [470, 55], [470, 95], [90, 95]], { fill: 0, step: 1 }), words(280, 140, "iron core: M", { step: 1, bold: true }),
  arrow([130, 170], [430, 170], { step: 2 }), words(445, 170, "H", { side: "start", bold: true, step: 2 }),
  words(280, 200, "B = μ₀(H + M)", { step: 3 }));
const parts = columns(["from H", [[1, "μ₀H"]]], ["from M = χH", [[3, "χμ₀H"]]], ["total B", [[1, "μ₀H"], [3, "χμ₀H"]]]);
const muSteps = figure("From χ add 1 to get the relative permeability, then multiply by μ₀.", 170,
  circle(90, 80, 45, { fill: 0 }), words(90, 80, "χ", { bold: true }), arrow([145, 80], [225, 80], { step: 1 }), words(185, 55, "+1", { step: 1 }),
  circle(280, 80, 45, { fill: 1, step: 1 }), words(280, 80, "μᵣ", { bold: true, step: 1 }), arrow([335, 80], [415, 80], { step: 2 }), words(375, 55, "× μ₀", { step: 2 }),
  circle(470, 80, 45, { fill: 2, step: 2 }), words(470, 80, "μ", { bold: true, step: 2 }), words(280, 155, "χ = μᵣ − 1", { step: 3 }));
const rod = figure("An iron rod along the field H. Flux passes through its cross section A.", 220,
  poly([[120, 80], [420, 80], [420, 140], [120, 140]], { fill: 0 }), path(arc(420, 110, 18, 30, 0, 360), { ink: 1 }), words(450, 70, "area A", { side: "start", step: 1 }),
  [95, 110, 125].flatMap((y) => arrow([60, y], [500, y], { step: 2 })), words(525, 110, "Φ", { bold: true, step: 2 }),
  words(280, 180, "B = Φ/A, then μ = B/H", { step: 3 }));
// The B label sits between two windings inside the ring: there is no field in the hole.
const bare = toroid({ field: "" });
const ring = { ...bare, shapes: [...bare.shapes, words(168, 108, "B", { bold: true, step: 3 })] };
const chiKinds = materials("dia", "para", "ferro");
const curie = graph("Susceptibility against temperature: a falling curve C over T for a paramagnet, a flat line just below zero for a diamagnet.",
  { from: 0, to: 6, low: -1, high: 5, curves: [{ f: (t) => (t >= 0.8 && t <= 5 ? 4 / t : NaN), says: "para" }, { f: (t) => (t <= 4 ? -0.5 : NaN), says: "dia" }], across: [[5.6, "T"]], up: [[4.6, "χ"]] });
const curieM = graph("Magnetisation against applied field B for one paramagnet at two temperatures: the colder line is steeper.",
  { from: 0, to: 4, low: 0, high: 4, curves: [{ f: (b) => (b <= 3 ? b : NaN), says: "T" }, { f: (b) => (b <= 3 ? b / 2 : NaN), says: "2T" }], across: [[3.5, "B"]], up: [[3.6, "M"]] });
/** A B-H loop is traced anticlockwise (back along the upper branch): turn each head on the curves round. */
function traced(p: ReturnType<typeof hysteresis>): ReturnType<typeof hysteresis> {
  const shapes = p.shapes.map((s) => {
    if (s.type !== "poly" || s.ink !== 0) return s;
    const [x, y] = [0, 1].map((k) => s.at.reduce((sum, at) => sum + at[k], 0) / s.at.length);
    return { ...s, at: s.at.map(([a, b]): P => [2 * x - a, 2 * y - b]) };
  });
  return { ...p, shapes };
}
const loop = traced(hysteresis());
const twoLoops = traced(hysteresis({ compare: ["soft iron", "steel"] }));
const shield = figure("A soft iron ring in a field: the field lines go round through the iron and leave the space inside almost empty.", 260,
  circle(280, 130, 90, { fill: 0 }), circle(280, 130, 55, { fill: 2 }),
  [1, -1].flatMap((s) => [22, 48].map((d) => path([[40, 130 - s * d], [180, 130 - s * d], [220, 130 - s * (d + 30)], [280, 130 - s * (d < 30 ? 65 : 80)], [340, 130 - s * (d + 30)], [380, 130 - s * d], [520, 130 - s * d]], { step: 1, ink: 1 }))),
  words(280, 130, "safe", { bold: true, step: 2 }), words(280, 245, "soft iron ring", { step: 2 }));

export const CET_PHYSICS_MAGNETIC_MATERIALS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Magnetic Materials", slug: "cet-physics-magnetic-materials" },
  [
    {
      title: "The magnet and its moment",
      goal: "Find a magnet's moment and magnetisation, its torque, work and swing, and the orbiting electron's moment.",
      recall: [
        ask("Volume units", r`How many $\text{m}^3$ is $1\ \text{cm}^3$?`, r`$10^{-6}\ \text{m}^3$.`, r`$1\ \text{cm} = 10^{-2}$ m, and it is cubed.`),
      ],
      basic: [
        ask("Twice as long", "Two magnets have the same pole strength. One has its poles twice as far apart. Which turns harder in a field?", "The longer one: its moment is twice as big.", undefined, after(twoLengths)),
        idea("The moment of a magnet", r`M = m \times 2l`, ["m is the pole strength, 2l the distance between poles.", "M points from S to N. Unit: A m².", "Magnetisation is moment in each unit of volume."], poles),
        idea("Magnetisation", r`M_z = \frac{M}{V}`, ["Total moment divided by volume. Unit: A/m.", "Volume must be in m³.", "Mass given? V = mass ÷ density."], packed),
        q("8136f344-2192-4e89-8a52-01ec4efe1a87", after(slab), { faster: r`Every option ends in $\times 10^5$, so only the digits matter: $6 \div (4 \times 2) = 0.75$, which is 7.5.` }),
        q("58675a34-6b8d-4bc3-bdf3-98a0fe27e4fa", after(massBar), { faster: r`$\frac{7700}{66} = \frac{350}{3}$ and $2.4 \times \frac{350}{3} = 280$. The grams give $10^3$ more: $2.8 \times 10^5$.` }),
      ],
      build: [
        ask("Bend it", "A magnet of length L is bent into a semicircle. How far apart are its ends?", r`The diameter, $2L/\pi$. It is less than L.`, r`Arc $\pi R = L$, so $2R = 2L/\pi$.`, after(bend)),
        q("c56e2828-f642-49f3-a4a6-0d7a5fd24c01", { trap: r`$\frac{M}{\pi}$ (B) takes the radius as the pole distance. The two poles are a whole diameter apart.` }),
        idea("Torque and work", r`\tau = MB\sin\theta, \qquad W = MB(1-\cos\theta)`, ["θ is the angle between the magnet and the field.", "Torque is greatest at 90°.", "W is the work to turn from the field direction."], dipoleInField(40, { kind: "magnet", field: "B", moment: "M" })),
        q("6c96d837-8ac7-497f-b971-2607fc802981", after(workGraph), { faster: r`Only $1 - \cos\theta$ matters: at $90^\circ$ it is 1, at $60^\circ$ it is 0.5.` }),
        idea("A swinging magnet", r`T = 2\pi\sqrt{\frac{I}{MB}}`, ["I is the moment of inertia.", "Stronger magnet or field: shorter period.", r`Frequency $n \propto \sqrt{MB/I}$.`], swing),
        q("28bf2e19-29b0-4e1a-898c-64e2bd968dea", { faster: r`$T \propto \sqrt{I/M}$. $I$ is 3 times and $M$ a third, so $\sqrt{9} = 3$.` }),
      ],
      exam: [
        q("32312866-1905-43cf-a7ed-666234efba3c", after(joined), { trap: "1 : 3 forgets the square root. √3 : 1 forgets that the bigger moment swings quicker." }),
        idea("The orbiting electron", r`\mu = \frac{e}{2m}L, \qquad \mu_B = \frac{eh}{4\pi m}`, ["e/2m is the gyromagnetic ratio, not e/m.", "Electron is negative: μ is opposite to L.", r`$\mu_B$, the Bohr magneton, is $9.27 \times 10^{-24}$ A m².`], orbitLoop),
        q("3d2035eb-d728-4b38-8864-dca5e05e694f", after(straight)),
        challenge("0211ab9b-23fa-4f74-9447-d95675074d5c", after(cut), { faster: "Two equal arrows at right angles: the sum is √2 times one of them, that is M₁/√2. So the ratio is √2." }),
      ],
      close: [
        wrong("Length of a bent magnet", "Bent magnet, so M stays the same.", r`Use the straight distance between the poles: $M' = 2M/\pi$ for a semicircle.`, bentBars),
        recap("M = pole strength × length. Magnetisation = M/V.", r`$\tau = MB\sin\theta$, $W = MB(1-\cos\theta)$.`, r`$T = 2\pi\sqrt{I/MB}$.`, r`Electron: $\mu = \frac{e}{2m}L$, opposite to L.`),
        ...homework("49b2f61c-94a9-4636-ba7e-d15be3385f84", "9f75aa4c-8e69-4e9f-b621-c499cfa9cf34", "ba7ef60b-8f1f-46c2-8749-9e3c13d57119", "75267224-1d1a-41cd-abf6-58966490ebcb", "9e0d719b-987e-4557-91be-2a82cf546677", "e7bea8ac-d37d-4bd0-b6a3-63810433f101"),
      ],
    },
    {
      title: "Inside the material",
      goal: "Link B, H, M, χ and μ, sort the three kinds of material, and read a hysteresis loop.",
      recall: [
        ask("Field in a solenoid", "A long solenoid has n turns per metre and current I. What is B inside, with air?", r`$B = \mu_0 nI$.`, undefined, after(solenoid({ turns: 10, field: "B", current: "I" }))),
      ],
      basic: [
        ask("What the iron adds", r`A coil alone gives $H = 100$ A/m. An iron core has $\chi = 500$. What is its magnetisation?`, r`$M = \chi H = 5 \times 10^4$ A/m.`, r`$M = 500 \times 100$.`, after(chain)),
        idea("B inside a material", r`B = \mu_0(H + M) = \mu_0(1+\chi)H`, [r`$H = nI$ comes from the current alone.`, r`M is now magnetisation: $M = \chi H$.`, r`$\mu_r = 1 + \chi$ and $\mu = \mu_0\mu_r = B/H$.`], ironIn),
        q("74a13bd7-6c27-4f22-9e98-44c047a6a363", after(parts)),
        q("12c1ef30-545a-4e98-a56e-161a91e4c494", after(muSteps), { trap: r`$\mu_r$ is a plain ratio. A power like $10^{-7}$ (option B) belongs to $\mu = \mu_0\mu_r$, not to $\mu_r$.` }),
      ],
      build: [
        ask("From flux", r`Flux $10^{-4}$ Wb passes through area $10^{-4}\ \text{m}^2$. What is B?`, "1 T.", r`$B = \Phi/A$.`, after(face)),
        q("29df87ea-a239-4f67-859f-6b65a718656b", after(rod), { faster: r`$\mu = \frac{\Phi}{AH}$. Here $AH = 0.4 \times 10^{-4} \times 5000 = 0.2$, and $\frac{4 \times 10^{-5}}{0.2} = 2 \times 10^{-4}$.` }),
        q("7a8b1fe0-b6d0-4a91-a4f9-0fa6e4dbfeb5", after(ironCoil), { faster: r`Every option ends in $10^6$, so only the digits matter: $15 \times 5 = 75$, which is 7.5.` }),
        q("3bbe60d4-67a5-45ab-8e0a-6c5b51d65cac", after(ring), { trap: r`$(1+\chi)$ is how many times B becomes. The rise is only $\chi$ times.` }),
        idea("Three kinds", undefined, ["Diamagnetic: χ small and negative, almost the same at every T.", "Paramagnetic: χ small and positive.", "Ferromagnetic: χ very large."], chiKinds),
        idea("Curie's law and Curie temperature", r`\chi = \frac{C}{T}, \qquad M = \frac{CB}{T}`, ["Paramagnets only: hotter means weaker.", "Diamagnet: χ graph is flat, below zero.", "Ferromagnet above Curie T: becomes paramagnetic."], curie),
        q("60ae37d5-dda9-4704-b221-c2130e9bf277", after(curieM), { faster: "M grows with B and falls with T: only B and D do that. Curie's law has T, not T², so B." }),
      ],
      exam: [
        idea("Hysteresis", undefined, ["Only ferromagnets show the loop.", "Retentivity: B left when H = 0.", "Coercivity: reverse H needed to make B = 0.", "Electromagnet: soft iron, low coercivity. Magnet: high."], twoLoops),
        q("5c0610b1-6360-4fbd-a7f7-acd9163c01ff", after(loop), { trap: "Coercivity is an H, on the H axis. The question asks what is left when H = 0." }),
        q("5fc2c37e-5c10-46f0-9e0f-0beea4f6631b", after(shield), { trap: "A diamagnet pushes lines away only very weakly. Soft iron carries them round." }),
        challenge("e2d354cc-5b8d-49e5-ad6f-bdd8b0ea5e99", after(wound), { faster: r`$4\pi$ cancels: $\mu_r = \frac{\Phi}{\mu_0 HA} = \frac{10^{-6}}{10^{-7} \times 400 \times 2 \times 10^{-4}} = 125$.` }),
      ],
      close: [
        wrong("μᵣ and χ mixed up", r`$\mu_r = \chi$`, r`$\mu_r = 1 + \chi$, and the percentage rise in B is $\chi \times 100$.`, filled),
        recap(r`$H = nI$, $M = \chi H$, $B = \mu_0(1+\chi)H$.`, r`$\mu = \Phi/(AH)$ from flux.`, r`Para: $\chi = C/T$. Dia: fixed and negative.`, "Loop: retentivity on B axis, coercivity on H axis."),
        ...homework("233fba13-3454-4d5a-91e6-8adc7ea52f50", "500fcd2f-c7b1-4431-a590-7142b5b4212d", "938c9701-a3d4-4af5-ae8d-4d229d6b3daf", "5a086b58-a269-4b67-bb14-e79bcf0a89a8", "cb48ed4a-7d7d-40a8-96c1-c2b3b9759024", "622b7ef7-17d4-4f86-af7b-9a73814bfdf7"),
      ],
    },
  ]
);
