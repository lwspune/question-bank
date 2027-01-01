import { electrolyticCell, galvanicCell, particles, potentialLadder, reactionChain } from "../chemistryFigures";
import { box, circle, columns, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = [number, number];

/** An arrow with its two head strokes. */
const arrow = (from: Pt, to: Pt, ink = 1, step?: number): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = (turn: number): Shape => line(to, [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)], { ink, step });
  return [line(from, to, { ink, step }), head(0.5), head(-0.5)];
};

/** Solid salt holds its ions in rows; in the melt they are loose. */
const saltStates = () => {
  const ion = (x: number, y: number, plus: boolean, step: number) => circle(x, y, 11, { fill: plus ? "blue" : "orange", step });
  const loose: [number, number, boolean][] = [[345, 75, true], [405, 62, false], [470, 88, true], [370, 120, false], [435, 132, true], [505, 130, false], [340, 165, true], [400, 175, false], [468, 172, true], [505, 62, false], [420, 95, false], [355, 185, false]];
  return figure(
    "Solid sodium chloride: Na⁺ and Cl⁻ held in rows. Melted sodium chloride: the same ions loose and free to move.",
    268,
    poly([[24, 36], [24, 196], [244, 196], [244, 36]], { step: 1 }),
    [0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3, 4, 5].map((col) => ion(79 + col * 22, 119 + row * 22, (row + col) % 2 === 0, 1))),
    words(134, 18, "solid: ions fixed", { bold: true, step: 1 }),
    poly([[316, 36], [316, 196], [536, 196], [536, 36]], { step: 2 }),
    loose.map(([x, y, plus]) => ion(x, y, plus, 2)),
    words(426, 18, "melt: ions move", { bold: true, step: 2 }),
    arrow([256, 118], [304, 118], 0, 2),
    ion(190, 238, true, 1),
    words(208, 238, "Na⁺", { side: "start", step: 1 }),
    ion(320, 238, false, 1),
    words(338, 238, "Cl⁻", { side: "start", step: 1 }),
  );
};

/** Two plates in a solution, the gap l and the plate area a. */
const conductivityCell = (gap: string, area: string, says = "") =>
  figure(
    `A conductivity cell: two plates of area ${area}, ${gap} apart, dipped in the solution.${says ? ` ${says}` : ""}`,
    290,
    box(90, 70, 380, 170, { fill: 0 }),
    poly([[90, 40], [90, 240], [470, 240], [470, 40]]),
    box(90, 40, 380, 30, { fill: "white" }),
    box(170, 90, 22, 120, { fill: "black", step: 1 }),
    box(368, 90, 22, 120, { fill: "black", step: 1 }),
    line([181, 90], [181, 20]),
    line([379, 90], [379, 20]),
    arrow([196, 150], [364, 150], 1, 2),
    arrow([364, 150], [196, 150], 1, 2),
    words(280, 126, gap, { bold: true, step: 2 }),
    words(280, 184, area, { step: 3 }),
    says ? words(280, 270, says, { bold: true, step: 4 }) : [],
  );

/** The same cell with what was measured written between the plates (no length arrow). */
const measuredCell = (top: string, bottom: string, says = "") =>
  figure(
    `A conductivity cell in a solution: ${top}, ${bottom}.${says ? ` ${says}` : ""}`,
    290,
    box(90, 70, 380, 170, { fill: 0 }),
    poly([[90, 40], [90, 240], [470, 240], [470, 40]]),
    box(90, 40, 380, 30, { fill: "white" }),
    box(170, 90, 22, 120, { fill: "black" }),
    box(368, 90, 22, 120, { fill: "black" }),
    line([181, 90], [181, 20]),
    line([379, 90], [379, 20]),
    words(280, 126, top, { bold: true, step: 1 }),
    words(280, 176, bottom, { bold: true, step: 2 }),
    says ? words(280, 270, says, { bold: true, step: 3 }) : [],
  );

/** A dry cell cut open: zinc can, paste, carbon rod. */
const dryCell = () =>
  figure(
    "A dry cell cut open: a zinc can as anode, a paste of NH₄Cl and ZnCl₂, MnO₂ round a carbon rod as cathode.",
    300,
    box(150, 50, 160, 230, { fill: "black" }),
    box(164, 60, 132, 206, { fill: "white" }),
    box(178, 74, 104, 180, { fill: 1, step: 2 }),
    box(214, 26, 32, 214, { fill: "black", step: 3 }),
    words(340, 40, "carbon rod (+)", { side: "start", bold: true, step: 3 }),
    line([246, 40], [334, 40], { step: 3 }),
    words(340, 120, "MnO₂ paste", { side: "start", step: 2 }),
    line([264, 120], [334, 120], { step: 2 }),
    words(340, 190, "NH₄Cl + ZnCl₂", { side: "start", step: 1 }),
    line([288, 190], [334, 190], { step: 1 }),
    words(340, 262, "zinc can (−)", { side: "start", bold: true }),
    line([304, 262], [334, 262]),
  );

/** The two plates of a lead accumulator in acid, on discharge or on charge. */
const leadCell = (way: "discharge" | "charge") => {
  const out = way === "discharge";
  return figure(
    out
      ? "A lead accumulator giving current: Pb and PbO₂ plates both turn into PbSO₄ and the acid is used up."
      : "A lead accumulator being recharged: PbSO₄ goes back to Pb on one plate and PbO₂ on the other, and the acid comes back.",
    300,
    box(60, 90, 440, 140, { fill: 0 }),
    poly([[60, 60], [60, 230], [500, 230], [500, 60]]),
    box(60, 60, 440, 30, { fill: "white" }),
    box(140, 66, 40, 150, { fill: "black" }),
    box(380, 66, 40, 150, { fill: "orange" }),
    words(160, 34, out ? "Pb (−)" : "PbSO₄ (−)", { bold: true }),
    words(400, 34, out ? "PbO₂ (+)" : "PbSO₄ (+)", { bold: true }),
    words(280, 150, "H₂SO₄", { bold: true }),
    arrow(out ? [280, 170] : [280, 214], out ? [280, 214] : [280, 170], 1, 1),
    words(160, 260, out ? "→ PbSO₄" : "→ Pb", { bold: true, step: 2 }),
    words(400, 260, out ? "→ PbSO₄" : "→ PbO₂", { bold: true, step: 2 }),
    words(280, 288, out ? "acid is used up" : "acid comes back", { step: 3 }),
  );
};

/** The hydrogen and oxygen fuel cell. */
const fuelCell = () =>
  figure(
    "A fuel cell: hydrogen comes in at one porous carbon electrode, oxygen at the other, hot KOH between them, water is made.",
    290,
    box(170, 70, 220, 160, { fill: 0 }),
    box(150, 60, 34, 180, { fill: "black" }),
    box(376, 60, 34, 180, { fill: "black" }),
    words(280, 150, "hot KOH", { bold: true }),
    arrow([40, 110], [146, 110], 0, 1),
    words(70, 82, "H₂ in", { bold: true, step: 1 }),
    arrow([520, 110], [414, 110], 1, 2),
    words(492, 82, "O₂ in", { bold: true, step: 2 }),
    words(167, 270, "anode (−)", { bold: true }),
    words(393, 270, "cathode (+)", { bold: true }),
    arrow([186, 40], [374, 40], 1, 3),
    words(280, 18, "e⁻", { bold: true, step: 3 }),
    line([167, 60], [167, 40], { step: 3 }),
    line([167, 40], [186, 40], { step: 3 }),
    line([374, 40], [393, 40], { step: 3 }),
    line([393, 40], [393, 60], { step: 3 }),
    words(280, 204, "makes H₂O", { step: 4 }),
  );

/** Λ against the square root of c: a strong and a weak electrolyte. */
const lambdaGraph = (weak = true) =>
  graph("Molar conductivity against square root of concentration: a strong electrolyte falls in a straight line, a weak one shoots up near zero.", {
    from: 0,
    to: 1.3,
    low: 0,
    high: 10,
    curves: [
      { f: (x) => (x > 1 ? NaN : 8 - 2.4 * x), says: "strong" },
      ...(weak ? [{ f: (x: number) => (x < 0.062 || x > 1 ? NaN : 0.62 / x), says: "weak" }] : []),
    ],
    dots: [[0, 8, ""]],
    across: [[1.2, "√c"]],
    up: [[8, "Λ₀"]],
  });

/** From current and time to mass, one arrow at a time. */
const road = () => reactionChain("I × t = Q", ["÷ 96500", "", "mol of e⁻"], ["÷ n", "", "mol of metal"], ["× M", "", "mass"]);

export const CET_CHEMISTRY_ELECTROCHEMISTRY = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Electrochemistry", slug: "cet-chemistry-electrochemistry" },
  [
    {
      title: "Conductance and the cell constant",
      goal: "Name the units, and get conductivity or cell constant from a resistance.",
      recall: [
        ask("Ohm's law", r`A wire has $V = 10$ V and $I = 2$ A. What is $R$?`, r`$R = 5\ \Omega$.`),
      ],
      basic: [
        ask("Who carries the current?", "Dry salt and melted salt. Which one lets current pass?", "Melted salt. Its ions can move.", undefined, after(saltStates())),
        idea("Conductance and conductivity", r`G = \frac1R, \qquad \kappa = \frac1\rho`, [r`$G$: siemens, $\text{S} = \Omega^{-1} = \text{A V}^{-1}$.`, r`$\kappa$: $\text{S cm}^{-1}$, in SI $\text{S m}^{-1}$.`, r`More free ions, better conductor. Strong acids and salts ionise fully.`], particles(["weak: few ions", [["ions", 2], ["molecules", 8]]], ["strong: all ions", [["ions", 18]]])),
        q("d6e96722-b65a-4299-b021-c7f94d253b71", after(particles(["CH₃COOH", [["ions", 2], ["molecules", 7]]], ["HCl", [["ions", 16]]])), { trap: "Acids are not all alike. Acetic acid is weak, so it gives few ions." }),
        q("2377ca13-5e37-45df-bb8b-8093b1d3ce6f", { trap: "Crystalline NaCl has ions too, but they cannot move." }),
        q("9af22b02-ec03-486d-b375-3d17912d5fc6", { faster: "Ohm is the unit of resistance, the opposite of conductance. Pick it at once." }),
      ],
      build: [
        ask("Move the plates apart", "Two plates in a solution are moved farther apart. Does the resistance rise or fall?", "It rises. The current has a longer way to go.", undefined, after(conductivityCell("l", "area a", "R grows with l"))),
        idea("The cell constant", r`\frac{l}{a} = \kappa R, \qquad \kappa = \frac{l/a}{R}`, [r`$l/a$ has the unit $\text{cm}^{-1}$.`, "Find it with KCl of known κ (1 M, 0.1 M or 0.01 M, not saturated).", "Then the same cell gives κ of any solution."], conductivityCell("l", "area a", "cell constant = l ÷ a")),
        q("0eb3942d-1262-4ea8-9901-41f6e6e740ff", conductivityCell("0.92 cm", "area 1.2 cm²"), { trap: "1.304 is a ÷ l. Length goes on top." }),
        q("4466afde-7dd7-4acd-a915-b6126d92e22b", measuredCell("R = 600 Ω", "κ = 0.0015"), { faster: r`Multiply: $15 \times 6 = 90$, so 0.90. With $\kappa$ and $R$ given, never divide.` }),
        q("695bf56c-6e4a-4af8-bafd-eecf7689b8b0", after(reactionChain("l/a = 0.33", ["÷ 30 Ω", "", "κ = ?"]))),
      ],
      exam: [
        idea("One relation, three questions", r`\kappa = \frac{1}{R}\times\frac{l}{a} = G\times\frac{l}{a}`, [r`Asked $\kappa$: divide $l/a$ by $R$.`, r`Asked $l/a$: multiply $\kappa$ by $R$.`, r`Asked $R$: divide $l/a$ by $\kappa$.`], reactionChain("κ", ["× R", "", "l/a"], ["÷ R", "", "κ"])),
        q("32c46b8d-5938-4020-9483-471d18b2d51a", { trap: r`$a/l$ is upside down. Conductivity needs $l/a$.` }),
        q("5536b695-9444-4fbe-858b-9f91ab497f79", after(reactionChain("l/a = 0.653", ["÷ 6530 Ω", "", "κ = ?"])), { faster: "653 and 6530 are the same digits, so the answer is exactly 10⁻⁴." }),
        challenge("e203725c-072c-4f63-a7dc-a62d256dec48", measuredCell("R = 120 Ω", "κ = 0.0123"), { faster: r`$123 \times 12 = 1476$, so the answer is 1.476.` }),
      ],
      close: [
        wrong("Dividing for the cell constant", r`$l/a = \kappa / R$`, r`$l/a = \kappa R$. Multiply.`, measuredCell("R = 600 Ω", "κ = 0.0015", "l/a = 0.90 cm⁻¹")),
        recap(r`$G = 1/R$, in siemens.`, r`$\kappa$ in $\text{S cm}^{-1}$.`, r`$l/a = \kappa R$.`, "Only free ions carry current in a solution."),
        ...homework("4254c367-abb7-44d7-9579-38bcc3473db3", "3d5d66ef-45ff-484e-9e94-83677abd08c0", "eae01c43-c1bd-4f47-b961-58910f5a6aeb", "14e06374-ab34-48d2-9e8e-6efb0de34908", "2ae94652-0c8d-4619-a57d-06c0f5392a10", "b0818ab7-523f-434b-85b8-a828510892d1"),
      ],
    },
    {
      title: "Molar conductivity",
      goal: "Move between κ, c and Λ, add ions by Kohlrausch, and find how much a weak acid splits.",
      recall: [
        ask("Litres to cm³", r`How many $\text{cm}^3$ hold 1 mole in a 0.1 M solution?`, r`$10\,000\ \text{cm}^3$: 10 L.`, undefined, after(columns(["1 M", [[1, "1 L"]]], ["0.5 M", [[2, "2 L"]]], ["0.1 M", [[10, "10 L"]]]))),
      ],
      basic: [
        ask("Per mole", r`$\kappa = 0.002\ \text{S cm}^{-1}$ at $0.02$ M. Find $\kappa \div c$, then multiply by 1000.`, r`$0.002 \div 0.02 = 0.1$. Times 1000 gives $\Lambda = 100$.`, undefined, after(reactionChain("κ = 0.002", ["× 1000", "", "2"], ["÷ 0.02", "", "Λ = 100"]))),
        idea("Molar conductivity", r`\Lambda = \frac{1000\,\kappa}{c}, \qquad \kappa = \frac{\Lambda c}{1000}`, [r`$c$ in $\text{mol L}^{-1}$, $\kappa$ in $\text{S cm}^{-1}$.`, r`$\Lambda$ in $\text{S cm}^2\,\text{mol}^{-1}$.`, "The 1000 turns litres into cm³."], reactionChain("κ", ["× 1000", "", "1000 κ"], ["÷ c", "", "Λ"])),
        q("5d600b3c-419b-449a-92f8-95a8f5038d32", { trap: "Reading 0.0020 M as 0.020 M gives 12.5. Count the zeros." }),
        q("ea3529b2-03b1-4fbf-9f21-4305f87829ac", { faster: r`$410 \times 2 = 820$, so the digits are 82. Only A has them.` }),
        q("43ffb42a-6750-472b-9196-f2ad5708cb04"),
      ],
      build: [
        ask("Add water", "You add water to a salt solution. What happens to the ions in 1 cm³? And to each mole?", "Fewer ions in 1 cm³, so κ falls. Each mole moves more freely, so Λ rises.", undefined, after(particles(["before", [["ions", 24]]], ["diluted", [["ions", 8]]]))),
        idea("Dilution and the graph", r`\Lambda = \Lambda_0 - a\sqrt{c} \quad (\text{strong})`, ["Strong: a straight line. Extend it to the axis to read Λ₀.", "Weak: rises very steeply near zero. Λ₀ cannot be read.", "Dilute: Λ up, κ down."], lambdaGraph()),
        q("97846b3b-5d41-44aa-a539-2ae672a5b640", particles(["concentrated", [["ions", 24]]], ["dilute", [["ions", 8]]]), { trap: "Λ and κ go opposite ways. “Both increase” forgets that 1 cm³ holds fewer ions." }),
        q("dbac8881-83fc-4baf-ba06-ea32520885be", after(lambdaGraph(false)), { faster: "A straight line means strong. Only the sodium salt is strong." }),
      ],
      exam: [
        idea("Kohlrausch's law", r`\Lambda_0 = \nu_+\lambda^0_+ + \nu_-\lambda^0_-`, ["At infinite dilution each ion adds its own share.", r`$\text{A}_2\text{B}_3$ gives 2 of A and 3 of B.`, "From other salts: add two, take away the third."], particles(["one Al₂(SO₄)₃", [["Al³⁺", 2], ["SO₄²⁻", 3]]])),
        q("6d3b2a32-21db-48b3-9239-fbd9c0ae415b", after(particles(["one A₂B₃", [["A³⁺", 2], ["B²⁻", 3]]])), { trap: "The 3 and 2 swapped is the usual slip. The numbers in the formula are the numbers of ions." }),
        q("227fc744-6dae-47d7-ab68-802313901699", after(reactionChain("HCl 4.2", ["+ salt 1.1", "", "5.3"], ["− KCl 1.5", "", "3.8"])), { trap: "2.7 is HCl minus KCl only. Add the salt CH₂ClCOOK as well." }),
        idea("Degree of dissociation", r`\alpha = \frac{\Lambda_c}{\Lambda_0}`, [r`$\alpha$ is below 1. Percent is $100\alpha$.`, r`For a one-proton acid, $[\text{H}^+] = c\,\alpha$.`], columns(["Λc", [[1, "at c"]]], ["Λ₀", [[10, "at zero"]]])),
        q("e420e5cc-3cc1-42b8-a409-98a06f8385fd", after(particles(["25 acid molecules", [["H⁺ made", 1], ["still whole", 24]]]))),
        challenge("5c4ea169-02f0-451b-a484-3234b8614838", { trap: r`$\text{H}_2\text{SO}_4$ and $\text{K}_2\text{SO}_4$ give two H⁺ and two K⁺, so halve their difference.`, faster: "Only z brings the one acetate ion, so the answer has + z once. Only A does." }),
      ],
      close: [
        wrong("Forgetting the 1000", r`$\Lambda = \kappa / c$`, r`$\Lambda = 1000\,\kappa / c$, with $c$ in $\text{mol L}^{-1}$.`, reactionChain("κ", ["× 1000", "", "1000 κ"], ["÷ c", "", "Λ"])),
        recap(r`$\Lambda = 1000\kappa/c$.`, r`Dilution: $\Lambda$ up, $\kappa$ down.`, "Kohlrausch: count the ions.", r`$\alpha = \Lambda_c/\Lambda_0$.`),
        ...homework("f0ca704a-4685-4214-bca9-8696fae57fe9", "07b0be51-9a15-43dc-a26a-a99a229b6130", "1f0c6edc-ea6d-4fae-bdb5-ae890ec41338", "bccb3b07-cfdb-4e29-aef2-888129073b67", "081cdefe-845b-46cf-9063-96b9fb19d58e", "a5b9bbe8-b2f5-494b-bb86-3e97fb0aa2a6"),
      ],
    },
    {
      title: "Electrolysis and Faraday's laws",
      goal: "Say what forms at each electrode, and work out charge, time and mass.",
      recall: [
        ask("Charge", r`$2$ A flows for $10$ s. How many coulombs pass?`, r`$Q = It = 20$ C.`, undefined, after(reactionChain("2 A", ["× 10 s", "", "20 C"]))),
        ask("Which way?", "In electrolysis, where does a positive ion go?", "To the negative electrode, the cathode.", undefined, after(electrolyticCell("M⁺", "X⁻", "M", "X₂"))),
      ],
      basic: [
        ask("Melted salt", "Current goes through molten NaCl. What comes out at each electrode?", "Sodium at the cathode, chlorine at the anode.", undefined, after(electrolyticCell("Na⁺", "Cl⁻", "Na", "Cl₂", "molten NaCl"))),
        idea("Molten and in water", r`\text{anode: } 2\text{Cl}^- \to \text{Cl}_2 + 2e^-`, ["Molten NaCl: cathode gives Na.", r`Water NaCl: water is reduced first, so $\text{H}_2$ and $\text{OH}^-$ at the cathode.`, "Reduction at the cathode, oxidation at the anode.", "The process needs a battery: it is not spontaneous."], electrolyticCell("Na⁺", "Cl⁻", "H₂", "Cl₂", "NaCl in water")),
        q("363aa000-689a-4b5c-9963-8911486a8b73", electrolyticCell("Na⁺", "Cl⁻", "?", "?", "molten NaCl"), { trap: "The Na⁺ equation is right, but it happens at the cathode." }),
        q("2e862ff7-af52-438e-8c35-e96e3a7f81b2", electrolyticCell("Na⁺", "Cl⁻", "?", "Cl₂", "NaCl in water"), { trap: "Na(s) looks right from molten salt. In water, water takes the electrons." }),
        q("66ae3149-b11b-435c-973f-581660a63009", after(reactionChain("Al³⁺", ["+ 3e⁻", "", "Al"])), { trap: "3 is for one mole. Two moles of Al³⁺ need twice that." }),
      ],
      build: [
        ask("Two electrons", r`How many moles of electrons make 1 mole of copper from $\text{Cu}^{2+}$?`, "Two. One mole of electrons is 96500 C, called one faraday.", undefined, after(reactionChain("Cu²⁺", ["+ 2e⁻", "", "Cu"]))),
        idea("Faraday's first law", r`W = \frac{I\,t\,M}{n\,F}, \qquad F = 96500\ \text{C mol}^{-1}`, [r`$Q = It$, with $t$ in seconds.`, r`$n$ is the electrons per ion.`, r`$\text{Cr}_2\text{O}_7^{2-} \to \text{Cr}^{3+}$ takes 6, as there are two Cr.`], road()),
        q("139bd61c-588a-417a-ae2e-ed0ac58d1eb8", after(reactionChain("Mn +7", ["+ 5e⁻", "", "Mn +2"])), { trap: "5 F is for one mole of KMnO₄. There are two." }),
        q("2e76c354-35ea-4508-b665-d94a9ff929dd", after(reactionChain("5.4 g Ag", ["÷ 108", "", "0.05 mol"], ["× 96500", "", "4825 C"], ["÷ 5 A", "", "965 s"]))),
        q("551e7693-5c36-4ac4-9745-ab729aaf6f9a", after(reactionChain("0.8 A, 3600 s", ["÷ 96500", "", "mol of e⁻"], ["÷ 2", "", "mol of Ca"], ["× 40", "", "? g"])), { trap: "Calcium is Ca²⁺. Divide the moles of electrons by 2." }),
      ],
      exam: [
        idea("Cells in series", r`\frac{W_1}{W_2} = \frac{M_1/n_1}{M_2/n_2}`, ["The same charge goes through each cell.", r`$M/n$ is the equivalent mass: Ag 108, Cu 31.75, Zn 32.5, Al 9.`, "Masses are in the ratio of equivalent masses."], columns(["Ag", [[108, "108"]]], ["Zn", [[32.5, "32.5"]]], ["Al", [[9, "9"]]])),
        q("071cba51-81e7-47c6-80e0-fe5857b7b4bb", after(columns(["Zn", [[6.5, "6.5 g"]]], ["Al", [[1.8, "1.8 g"]]])), { faster: r`$6.5/32.5 = 0.2$ equivalents, and $0.2 \times 9 = 1.8$.` }),
        q("c7ffaf5f-f5b1-432c-8ad6-c9b1e3bb951d", after(reactionChain("2 A, 600 s", ["×", "", "1200 C"], ["÷ 96500", "", "? mol e⁻"])), { trap: "Take 10 minutes as 600 s." }),
        challenge("de82d4c5-d24a-41e7-be1f-6e511bd0d228", after(reactionChain("4 A, 2700 s", ["÷ 96500", "", "mol of e⁻"], ["÷ metal mol", "", "charge ?"])), { faster: r`Electrons: $10800/96500 \approx 0.112$. Metal: $\approx 0.028$. The ratio is 4.` }),
      ],
      close: [
        wrong("Using n = 1", r`Any metal: $W = \frac{ItM}{F}$.`, r`Divide by $n$, the ion's charge: $W = \frac{ItM}{nF}$.`, columns(["Ca, n = 1", [[1.2, "1.2 g"]]], ["Ca, n = 2", [[0.6, "0.6 g"]]])),
        recap("Water NaCl: H₂ at the cathode.", r`$Q = It$, 1 F = 96500 C.`, r`Count $n$ from the ion.`, "Series: equivalent masses."),
        ...homework("56148abd-5a3c-4db9-88e7-e4c3ef6d8d80", "d15f8180-ac16-4e10-9aae-1334140b2971", "1c2033c9-e0fd-4522-a38e-cfb90ecbed34", "3c331d6c-8bc3-4e2b-ae2b-78da01239077", "757a63fc-bd14-4bc7-a1ec-89cf4d3a61cb", "031cbcbe-3502-406c-b131-4268aa03f2c3"),
      ],
    },
    {
      title: "Galvanic cells and E°",
      goal: "Write a cell's reactions, find its emf, and see which change can happen by itself.",
      recall: [
        ask("Oxidation", "Zn turns into Zn²⁺. Is it oxidised or reduced?", "Oxidised: it lost two electrons.", undefined, after(reactionChain("Zn", ["− 2e⁻", "", "Zn²⁺"]))),
      ],
      basic: [
        ask("Zinc and copper", "Zinc gives electrons more easily than copper. Which way do electrons go in the wire?", "From zinc to copper.", undefined, after(galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"]))),
        idea("Reading a cell", r`\text{anode}\,|\,\text{ion}\,\|\,\text{ion}\,|\,\text{cathode}`, ["Anode on the left: oxidation, negative.", "Cathode on the right: reduction, positive.", "The salt bridge joins the halves and keeps them neutral.", "Chemical energy becomes electrical energy."], galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"])),
        q("65ec09b1-b84f-4f33-be0e-21c654c15726", after(reactionChain("chemical energy", ["voltaic cell", "", "electrical energy"])), { trap: "In an electrolytic cell the anode is positive. In a voltaic cell it is negative." }),
        q("87b3ba1c-9da1-499d-9881-a0d79e76696b", galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"]), { trap: "The bridge does not add voltage. Its job is to stop charge building up." }),
      ],
      build: [
        ask("Two potentials", r`$E^\circ$: Cu $+0.34$ V, Zn $-0.76$ V. Guess the cell voltage.`, r`$0.34 - (-0.76) = 1.10$ V.`, undefined, after(potentialLadder(["Cu²⁺/Cu", 0.34], ["H⁺/H₂", 0], ["Zn²⁺/Zn", -0.76]))),
        idea("The cell emf", r`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`, ["Use reduction potentials, and subtract.", r`$\text{H}^+/\text{H}_2$ is taken as 0.`, "Balancing numbers never multiply E°."], potentialLadder(["Cu²⁺/Cu", 0.34], ["H⁺/H₂", 0], ["Zn²⁺/Zn", -0.76])),
        q("906ddf20-8520-488b-973c-5389ca6dabc3", after(galvanicCell(["Cd", "Cd²⁺"], ["H₂", "H⁺"])), { faster: "Cd has negative E°, so Cd is the reactant: B or D. Only B balances the charge." }),
        q("ccfc3f91-b223-4eb1-86aa-b06e9e13a5f5", potentialLadder(["Cd²⁺/Cd", -0.403], ["Zn²⁺/Zn", -0.763]), { trap: "1.17 V adds the two. Subtract." }),
        q("d8ba70e2-5734-44f8-b9bb-9ddb941351b6", after(reactionChain("calomel 0.242 V", ["− 1.007 V", "", "Zn: −0.765 V"])), { faster: r`Zn is the anode and lies below: $0.242 - 1.007 = -0.765$.` }),
        q("f2cde51a-5c9a-45f7-a593-8e3de9afc533", potentialLadder(["Ni²⁺/Ni", -0.25], ["Al³⁺/Al", -1.66]), { trap: r`Do not write $3 \times (-0.25) - 2 \times (-1.66)$. E° is not multiplied.` }),
      ],
      exam: [
        idea("The series", r`E^\circ_{\text{cell}} > 0 \iff \text{spontaneous}`, ["Highest E°: strongest oxidising agent, deposits first.", "Lowest E°: strongest reducing agent.", "Reverse an equation: the sign changes. Double it: no change.", "The higher one is the cathode."], potentialLadder(["F₂/F⁻", 2.87], ["Ag⁺/Ag", 0.8], ["Cu²⁺/Cu", 0.34], ["Fe²⁺/Fe", -0.44], ["Al³⁺/Al", -1.66], ["Li⁺/Li", -3.04])),
        q("62534fdc-d9ee-40b1-9ad4-75e78a5f0523", after(reactionChain("Zn²⁺ → Zn: −0.76 V", ["reverse, × 2", "", "2Zn → 2Zn²⁺: +0.76 V"])), { trap: "1.52 doubles the value. Only the sign changes." }),
        q("4b24f2e2-0d89-4dd5-8648-e913e94a4b78", after(potentialLadder(["F₂/F⁻", 2.87], ["Li⁺/Li", -3.04])), { trap: "F⁻ has already taken its electron, so it cannot oxidise anything." }),
        challenge("dd546cdb-830f-4d7e-b6eb-198fd948c82d", potentialLadder(["Ag⁺/Ag", 0.79], ["Cu²⁺/Cu", 0.34], ["Fe²⁺/Fe", -0.44], ["Al³⁺/Al", -1.66]), { faster: "A metal can only push out an ion that lies above it. Ag lies above Fe, so it cannot." }),
      ],
      close: [
        wrong("Multiplying E°", "Twice the equation, twice the E°.", "E° does not depend on the amount. Only reversing flips its sign."),
        recap("Anode left, negative, oxidation.", r`$E^\circ$: cathode minus anode.`, "Positive emf means it goes by itself.", "Salt bridge keeps the halves neutral."),
        ...homework("4c1cf3f0-8522-4576-8f3e-b20b3659bf71", "82395ca4-8da1-4c49-865d-9cd9d272c5df", "a28de855-d0c6-41d7-a9ee-97c666154ede", "cc98f7ae-fd2b-4dee-8b42-d1f36ba8b5d3", "90a38c72-1de2-45de-9cb2-472c49d99546", "7355f221-721c-42c3-a042-0137bf136142"),
      ],
    },
    {
      title: "Nernst equation, ΔG° and K",
      goal: "Correct an electrode or cell potential for concentration, and link E° to ΔG° and K.",
      recall: [
        ask("Logs", r`What are $\log 0.1$, $\log 0.01$ and $\log 1$?`, r`$-1$, $-2$ and $0$.`),
      ],
      basic: [
        ask("Fewer ions", r`Copper stands in a $\text{Cu}^{2+}$ solution. You dilute it. Is reduction of $\text{Cu}^{2+}$ easier or harder?`, "Harder: fewer ions to take electrons. So the reduction potential falls.", undefined, after(particles(["1 M", [["Cu²⁺", 20]]], ["0.1 M", [["Cu²⁺", 2]]]))),
        idea("One electrode", r`E_{\text{red}} = E^\circ_{\text{red}} + \frac{0.0592}{n}\log[\text{M}^{n+}]`, [r`Oxidation potential is $-E_{\text{red}}$.`, r`Ten times dilute, $n = 2$: change is $0.0296$ V.`, r`Ten times dilute, $n = 1$: change is $0.0592$ V.`], columns(["n = 1", [[59.2, "59.2 mV"]]], ["n = 2", [[29.6, "29.6 mV"]]], ["n = 3", [[19.7, "19.7 mV"]]])),
        q("c271fc3b-43b9-4c03-a24f-5ee3f6bef680", { faster: "Cu²⁺: n = 2, one tenfold step: 0.0296 V, and dilution lowers it." }),
        q("81bc3cbf-5a9b-4f26-9b61-cffbcb79c9ae", { trap: "The reaction written is oxidation, so start with +0.76. A 0.70 answer moves the wrong way.", faster: r`Oxidation, and 0.01 M is two tenfold steps below 1 M: $0.76 + 2 \times 0.0296$.` }),
        q("06138203-9305-4e82-822a-44fa4749dd13", { trap: "+0.3104 has the right size and the wrong sign. The reaction is oxidation." }),
      ],
      build: [
        ask("Which side?", r`In $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$, what is $Q$?`, r`$Q = [\text{Zn}^{2+}]/[\text{Cu}^{2+}]$. Solids are left out.`, undefined, after(galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"]))),
        idea("A whole cell", r`E = E^\circ - \frac{0.0592}{n}\log\frac{[\text{products}]}{[\text{reactants}]}`, ["Balance first, to get n and the powers.", r`$\text{Zn} + 2\text{Ag}^+$: $Q = [\text{Zn}^{2+}]/[\text{Ag}^+]^2$.`, "More product ions lower E. More reactant ions raise it."], galvanicCell(["Zn", "Zn²⁺"], ["Ag", "Ag⁺"])),
        q("33bc27ca-72da-4aab-a7ba-6cb4fd91a1af", after(galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"], "1.1 V")), { faster: "Both are 0.1 M, each to the power 1, so Q = 1 and log Q = 0." }),
        q("2072bbbb-7096-4286-94ba-873a2b11ecd8", after(particles(["Zn²⁺ at 1 M", [["Zn²⁺", 20]]], ["at 0.1 M", [["Zn²⁺", 2]]])), { trap: "Zn²⁺ is a product, so less of it raises E. And n = 2." }),
        q("e5a06d30-1a18-420a-931b-7ccf5017bc70", after(reactionChain("[Ag⁺] = 0.1", ["square", "", "0.01"], ["[Zn²⁺] = 1 on top", "", "Q = 100"])), { faster: r`$0.0592 = 0.0296 \times 2$, so $Q = 100$. Only $[\text{Ag}^+] = 0.1$ with $[\text{Zn}^{2+}] = 1$ gives it.` }),
      ],
      exam: [
        idea("ΔG° and K", r`\Delta G^\circ = -nFE^\circ, \qquad E^\circ = \frac{0.0592}{n}\log K`, [r`$\Delta G^\circ$ comes in joules. Divide by 1000 for kJ.`, "Positive E° means negative ΔG°.", r`$\Delta G^\circ$ grows with amount; $E^\circ$ does not.`], reactionChain("E°", ["× −nF", "", "ΔG°"])),
        q("e4f46c1c-c875-47d4-81a4-382ccb11ea64", after(reactionChain("E° = 0.5 V", ["× −2F", "", "−96.5 kJ"])), { faster: r`$2 \times 96500 = 193$ kJ per volt. Half of it is 96.5.` }),
        q("c1cb9cd7-74a7-446d-a85e-0a36b24ce68e", after(reactionChain("K = 10⁴", ["log", "", "4"], ["× 0.0592 ÷ 2", "", "E°"])), { trap: "0.2368 V forgets to divide by n = 2." }),
        challenge("dd8f5deb-67e7-4bb4-8bf8-42860a4f5fb4", after(galvanicCell(["Zn", "Zn²⁺"], ["Cr", "Cr³⁺"], "0.03 V")), { trap: r`$n = 6$, and the powers are $[\text{Zn}^{2+}]^3 / [\text{Cr}^{3+}]^2$.` }),
      ],
      close: [
        wrong("Dropping the powers", r`$Q = [\text{Zn}^{2+}]/[\text{Ag}^+]$`, r`$Q = [\text{Zn}^{2+}]/[\text{Ag}^+]^2$. Balanced numbers become powers.`, reactionChain("Zn + 2Ag⁺", ["", "", "Zn²⁺ + 2Ag"])),
        recap(r`$0.0592/n$ for each tenfold step in $Q$.`, "Solids are left out of Q.", r`$\Delta G^\circ = -nFE^\circ$.`, r`$\log K = nE^\circ/0.0592$.`),
        ...homework("ddae4e7f-969d-4e41-80da-51d45be995e3", "adfcbadb-ebe5-4e90-861d-ab34c8842f25", "3b27cfc0-bceb-4d7c-bc54-71b43d92ee7f", "f86ed9cb-90f2-4d7e-9fec-102c312ef90c", "09f7ac7f-df09-41a6-a129-481325f673ca", "123647b3-dcb3-48a1-9d36-0e69d59346c3"),
      ],
    },
    {
      title: "Batteries and fuel cells",
      goal: "Know what is oxidised and reduced in the dry cell, lead accumulator and fuel cell.",
      recall: [
        ask("Which end gains?", "At a cathode, is something oxidised or reduced?", "Reduced. It gains electrons. At the anode, oxidation.", undefined, after(galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"]))),
      ],
      basic: [
        ask("In your torch", "A torch cell cannot be recharged. What do we call such a cell?", "A primary cell. One that can be recharged is secondary."),
        idea("The dry cell, 1.5 V", r`\text{anode: } \text{Zn} \to \text{Zn}^{2+} + 2e^-`, [r`Cathode: $\text{MnO}_2$ round a carbon rod; Mn goes from +4 to +3.`, r`Electrolyte: moist paste of $\text{NH}_4\text{Cl}$ and $\text{ZnCl}_2$, thickened with starch.`, r`$n = 2$, so $E^\circ = -\Delta G^\circ/2F$.`], dryCell()),
        q("2e2df3d5-547d-486a-aac5-5f639219c307", after(dryCell()), { trap: "MnO₂ is in the paste too, but it is the cathode material, not the electrolyte." }),
        q("8c8acda0-74f9-4fdb-893c-ac1fe8ab1c83", after(reactionChain("MnO₂, Mn +4", ["+ e⁻", "", "Mn₂O₃, Mn +3"])), { trap: "Zn to Zn²⁺ happens at the negative electrode, the can." }),
        q("12a0d0bd-1566-4269-8966-366103bd1d31", { trap: "Zinc goes up by 2, but the question asks about Mn, which is reduced." }),
      ],
      build: [
        ask("Car battery", "A car battery runs down. Then the engine charges it. What kind of cell is it?", "A secondary cell: the lead accumulator.", undefined, after(leadCell("charge"))),
        idea("Lead accumulator", r`\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \rightleftharpoons 2\text{PbSO}_4 + 2\text{H}_2\text{O}`, ["Discharge goes to the right; acid is used up.", "Both plates become PbSO₄.", "Recharge runs it backwards and remakes the acid."], leadCell("discharge")),
        q("54b0b536-a1e5-4dca-a484-f02f15ecff31", after(leadCell("discharge")), { faster: "Discharge: the acid falls. Find that line." }),
        q("ececfeff-c8ee-4079-89fd-2d595d1980e4", after(reactionChain("PbO₂", ["+ 2e⁻", "", "PbSO₄"])), { trap: "PbSO₄ + 2e⁻ is the cathode on recharge. On discharge the cathode starts as PbO₂." }),
        q("cca1e405-b6e8-4bc1-b916-c1242d2861fb", after(reactionChain("PbSO₄", ["− 2e⁻", "", "PbO₂"])), { trap: "Recharge reverses discharge: at the positive plate PbSO₄ is oxidised back to PbO₂." }),
      ],
      exam: [
        idea("Fuel cell and button cell", r`2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}, \qquad E^\circ = 1.23\ \text{V}`, [r`$\text{H}_2$ is oxidised (reducing agent), $\text{O}_2$ is reduced.`, "Porous carbon electrodes with Pt or Pd catalyst, hot KOH.", "Mercury cell: Zn amalgam anode, HgO cathode, KOH and ZnO paste.", "Ni-Cd is secondary; dry and mercury cells are primary."], fuelCell()),
        q("83dbdd72-fa3e-4826-a0ce-ffd6b228c5fc", after(fuelCell()), { trap: "Platinum is only a catalyst on the carbon. The electrodes are not wires of it." }),
        q("c035b1b3-c09a-4166-9102-e1da715bfe59", { faster: "KOH is the electrolyte: alkaline. The word acidic gives it away." }),
        challenge("219a09f1-14e5-4702-997f-326ed7bd21b7", after(reactionChain("PbSO₄", ["+ 2e⁻", "", "Pb"])), { trap: "The first option has the discharge reactant PbO₂. On recharge the cathode turns PbSO₄ into Pb." }),
      ],
      close: [
        wrong("Same plate, wrong way", "Recharge: PbO₂ is reduced at the positive plate.", "Recharge: PbSO₄ is oxidised to PbO₂ there.", leadCell("charge")),
        recap("Dry cell: Zn anode, MnO₂ reduced.", "Lead cell: acid used on discharge.", "Fuel cell: H₂ is the reducing agent.", "Mercury cell: alkaline, primary."),
        ...homework("f92536a6-1a2a-4619-bcbb-111b0d840c50", "d7d5bf12-8d0d-4c1f-9f0b-0a1be4d2dd52", "3267a3e3-8480-4c94-9af3-56536b1b353e", "b77e4c66-ee09-4445-a9b4-60b29795d934", "e2736d54-5194-4fa0-8ae7-613d8c25dfc0", "c662193e-4343-44ae-98fb-c7ff284eef3f"),
      ],
    },
  ]
);
