import { balls, circle, columns, figure, line, numberLine, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** A function drawn only between two values, so its name has room beside its end. */
const only = (from: number, to: number, f: (x: number) => number) => (x: number) => (x < from - 1e-9 || x > to + 1e-9 ? NaN : f(x));

/** Dots placed row by row from the bottom of a vessel; every `every`-th one is a solute particle. */
const dots = (left: number, wide: number, across: number, rows: number, solute: number, step: number): Shape[] =>
  Array.from({ length: across * rows }, (_, i) => {
    const x = left + ((i % across) + 0.5) * (wide / across);
    const y = 178 - Math.floor(i / across) * 30;
    const isSolute = solute > 0 && (i * 7) % (across * rows) < solute;
    return circle(x, y, 10, { fill: isSolute ? 1 : 0, step });
  });
const vessel = (left: number, wide: number): Shape => ({ type: "line", at: [[left, 40], [left, 194], [left + wide, 194], [left + wide, 40]] });

/** Beakers side by side: [name below, solute particles among 24]. */
const beakers = (alt: string, ...list: [string, number][]): FigurePicture =>
  figure(
    alt,
    232,
    list.flatMap(([name, solute], i): Shape[] => {
      const left = 20 + i * (540 / list.length);
      const wide = 540 / list.length - 40;
      return [vessel(left, wide), ...dots(left, wide, 6, 4, solute, i + 1), words(left + wide / 2, 216, name)];
    }),
  );

/** Two sides of a semipermeable membrane; the solvent moves toward the side with more particles. */
const membrane = (alt: string, [a, na]: [string, number], [b, nb]: [string, number]): FigurePicture =>
  figure(
    alt,
    232,
    vessel(80, 400),
    line([280, 40], [280, 194], { dashed: true }),
    dots(90, 180, 5, 4, na, 1),
    dots(290, 180, 5, 4, nb, 1),
    words(175, 216, a),
    words(385, 216, b),
    na === nb
      ? [words(280, 20, "no net flow", { bold: true, step: 2 })]
      : [
          line(na < nb ? [230, 24] : [330, 24], na < nb ? [330, 24] : [230, 24], { ink: 1, step: 2 }),
          poly(na < nb ? [[330, 16], [350, 24], [330, 32]] : [[230, 16], [210, 24], [230, 32]], { fill: 1, step: 2 }),
          words(na < nb ? 200 : 360, 24, "water", { side: na < nb ? "end" : "start", step: 2 }),
        ],
  );

/** Solubility against pressure: S = K·P, one line, with the points of the question. */
const henry = (alt: string, k: number, most: number, marks: [number, string][], unit = "atm"): FigurePicture =>
  graph(alt, {
    from: 0,
    to: most,
    low: 0,
    high: k * most * 1.15,
    curves: [{ f: (p) => k * p, says: "S" }],
    dots: marks.map(([p, says]) => [p, k * p, says]),
    across: marks.map(([p]) => [p, `${p} ${unit}`]),
  });

/** Total and partial vapour pressures against the mole fraction of B. */
const raoult = (alt: string, a: number, b: number, x?: number, says = ""): FigurePicture =>
  graph(alt, {
    from: -0.15,
    to: 1.1,
    low: 0,
    high: Math.max(a, b) * 1.15,
    curves: [
      { f: only(0, 1, (t) => a + (b - a) * t), says: "P" },
      { f: only(0, 1, (t) => b * t), dashed: true },
      { f: only(0, 1, (t) => a * (1 - t)), dashed: true },
    ],
    dots: x === undefined ? [] : [[x, a + (b - a) * x, says]],
    up: [[a, `${a}`], [b, `${b}`]],
    across: x === undefined ? [[1, "x(B) = 1"]] : [[x, `${+x.toFixed(2)}`], [1, "1"]],
  });

/** Vapour pressure of the pure solvent and of the solution against temperature. */
const curves = (): FigurePicture =>
  graph("Vapour pressure against temperature. The solution's curve is lower, so it reaches 1 atm at a higher temperature.", {
    from: 35,
    to: 128,
    low: 0,
    high: 2,
    curves: [
      { f: only(60, 112, (t) => Math.exp((t - 100) / 22)), says: "pure" },
      { f: only(60, 112, (t) => 0.75 * Math.exp((t - 100) / 22)), says: "soln" },
    ],
    level: [1],
    dots: [[55, 1, "1 atm"]],
    upright: [100, 100 + 22 * Math.log(1 / 0.75)],
    across: [[98, "Tb°"], [110, "Tb"]],
  });

/** Particle count times molality, as columns. */
const im = (...list: [string, number][]) => columns(...list.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));

/** CET Chemistry Solutions. From /notes/mht-cet-chemistry/solutions and the past questions. */
export const CET_CHEMISTRY_SOLUTIONS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Solutions and Colligative Properties", slug: "cet-chemistry-solutions" },
  [
    {
      title: "Solutions, solubility and Henry's law",
      goal: "Name the type of a solution, tell what changes solubility, and use S = K·P.",
      recall: [
        ask("Who is who?", "In sugar water, which is the solute and which is the solvent?", "Sugar is the solute (less). Water is the solvent (more).", undefined, after(beakers("A beaker of many water particles with a few sugar particles.", ["sugar water", 5]))),
        ask("Moles first", r`How many moles are in $64$ g of $\text{O}_2$?`, "64 / 32 = 2 mol.", undefined, after(balls(["O₂, 32 g each", 2]))),
      ],
      basic: [
        ask("Name the pair", "Soda water: what is dissolved in what?", "Gas (CO₂) in liquid (water).", undefined, after(beakers("Water with a few gas particles dissolved in it.", ["CO₂ in water", 6]))),
        idea("Types of solutions", undefined, ["Say it as: solute in solvent. The solvent gives the state.", "Alloy: solid in solid. Iodine in air: solid in gas.", "Like dissolves like: polar in polar.", r`$\Delta_{soln}H = \Delta_{L}H + \Delta_{hyd}H$, and $\Delta_{hyd}H$ is negative.`], beakers("Two beakers: a few solute particles, then many.", ["dilute", 3], ["concentrated", 10])),
        q("1edf5925-8bab-47e1-bd11-15e03f70a4cd", { trap: "Carbonated water is a gas in water, not a solid." }),
        q("de4ed92e-5dff-4386-984d-b38d5b9e3959", { trap: "The option “Solid in liquid” turns air into a liquid. Air is the solvent, so the solution is a gas." }),
        q("7c37a6d1-aaa0-449b-ac31-7691ec89942a", after(graph("Solubility against temperature: potassium nitrate keeps rising, sodium sulphate rises up to about 32 °C and then falls.", { from: 0, to: 13, low: 0, high: 10, curves: [{ f: only(0, 9, (t) => 2 + 0.7 * t), says: "KNO₃" }, { f: only(0, 9, (t) => (t < 3.5 ? 1 + 1.6 * t : 6.6 - 0.35 * (t - 3.5))), says: "Na₂SO₄" }], upright: [3.5], across: [[3.5, "32 °C"], [9, "hotter"]] }))),
      ],
      build: [
        ask("Open the bottle", "A soft drink bottle is opened. Why do bubbles come out?", "Pressure falls, so less gas can stay dissolved.", undefined, after(henry("Solubility of a gas rising in a straight line with its pressure.", 1, 4, [[1, "open"], [3, "shut"]]))),
        idea("Henry's law", r`S = K_H\,P`, ["More gas pressure, more gas dissolved.", "Heating a liquid drives the gas out.", r`$\text{NH}_3$ and $\text{CO}_2$ react with water: they do not obey it.`, r`$760$ mm Hg $= 1$ atm.`], henry("A straight line from the origin: double the pressure, double the solubility.", 0.5, 5, [[2, "S"], [4, "2S"]])),
        q("871b02c6-efb3-46f9-aba1-2656a79db1a2", after(henry("The line S = 6.85 × 10⁻⁴ P, with the point at 0.8 atm.", 6.85, 1, [[0.8, "5.48"]])), { trap: r`$6.85 \times 10^{-4}$ is $K_H$ itself, the value at 1 atm.` }),
        q("81daefea-13df-4917-968d-09f55ae98950", after(henry("The line S = 0.16 P, with the point at 0.2 atm.", 0.16, 1, [[0.2, "0.032"]])), { faster: "152 mm is one fifth of 760, so divide K_H by 5." }),
        q("c316feec-336e-4cc4-a020-20050e5e6eec", after(henry("The line for nitrogen: at 1 bar 6.85, at 0.7 bar 4.8.", 6.85, 1.25, [[0.7, "4.8"], [1, "6.85"]], "bar")), { faster: "0.7 × 685 = 479.5, so the answer is 4.795. No need to find K_H." }),
      ],
      exam: [
        idea("Partial pressure", r`P_i = x_i\,P_{\text{total}}`, [r`$x_i = \dfrac{n_i}{n_{\text{total}}}$, always from moles.`, "Change grams to moles first.", "All the mole fractions add to 1."], balls(["gas A", 2], ["gas B", 8])),
        q("91ae6182-9aa2-42ef-aa44-89711f48ab59", after(henry("The line S = 0.081 P with the point at 0.346 bar.", 0.081, 0.5, [[0.346, "0.028"]], "bar")), { faster: "0.08 × 0.346 is just under 0.028, so K_H is a little over 0.08." }),
        q("8a3de0b7-60b3-492d-86b1-21b792cd9baf", after(beakers("Gas particles in water: a few for nitrogen, many for ammonia.", ["N₂: few", 3], ["NH₃: many", 12]))),
        challenge("f5631738-2d50-47d2-9219-f57c7d631be8", after(balls(["O₂ mol", 2], ["Ne mol", 8])), { trap: "20 bar is the share of neon. The question asks for dioxygen." }),
      ],
      close: [
        wrong("Grams in a mole fraction", r`$x = \dfrac{64}{64 + 160}$`, r`$x = \dfrac{2}{2 + 8} = 0.2$`, columns(["25 bar", [[5, "O₂ 5"], [20, "Ne 20"]]])),
        recap("Solute in solvent; the solvent gives the state.", r`Gas: $S = K_H P$. Heat drives gas out.`, r`Above about $32\,^\circ\text{C}$, $\text{Na}_2\text{SO}_4$ dissolves less on heating.`, r`$P_i = x_i P$.`),
        ...homework("2cce7f8a-df5e-4be7-aab2-7e15faf9ff31", "f0288b59-7132-4262-9a75-dee4f00feb07", "098d0e89-b40e-4c8a-a126-6ea1b1d2a0bc", "bd36019c-7f70-4fcd-93cd-ed2077ead2b9", "546bd48f-c4a2-4338-9639-d101d89b60d5", "ffce4912-6fcc-4c6a-8f6b-ffc1e040fe61"),
      ],
    },
    {
      title: "Vapour pressure and Raoult's law",
      goal: "Find the vapour pressure of a mixture or a solution, and tell how a mixture deviates.",
      recall: [
        ask("Mole fraction", "2 mol A and 3 mol B are mixed. What is the mole fraction of A?", "2 / 5 = 0.4.", undefined, balls(["A", 2], ["B", 3])),
        ask("Water in moles", "How many moles are in 36 g of water?", "36 / 18 = 2 mol.", undefined, after(balls(["H₂O, 18 g each", 2]))),
      ],
      basic: [
        ask("Two volatile liquids", "Pure A has a vapour pressure of 420 mm, pure B 610 mm. Equal moles are mixed. Total pressure of this ideal mixture?", "515 mm, halfway between.", undefined, after(raoult("Total pressure falls on a straight line between 420 and 610.", 420, 610, 0.5, "515"))),
        idea("Raoult's law", r`P = x_A P_A^\circ + x_B P_B^\circ`, ["Each liquid pushes by its share of moles.", r`$x_A + x_B = 1$.`, "Ideal mix: total lies between the two pure values.", "Put each x with its own liquid."], raoult("Two dashed partial pressures and their sum, a straight line.", 400, 600)),
        q("6e791d4b-357e-406f-a6ba-513e1085f0bd", after(raoult("The line from 420 to 610 with the point at x of B = 0.6.", 420, 610, 0.6, "534")), { faster: "Start at 420 and go 3/5 of the gap 190: 420 + 114." }),
        q("76508790-afc8-4f76-bdf1-7288e0cb8c46", after(raoult("The line from 400 to 900 with the point at x of B = 0.4, total 600.", 400, 900, 0.4, "600")), { faster: "B gives 0.4 × 900 = 360. The other 240 comes from 0.6 of A." }),
      ],
      build: [
        ask("Add sugar", "Sugar is dissolved in water. Does the vapour pressure rise or fall?", "It falls: fewer water particles are at the surface.", undefined, after(beakers("Pure water, then water with sugar particles among it.", ["water", 0], ["sugar water", 6]))),
        idea("Relative lowering", r`\frac{P^\circ - P}{P^\circ} = x_2 = \frac{n_2}{n_1 + n_2}`, [r`The solute does not evaporate: $P = x_1 P^\circ$.`, "Lowering divided by the PURE pressure.", r`Dilute: $x_2 \approx n_2 / n_1$.`], columns(["pure", [[30, "P°"]]], ["solution", [[24, "P"], [6, "lowering"]]])),
        q("8b1d4aa8-a8fd-4175-982a-909f6035ecb8", after(columns(["pure", [[32, "32"]]], ["solution", [[30, "30"], [2, "2"]]])), { trap: "0.9375 is 30/32, the mole fraction of the SOLVENT." }),
        q("09613c54-d810-43a1-9f34-b51c01860dd0", after(columns(["x₂ = 0.2", [[10, "10 mm"]]], ["x₂ = 0.4", [[20, "20 mm"]]])), { faster: "Lowering is proportional to x₂: double one, double the other." }),
        q("4c71947d-2050-4693-8b1a-4c295ca846ce", after(balls(["water", 9], ["solute", 1])), { faster: "0.9 mol water out of 1 mol: take 90% of 24." }),
      ],
      exam: [
        q("c4d17c38-0325-4ad5-88b7-b8279b9b6b1d", after(columns(["water", [[11.11, "11.1 mol"]]], ["solute", [[0.222, "0.22 mol"]]])), { faster: "Dilute: solute moles ≈ 0.02 × (200/18) = 0.222, and 20 / 0.222 = 90." }),
        idea("Ideal or not", undefined, [r`Ideal: obeys Raoult, $\Delta H_{mix} = 0$, $\Delta V_{mix} = 0$.`, "Benzene + toluene is ideal.", "Positive: ethanol + acetone, CS₂ + acetone.", "Negative: chloroform + acetone, phenol + aniline."], graph("Total pressure against composition: the ideal straight line, a curve above it and a curve below it.", { from: 0, to: 1, low: 0, high: 10, curves: [{ f: (x) => 4 + 3 * x }, { f: (x) => 4 + 3 * x + 8 * x * (1 - x), dashed: true }, { f: (x) => 4 + 3 * x - 11 * x * (1 - x), dashed: true }], dots: [[0.5, 5.5, "ideal"], [0.5, 7.5, "positive"], [0.5, 2.75, "negative"]], across: [[1, "x"]] })),
        q("167711f4-aad9-42ca-9e94-bd26bf49e9fd", { trap: "Chloroform and acetone attract each other, so that pair is negative." }),
        q("19164458-c248-49fb-b51f-45193123d85c"),
        challenge("10a02372-f5d4-4800-b6e4-8f3a4ac8ef33", after(raoult("The line from 400 to 575, total 500 reached at x of B = 0.57.", 400, 575, 4 / 7, "500")), { faster: "500 is 100 above 400 on a gap of 175, so x(B) = 100/175.", trap: "0.43 is the mole fraction of A." }),
      ],
      close: [
        wrong("Swapping the shares", r`$x_B = 0.4$, so $P = 0.4P_A^\circ + 0.6P_B^\circ$`, r`$P = 0.6P_A^\circ + 0.4P_B^\circ$`, columns(["A: 0.6 of 400", [[240, "240"]]], ["B: 0.4 of 900", [[360, "360"]]], ["total", [[240, "240"], [360, "360"]]])),
        recap("Two liquids: shares of their pure pressures.", r`Non volatile solute: $P = x_1 P^\circ$.`, "Relative lowering = mole fraction of solute.", "Positive deviation: pressure above Raoult. Negative: below."),
        ...homework("19d1c81b-c534-4f4e-a769-208f3e966cd4", "6587b37c-5ae3-42a2-9c16-8f9dec84b590", "c0d70039-4e93-4f7d-a6ec-42f258c1f1df", "310f7aca-68fa-4135-b698-24f92c88cd4d", "91c76a2a-3a2d-4b07-a73f-7d04ad118661", "ddc43cf3-9ef9-44ef-8764-758278dba286"),
      ],
    },
    {
      title: "Boiling point and freezing point",
      goal: "Use ΔT = K·m to find molality, constants, masses and molar masses.",
      recall: [
        ask("Molality", "0.2 mol of solute is in 0.5 kg of solvent. Molality?", "0.2 / 0.5 = 0.4 mol/kg.", undefined, beakers("A beaker of solvent with a few solute particles.", ["0.5 kg solvent", 4])),
        ask("Which way?", "Salt is spread on ice. Does the ice melt at a higher or lower temperature?", "Lower. A solute lowers the freezing point.", undefined, after(numberLine(-4, 2, [0, "pure: 0"], [-2, "salty"]))),
      ],
      basic: [
        ask("Lower pressure", "A solution has a lower vapour pressure than water. Will it boil at 100 °C?", "No. It must be hotter to reach 1 atm.", undefined, after(curves())),
        idea("Two shifts", r`\Delta T_b = K_b\,m \qquad \Delta T_f = K_f\,m`, [r`Non volatile solute: boiling goes UP, $T_b = T_b^\circ + \Delta T_b$.`, r`Freezing goes DOWN: $T_f = T_f^\circ - \Delta T_f$.`, r`$m$ is moles per kg of solvent.`, r`A difference of $1\,^\circ\text{C}$ is $1$ K.`], numberLine(-45, 145, [-35, "Tf"], [0, "0 °C"], [100, "100 °C"], [122, "Tb"])),
        q("53b66545-060f-4a84-b0c1-ae3c3e7f0d56", after(columns(["1 molal", [[3.5, "3.5 K"]]], ["0.5 molal", [[1.75, "1.75 K"]]])), { faster: "1.75 is half of 3.5, so m is 0.50." }),
        q("7235625d-1960-41ad-bb1c-71c265aff0b9", after(numberLine(-2, 1, [0, "water"], [-0.95, "−0.95"])), { faster: "0.95 / 1.86 is just over half." }),
        q("1903c731-0b60-4acb-ab70-f0ee8ec154df", after(numberLine(-0.15, 0.05, [0, "0 °C"], [-0.093, "−0.093"])), { trap: r`$0.093$ is $\Delta T_f$. The freezing POINT is below zero.` }),
      ],
      build: [
        ask("Grams to molality", "15 g urea (M = 60) is in 1000 g water. Molality?", "0.25 mol in 1 kg: 0.25 mol/kg.", undefined, after(beakers("A kilogram of water with a few urea particles.", ["1 kg water", 3]))),
        idea("From grams", r`m = \frac{1000\,W_2}{M_2\,W_1}`, [r`$W_2$ = solute in g, $W_1$ = solvent in g.`, r`$M_2$ = molar mass of the solute.`, "Water: 1 mL weighs 1 g. Other solvents need the density."], columns(["solute", [[1, "W₂ g"]]], ["solvent", [[5, "W₁ g"]]])),
        q("8b5dcea7-73f7-4f98-b7c2-f75f5ee1dd62", after(columns(["1 molal", [[0.52, "0.52 K"]]], ["0.25 molal", [[0.13, "0.13"]]])), { faster: "Quarter of 0.52 is 0.13." }),
        q("bf5bc472-17c6-4b60-8254-924a306b0a1f", after(numberLine(99.8, 101, [100, "100"], [100.16, "0.1 m"], [100.8, "0.5 m"])), { trap: "500.80 multiplies the whole boiling point by 5. Only the RISE grows 5 times." }),
      ],
      exam: [
        q("858788a4-a08a-4a58-8aef-8cd8fdfde846"),
        idea("Molar mass", r`M_2 = \frac{1000\,K\,W_2}{\Delta T\,W_1}`, [r`$K$ and $W_2$ on top.`, r`$\Delta T$ and $W_1$ below.`, "Use Kb for boiling, Kf for freezing."]),
        q("e8533030-bb7a-4147-a802-169adfb197b7", { trap: r`Option A only swaps $W_1$ and $W_2$. The solute mass $W_2$ goes on top.` }),
        q("cbcb2f65-4afa-4281-9b3b-6732b7355324", after(numberLine(117, 121, [118, "118"], [119.6, "119.6"])), { faster: "m = 1.6 / 3.2 = 0.5. Per kg there is 100 g solute, so M = 200." }),
        challenge("06da5675-5bfd-4a2b-b35f-38cfde7ba396", after(numberLine(4.8, 5.7, [5.03, "5.03"], [5.51, "5.51"])), { trap: "Taking 50 mL of benzene as 50 g gives 137. Its mass is 50 × 0.879 g." }),
      ],
      close: [
        wrong("Grams for kilograms", r`$m = \dfrac{0.25}{1000}$ mol/kg`, r`$1000$ g $= 1$ kg, so $m = \dfrac{0.25}{1}$`, beakers("1000 g of water is 1 kg of solvent, holding the urea.", ["1000 g = 1 kg water", 3])),
        recap("Boiling up, freezing down.", r`$\Delta T = K m$.`, "Solvent in kg.", r`$M_2 = \dfrac{1000 K W_2}{\Delta T W_1}$.`),
        ...homework("42301fee-8223-4468-9aa1-8b4f766b69b9", "9ab48c12-4b72-4d40-b32a-ee27b7134cb5", "ac29feb4-aa61-403c-bd83-08f896948ca1", "b3ac2cb0-b247-436c-910a-4ce72436bb17", "ae315fa6-4611-40de-bd21-5bc5efef87a8", "4aa0e694-dd5f-4ffe-8072-441d9a76b0a8", "d9821f96-1235-4cc7-a9cf-2d695225bb06"),
      ],
    },
    {
      title: "Osmotic pressure",
      goal: "Use π = CRT for pressure, molar mass and isotonic solutions.",
      recall: [
        ask("Molarity", "0.025 mol in 100 mL. What is the molarity?", "0.025 / 0.1 = 0.25 M.", undefined, beakers("A small beaker with a few solute particles.", ["100 mL", 5])),
        ask("Which changes?", "Molarity or molality: which one changes with temperature?", "Molarity. The volume grows on heating.", undefined, after(columns(["cold", [[10, "V"]]], ["warm", [[11.5, "bigger V"]]]))),
      ],
      basic: [
        ask("Which way?", "Pure water and sugar water are divided by a membrane that only water can cross. Which way does water go?", "Into the sugar solution.", undefined, after(membrane("Water moves through the membrane into the side with sugar.", ["water", 0], ["sugar water", 7]))),
        idea("Osmotic pressure", r`\pi = CRT = \frac{n}{V}RT`, ["π is the push needed to stop the water.", r`$V$ in $\text{dm}^3$, $T$ in kelvin.`, r`$R = 0.0821\ \text{dm}^3\,\text{atm K}^{-1}\text{mol}^{-1}$.`, r`At 300 K, $RT$ is about 24.6.`], membrane("Water moves into the more crowded side.", ["dilute", 3], ["concentrated", 9])),
        q("4e5dab08-010c-42ac-9770-c8cf5d995ffd", { trap: "Boiling point is the solvent's own property. Its ELEVATION is colligative." }),
        q("004d38b4-7ca6-4950-a117-5ffc9b8e4815", after(columns(["0.5 M", [[1, "x"]]], ["1 M", [[2, "2x"]]]))),
        q("56d46ebd-2d80-4ae3-865a-624ddfb05388", after(graph("Osmotic pressure rising in a straight line with molarity, 12.32 atm at 0.5 M.", { from: 0, to: 0.6, low: 0, high: 16, curves: [{ f: (c) => 0.0821 * 300 * c, says: "π" }], dots: [[0.5, 12.315, "12.32"]], across: [[0.5, "0.5 M"]] })), { faster: "0.1 M at 300 K gives about 2.46 atm. Take 5 times." }),
      ],
      build: [
        ask("Make it colder", "π at 300 K is 6 atm. At 150 K, with the same C?", "3 atm. π is proportional to T in kelvin.", undefined, after(columns(["150 K", [[3, "3 atm"]]], ["300 K", [[6, "6 atm"]]]))),
        idea("Mass in place of moles", r`M = \frac{W\,RT}{\pi V}`, [r`$n = W/M$ inside $\pi V = nRT$.`, "Solve for whichever letter is asked.", "Proteins and polymers: π gives the best M."], membrane("A solution with large molecules draws water in.", ["water", 0], ["polymer", 3])),
        q("e1906aed-cc1b-4671-af8b-05dc5199431c", { faster: "0.25 M × about 24.6 = 6.15." }),
        q("6b663c38-bb8d-4073-ac36-3b7d7b54db56", after(graph("Osmotic pressure of a 0.05 M solution rising with temperature, 1.5 atm at 365 K.", { from: 0, to: 420, low: 0, high: 2, curves: [{ f: (t) => 0.05 * 0.0821 * t, says: "π" }], dots: [[365.4, 1.5, "1.5"]], across: [[365.4, "365 K"]] }))),
        q("922eb7e6-fa5e-4aee-ac8d-db1ea426e170", after(beakers("4 g of solute in 1 dm³ of water.", ["4 g in 1 dm³", 4])), { faster: "4 g per dm³ gives 2 atm, so 2 g per atm. M = 2 × 24.6." }),
      ],
      exam: [
        idea("Isotonic", r`\pi_1 = \pi_2 \Rightarrow C_1 = C_2`, ["Same π, same T: same moles per litre.", "Hypertonic: the one with the higher π.", "Equal grams does NOT mean equal moles.", "This holds for non-electrolytes."], membrane("Equal numbers of particles on both sides: no net flow.", ["urea", 5], ["sucrose", 5])),
        q("cc74cd9d-f0c1-4f83-8aa2-8170c20c1867", after(membrane("6 g per litre of urea and 18 g per litre of glucose: no net flow.", ["6 g/L urea", 4], ["18 g/L glucose", 4])), { faster: "Glucose is 3 times heavier than urea, so it needs 3 times the grams.", trap: "6 g and 6 g are equal masses, not equal moles." }),
        q("abb0048c-5e92-4bca-8f22-11fa472e6421", after(membrane("10 g per litre of urea balances 50 g per litre of the solute.", ["10 g urea", 4], ["50 g solute", 4])), { faster: "5% is 50 g per dm³, 5 times the urea grams. So M = 5 × 60." }),
        challenge("81d209af-6a91-46e5-9c72-280584eff14c", after(columns(["1 L", [[1.5, "1.5"]]], ["mix, 3 L", [[2.17, "2.17"]]], ["2 L", [[2.5, "2.5"]]])), { faster: "A mixture lies between 1.5 and 2.5. Only one option does." }),
      ],
      close: [
        wrong("Millilitres in V", r`$\pi = \dfrac{0.025 \times 0.082 \times 300}{100}$`, r`$100$ mL $= 0.1\ \text{dm}^3$`, beakers("A 0.1 dm³ solution.", ["0.1 dm³", 5])),
        recap(r`$\pi = CRT$.`, r`$M = \dfrac{WRT}{\pi V}$.`, "Isotonic non electrolytes: equal molarity.", "Colligative: counts particles only."),
        ...homework("63075661-14fc-48ae-b2ee-6d63facbcdbb", "514ed104-b3b2-4827-b518-1ef3255b6148", "1f688d7a-7d6c-457d-bbe3-5196f26a88e6", "699081b5-e1b2-439d-b478-78e4206a7ad8", "9522454c-4ea4-4a3a-95de-b8f56ae17438", "ac41a819-7b8b-4902-a6cb-912892b7c916"),
      ],
    },
    {
      title: "Van't Hoff factor",
      goal: "Count the particles, rank solutions, and find i and the degree of dissociation.",
      recall: [
        ask("Count the ions", r`How many ions does one $\text{CaCl}_2$ give in water?`, "3: one Ca²⁺ and two Cl⁻.", undefined, after(balls(["Ca²⁺", 1], ["Cl⁻", 2]))),
        ask("Colligative", "What does a colligative property depend on?", "Only on the number of solute particles.", undefined, after(beakers("Two solutions with different numbers of particles.", ["fewer", 4], ["more", 9]))),
      ],
      basic: [
        ask("Which freezes lower?", "0.1 m NaCl or 0.1 m sugar?", "NaCl. It gives two particles, so double the lowering.", undefined, after(im(["sugar", 0.1], ["NaCl", 0.2]))),
        idea("The factor i", r`\Delta T_b = i K_b m \quad \Delta T_f = i K_f m \quad \pi = iCRT`, ["Non-electrolyte: i = 1.", "Fully split: KCl, MgSO₄, AlPO₄ give 2.", r`$\text{CaCl}_2$, $\text{Na}_2\text{SO}_4$: 3. $\text{AlCl}_3$: 4. $\text{Al}_2(\text{SO}_4)_3$: 5.`, "Rank solutions by i × m."], balls(["KCl", 2], ["CaCl₂", 3], ["AlCl₃", 4], ["Al₂(SO₄)₃", 5])),
        q("05507557-8258-450a-a87f-a0adef2c6eac", after(balls(["urea", 1], ["Al₂(SO₄)₃", 5])), { faster: "2 Al³⁺ and 3 SO₄²⁻: five times the particles." }),
        q("3b2e043c-5766-4256-be04-b6ffc4aaf8bd", after(balls(["KCl", 2], ["NaCl", 2], ["AlCl₃", 4], ["BaCl₂", 3]))),
        q("cb5db09f-a604-4b96-aa28-e93c25a89cb5", after(im(["NaCl", 0.2], ["MgSO₄", 0.1], ["AlPO₄", 0.16], ["Al₂(SO₄)₃", 0.3])), { trap: "Lowest depression means smallest i × m. D has the lowest freezing POINT, the opposite." }),
      ],
      build: [
        ask("Find i", "Expected fall is 0.2 K. The measured fall is 0.38 K. What is i?", "0.38 / 0.2 = 1.9.", undefined, after(columns(["expected", [[0.2, "0.2 K"]]], ["measured", [[0.38, "0.38 K"]]]))),
        idea("i and dissociation", r`i = \frac{\text{observed}}{\text{calculated}} \qquad \alpha = \frac{i - 1}{n - 1}`, ["n = ions from one formula unit.", "α = 0 means none split, α = 1 means all.", "Observed molar mass = true M / i."], graph("i rising in a straight line from 1 to n as dissociation goes from 0 to 1, drawn for n = 3.", { from: -0.2, to: 1.1, low: 0, high: 3.4, curves: [{ f: only(0, 1, (a) => 1 + 2 * a), says: "i" }], up: [[1, "1"], [3, "n = 3"]], across: [[1, "α = 1"]] })),
        q("dee73012-5967-4ffd-884b-59309558a035", after(columns(["Kf × m", [[0.372, "0.372"]]], ["observed", [[0.68, "0.680"]]]))),
        q("c8d22d60-a1b0-4983-940a-670cafd969a4", after(columns(["urea", [[0.27, "0.27 atm"]]], ["CaCl₂", [[0.65, "0.65 atm"]]])), { faster: "Same concentration: i is just 0.65 / 0.27." }),
        q("c60c1315-a54b-45e8-9384-88e92311d074", after(columns(["calculated", [[0.0372, "0.037"]]], ["observed", [[0.046, "0.046"]]])), { faster: "n = 2, so α is just i − 1. With i about 1.24, only 23.6% fits." }),
      ],
      exam: [
        q("628a2a7f-b001-47d7-831b-1bf3db8189d5", after(numberLine(1, 3, [1, "α = 0"], [2.47, "2.47"], [3, "α = 1"])), { faster: "2.47 is about three quarters of the way from 1 to 3." }),
        q("1f667485-7118-4491-9fbc-b407da47e637", after(balls(["KCl", 2], ["BaCl₂", 3], ["AlCl₃", 4], ["Al₂(SO₄)₃", 5]))),
        q("a7d26aac-6cc7-41f2-98d8-1102ffc8ba97", after(balls(["K⁺", 3], ["[Fe(CN)₆]³⁻", 1])), { trap: "K₃ here gives 4 ions, not the 5 of K₄[Fe(CN)₆]. Divide i − 1 by 3." }),
        challenge("2cefaddd-9d93-493c-a48a-7e206cdcc3eb", after(balls(["KCl", 10], ["ions at α = 0.9", 19])), { trap: "7.45 g comes from taking 100 g of water as 1 kg." }),
      ],
      close: [
        wrong("Forgetting i", r`$\Delta T_f = K_f m$ for $\text{CaCl}_2$`, r`$\Delta T_f = i K_f m$, with $i = 3$ if fully split.`, im(["i = 1", 0.1], ["i = 3", 0.3])),
        recap("Write i before you calculate.", "Rank by i × m.", r`$\alpha = \dfrac{i - 1}{n - 1}$.`, "Bigger i × m: lower freezing point, higher boiling point."),
        ...homework("6e090aa6-910a-4516-9249-7292152abc84", "e3285f48-8b40-4ddc-aab3-6a24606554f3", "d22e4f6b-4944-4a9c-b2b8-3ea470698b5c", "8d208c71-eb3e-4882-b7e8-b63647858909", "724de2b4-692c-40bf-a4f3-0cd248709f2b", "91ab61aa-fe38-455a-9a1e-eb0ecb84c3f9"),
      ],
    },
  ]
);
