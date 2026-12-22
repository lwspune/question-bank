import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Electrolytic Solutions",
  title: "Conductance: Conductivity, Molar Conductivity and Kohlrausch's Law",
  oneLineDefinition:
    "Resistivity ρ is the resistance of a 1 cm cube of a substance and conductivity κ is its reciprocal; molar conductivity Λm = κ × 1000/c follows one mole of electrolyte, and Kohlrausch's law adds up the ions' shares at infinite dilution.",
  whyItMatters:
    "7 questions: one from 2020, three from 2025 and three from 2026. The written answers asked Λ°m of sodium acetate from three other values by Kohlrausch's law (2020), the molar conductivity of an NaOH solution beside Faraday's second law (2025), and the molar conductivity of a KCl solution beside the definition of cell potential and a hydrogen electrode diagram (2026). The objective parts asked the SI unit of resistivity (2025), a blank on molar conductivity and dilution (2025), a blank on conductivity and temperature (2026) and the insulator among four substances (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcec-resistivity",
      name: "Resistivity, conductivity and what they depend on",
      intuition:
        "A long, narrow column of solution lets less current through than a short, wide one. Resistivity takes the shape out of the picture by always talking about the same 1 cm cube. Conductivity is just its reciprocal: a good conductor has a small resistivity and a large conductivity.",
      definition:
        "- **Resistance:** \\(R = \\rho\\dfrac{l}{A}\\). **Resistivity (specific resistance)** ρ is the resistance of a conductor of unit length and unit area of cross-section. Unit: ohm cm, or **ohm m (Ω m) in SI**.\n" +
        "- **Conductance** \\(G = 1/R\\), unit siemens (S). **Conductivity** \\(\\kappa = 1/\\rho\\), unit S cm⁻¹ (S m⁻¹ in SI).\n" +
        "- **Cell constant** \\(G^* = l/A\\), unit cm⁻¹. Then \\(\\kappa = G^*/R\\).\n" +
        "- **Conductors and insulators:** metals (sodium, copper, silver) and graphite conduct well; glass and Teflon have very low conductivity and are insulators.\n" +
        "- **Temperature:** the conductance of an electrolytic solution INCREASES with temperature; the conductance of a metal DECREASES.",
      formula: {
        label: "Resistivity, conductivity and cell constant",
        latex: "R = \\rho\\,\\frac{l}{A}, \\qquad \\kappa = \\frac{1}{\\rho} = \\frac{G^*}{R}",
        symbols: [
          { symbol: "\\(\\rho\\)", meaning: "resistivity, ohm cm" },
          { symbol: "\\(\\kappa\\)", meaning: "conductivity, S cm⁻¹" },
          { symbol: "\\(G^*\\)", meaning: "cell constant, distance between electrodes over their area, cm⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "In a conductivity cell the electrodes are 1.2 cm apart and each has an area of 0.8 cm². Filled with a KNO₃ solution, the cell shows a resistance of 300 ohm. Find the cell constant, the conductivity and the resistivity of the solution.",
        steps: [
          "Given: \\(l = 1.2\\) cm, \\(A = 0.8\\) cm², \\(R = 300\\) ohm.",
          "Cell constant: \\(G^* = \\dfrac{l}{A} = \\dfrac{1.2}{0.8} = 1.5\\) cm⁻¹.",
          "Formula: \\(\\kappa = \\dfrac{G^*}{R} = \\dfrac{1.5}{300} = 0.005\\) S cm⁻¹.",
          "Resistivity: \\(\\rho = \\dfrac{1}{\\kappa} = \\dfrac{1}{0.005} = 200\\) ohm cm.",
        ],
        answer: "\\(G^* = 1.5\\) cm⁻¹; \\(\\kappa = 5 \\times 10^{-3}\\) S cm⁻¹; \\(\\rho = 200\\) ohm cm",
      },
      selfCheckExample: {
        prompt: "A cell with a cell constant of 0.45 cm⁻¹ shows a resistance of 75 ohm. Find the conductivity of the solution.",
        steps: ["\\(\\kappa = \\dfrac{G^*}{R} = \\dfrac{0.45}{75}\\)."],
        answer: "0.006 S cm⁻¹",
      },
      practiceSet: [
        { prompt: "A solution has a resistivity of 40 ohm cm. Find its conductivity.", answer: "0.025 S cm⁻¹", method: "\\(\\kappa = 1/40\\)" },
        { prompt: "Which of these is an insulator: copper, glass or graphite?", answer: "Glass" },
        { prompt: "How does the conductance of a copper wire change when it is heated?", answer: "It decreases" },
        { prompt: "Write the SI unit of conductivity.", answer: "S m⁻¹" },
      ],
      pyqExampleId: "18080e67-1ee2-4d99-9c3e-397e50a9f528",
      traps: [
        {
          title: "Ω m⁻¹ for resistivity",
          body: "From \\(\\rho = RA/l\\) the unit is ohm × m² ÷ m = Ω m. A hurried student picks Ω m⁻¹ or plain Ω; neither fits the formula.",
        },
        {
          title: "Graphite as the insulator",
          body: "Graphite is a non-metal, but it conducts electricity. In a \"which is the insulator\" question, look for glass, ceramics or Teflon.",
        },
        {
          title: "Mixing up the two temperature rules",
          body: "Heat a solution and its ions move faster, so its conductivity rises. Heat a metal and its conductance falls. A blank about electrolytic solutions wants \"increases\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcec-molar",
      name: "Molar conductivity and its change with concentration",
      intuition:
        "Conductivity looks at a fixed 1 cm cube, so adding water leaves fewer ions in that cube and κ falls. Molar conductivity follows all the ions of one mole wherever they are spread. Diluting gives those ions more room (and splits a weak electrolyte further), so Λm rises.",
      definition:
        "- **Molar conductivity** \\(\\Lambda_m\\): the conductance of the volume of solution that contains one mole of electrolyte, placed between two electrodes 1 cm apart with enough area to hold it.\n" +
        "- \\(\\Lambda_m = \\kappa/c\\). With κ in S cm⁻¹ and c in mol L⁻¹, \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\), unit S cm² mol⁻¹.\n" +
        "- **With decrease in concentration** (on dilution) conductivity κ DECREASES but molar conductivity \\(\\Lambda_m\\) INCREASES.\n" +
        "- For a strong electrolyte \\(\\Lambda_m\\) rises slowly on dilution; for a weak electrolyte it rises steeply in very dilute solution.\n" +
        "- **Full board answer:** Given, formula, values with units, answer with unit S cm² mol⁻¹.",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{c}",
        symbols: [
          { symbol: "\\(\\kappa\\)", meaning: "conductivity, S cm⁻¹" },
          { symbol: "\\(c\\)", meaning: "molar concentration, mol L⁻¹" },
          { symbol: "\\(1000\\)", meaning: "cm³ in one litre" },
        ],
      },
      authoredExample: {
        prompt: "A 0.025 M solution of MgSO₄ has a conductivity of 0.0045 S cm⁻¹. Calculate its molar conductivity.",
        steps: [
          "Given: \\(\\kappa = 0.0045\\) S cm⁻¹, \\(c = 0.025\\) mol L⁻¹.",
          "Formula: \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\).",
          "Substitution: \\(\\Lambda_m = \\dfrac{0.0045 \\times 1000}{0.025} = \\dfrac{4.5}{0.025}\\).",
          "\\(\\Lambda_m = 180\\) S cm² mol⁻¹.",
        ],
        answer: "180 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A 0.002 M solution of LiCl has a conductivity of \\(2.6 \\times 10^{-4}\\) S cm⁻¹. Find its molar conductivity.",
        steps: ["\\(\\Lambda_m = \\dfrac{2.6 \\times 10^{-4} \\times 1000}{0.002} = \\dfrac{0.26}{0.002}\\)."],
        answer: "130 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "A 0.2 M KBr solution has κ = 0.0262 S cm⁻¹. Find its molar conductivity.", answer: "131 S cm² mol⁻¹", method: "\\(0.0262 \\times 1000 / 0.2\\)" },
        { prompt: "Water is added to a solution of acetic acid. What happens to its conductivity and to its molar conductivity?", answer: "Conductivity falls; molar conductivity rises" },
        { prompt: "Write the unit of molar conductivity.", answer: "S cm² mol⁻¹ (S m² mol⁻¹ in SI)" },
      ],
      pyqExampleId: "75e0ff05-2afb-489c-b58f-9892d55ad97e",
      traps: [
        {
          title: "Saying both values rise on dilution",
          body: "Only MOLAR conductivity rises when the concentration falls. Conductivity itself falls. Read which of the two the blank or the statement names.",
        },
        {
          title: "Dropping the 1000",
          body: "With κ in S cm⁻¹ and c in mol L⁻¹, multiply by 1000 (cm³ in a litre). Leave it out and the answer is a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcec-kohlrausch",
      name: "Kohlrausch's law of independent migration of ions",
      intuition:
        "At infinite dilution the ions are so far apart that none of them feels another. Each ion then carries its own fixed share of the current, whatever its partner, so the electrolyte's limiting molar conductivity is a simple sum of shares.",
      definition:
        "- **Kohlrausch's law:** the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\), where \\(\\nu_+\\) and \\(\\nu_-\\) count the ions in one formula unit.\n" +
        "- **Use 1:** \\(\\Lambda_m^{\\circ}\\) of a weak electrolyte cannot be found by extending its graph, so it is built from strong electrolytes: add the two that contain the wanted ions and subtract the one that contains the spare ions.\n" +
        "- **Use 2:** the degree of dissociation of a weak electrolyte, \\(\\alpha = \\Lambda_m / \\Lambda_m^{\\circ}\\), and its dissociation constant \\(K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}\\).",
      formula: {
        label: "Kohlrausch's law",
        latex: "\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}, \\qquad \\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}",
        symbols: [
          { symbol: "\\(\\lambda_+^{\\circ}, \\lambda_-^{\\circ}\\)", meaning: "limiting molar conductivities of the cation and the anion" },
          { symbol: "\\(\\nu_+, \\nu_-\\)", meaning: "number of cations and anions in one formula unit" },
          { symbol: "\\(\\alpha\\)", meaning: "degree of dissociation" },
        ],
      },
      authoredExample: {
        prompt: "Find the limiting molar conductivity of MgCl₂, given \\(\\lambda^{\\circ}(\\text{Mg}^{2+}) = 106.0\\) and \\(\\lambda^{\\circ}(\\text{Cl}^-) = 76.3\\) S cm² mol⁻¹.",
        steps: [
          "One MgCl₂ gives one Mg²⁺ and two Cl⁻, so \\(\\nu_+ = 1\\) and \\(\\nu_- = 2\\).",
          "Formula: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\).",
          "Substitution: \\(\\Lambda_m^{\\circ} = 106.0 + 2 \\times 76.3 = 106.0 + 152.6\\).",
          "\\(\\Lambda_m^{\\circ} = 258.6\\) S cm² mol⁻¹.",
        ],
        answer: "258.6 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A weak acid has \\(\\Lambda_m = 8.2\\) S cm² mol⁻¹ at some concentration and \\(\\Lambda_m^{\\circ} = 410\\) S cm² mol⁻¹. Find its degree of dissociation.",
        steps: ["\\(\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^{\\circ}} = \\dfrac{8.2}{410}\\)."],
        answer: "0.02",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\Lambda_m^{\\circ}\\) of K₂SO₄, given \\(\\lambda^{\\circ}(\\text{K}^+) = 73.5\\) and \\(\\lambda^{\\circ}(\\text{SO}_4^{2-}) = 160.0\\) S cm² mol⁻¹.",
          answer: "307.0 S cm² mol⁻¹",
          method: "\\(2 \\times 73.5 + 160.0\\)",
        },
        { prompt: "A weak base dissociates to the extent α = 0.05 when c = 0.02 mol L⁻¹. Find its dissociation constant.", answer: "\\(K = 5.3 \\times 10^{-5}\\) (about)", method: "\\(0.02 \\times 0.05^2 / 0.95\\)" },
        { prompt: "Why can the limiting molar conductivity of a weak electrolyte not be read from its graph?", answer: "Its molar conductivity rises steeply at very low concentration, so the curve cannot be extended to zero concentration" },
      ],
      pyqExampleId: "25dcddfd-1d19-42e3-abc8-d1e00338a753",
      traps: [
        {
          title: "Counting each ion once",
          body: "For MgCl₂ or K₂SO₄ one ion appears twice in the formula, so its \\(\\lambda^{\\circ}\\) is counted twice. Adding one cation and one anion value gives the wrong total.",
        },
        {
          title: "Subtracting the wrong electrolyte",
          body: "Pick the combination so the spare ions cancel. Write the ions under each term first: the two added terms must hold the wanted ions, and the subtracted term must hold exactly the two left over.",
        },
      ],
    },
  ],
};
