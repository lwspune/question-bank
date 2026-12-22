import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Electrolytic Solutions",
  title: "Conductance: Resistivity, Conductivity and Kohlrausch's Law",
  oneLineDefinition:
    "Resistivity ρ and its reciprocal, conductivity κ = G*/R, describe a 1 cm cube of solution; molar conductivity Λm = κ × 1000/c follows one mole of electrolyte, and Kohlrausch's law builds Λ°m from the ions.",
  whyItMatters:
    "10 questions: one from 2023, five from 2024 and two each from 2025 and 2026. Written questions asked the definitions of resistivity and of specific conductivity (2024, a question and its OR), Kohlrausch's law with two applications (2024), the dissociation constant of acetic acid from its conductivity (2025) and the definitions of specific and molar conductivity (2026). The one-mark parts asked the formula of molar conductivity (2023), the units of cell constant and of equivalent conductivity (2024), the conductivity of a superconductor (2025) and a true or false on conductivity and dilution (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcec-resistivity",
      name: "Resistivity, conductivity and the cell constant",
      intuition:
        "A long, thin column of solution resists current more than a short, wide one. Resistivity removes the shape: it is the resistance of a standard 1 cm cube. Conductivity is just its upside-down value, so a good conductor has a small resistivity and a large conductivity.",
      definition:
        "- **Resistance:** \\(R = \\rho\\dfrac{l}{A}\\). **Resistivity (specific resistance)** \\(\\rho\\) is the resistance of a conductor of unit length and unit area of cross-section; unit ohm cm (ohm m in SI).\n" +
        "- **Conductance** \\(G = \\dfrac{1}{R}\\); unit siemens, S (= ohm⁻¹).\n" +
        "- **Conductivity (specific conductivity)** \\(\\kappa = \\dfrac{1}{\\rho}\\): the conductance of a solution 1 cm long with 1 cm² cross-section, that is of a 1 cm cube; unit S cm⁻¹ (S m⁻¹ in SI).\n" +
        "- **Cell constant** \\(G^* = \\dfrac{l}{A}\\), the distance between the electrodes divided by their area; unit cm⁻¹ (m⁻¹ in SI). Then \\(\\kappa = \\dfrac{G^*}{R}\\).\n" +
        "- A **superconductor** has zero resistivity, so its conductivity is infinite.",
      formula: {
        label: "Conductivity and cell constant",
        latex: "\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\cdot\\frac{l}{A} = \\frac{G^*}{R}",
        symbols: [
          { symbol: "\\(\\rho\\)", meaning: "resistivity, ohm cm" },
          { symbol: "\\(l\\)", meaning: "distance between the two electrodes, cm" },
          { symbol: "\\(A\\)", meaning: "area of each electrode, cm²" },
          { symbol: "\\(G^*\\)", meaning: "cell constant l/A, cm⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "The electrodes of a conductivity cell are 0.9 cm apart and each has an area of 1.5 cm². With an NaCl solution in it the resistance is 240 ohm. Find the cell constant and the conductivity.",
        steps: [
          "Given: \\(l = 0.9\\) cm, \\(A = 1.5\\) cm², \\(R = 240\\) ohm.",
          "Cell constant: \\(G^* = \\dfrac{l}{A} = \\dfrac{0.9}{1.5} = 0.6\\) cm⁻¹.",
          "Formula: \\(\\kappa = \\dfrac{G^*}{R}\\).",
          "Substitution: \\(\\kappa = \\dfrac{0.6}{240} = 0.0025\\) S cm⁻¹.",
        ],
        answer: "\\(G^* = 0.6\\) cm⁻¹; \\(\\kappa = 2.5 \\times 10^{-3}\\) S cm⁻¹",
      },
      selfCheckExample: {
        prompt: "A solution has a resistivity of 50 ohm cm. What is its conductivity?",
        steps: ["\\(\\kappa = \\dfrac{1}{\\rho} = \\dfrac{1}{50}\\) ohm⁻¹ cm⁻¹."],
        answer: "0.02 S cm⁻¹",
      },
      practiceSet: [
        { prompt: "A solution shows a conductance of 0.004 S. What is its resistance?", answer: "250 ohm" },
        { prompt: "A cell with \\(G^* = 1.2\\) cm⁻¹ gives a resistance of 400 ohm. Find κ.", answer: "0.003 S cm⁻¹", method: "\\(\\kappa = G^*/R = 1.2/400\\)" },
        { prompt: "What is the SI unit of conductivity?", answer: "S m⁻¹" },
      ],
      pyqExampleId: "9f3307ca-72af-4424-8922-125ed2094826",
      traps: [
        {
          title: "Cell constant upside down",
          body: "The cell constant is length over area, \\(l/A\\), so its unit is cm⁻¹. An option of cm or ohm cm is the hurried pick.",
        },
        {
          title: "A definition with no formula or unit",
          body: "A 1-mark or 2-mark definition earns full marks only with its formula and unit: for conductivity write \\(\\kappa = 1/\\rho\\) and S cm⁻¹ after the words.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcec-molarcond",
      name: "Molar conductivity and dilution",
      intuition:
        "Pour water into a solution and each cubic centimetre now holds fewer ions, so conductivity falls. Molar conductivity instead follows all the ions of one mole, however much water they are spread through. On dilution those ions move more freely (and a weak electrolyte splits into more ions), so molar conductivity rises.",
      definition:
        "- **Molar conductivity** \\(\\Lambda_m\\) is the conductance of the volume of solution that holds one mole of electrolyte, kept between two electrodes a unit distance (1 cm) apart.\n" +
        "- \\(\\Lambda_m = \\dfrac{\\kappa}{c}\\). With κ in S cm⁻¹ and c in mol L⁻¹: \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\); unit S cm² mol⁻¹.\n" +
        "- **On dilution:** conductivity κ DECREASES (fewer ions per unit volume) while molar conductivity \\(\\Lambda_m\\) INCREASES.\n" +
        "- **Equivalent conductivity** (asked in 2024; the present NCERT book no longer teaches it): \\(\\Lambda_{eq} = \\dfrac{\\kappa \\times 1000}{N}\\) with normality N; unit S cm² equiv⁻¹ (ohm⁻¹ cm² equiv⁻¹). Learn the unit and move on.",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{c}",
        symbols: [
          { symbol: "\\(\\kappa\\)", meaning: "conductivity, S cm⁻¹" },
          { symbol: "\\(c\\)", meaning: "concentration, mol L⁻¹" },
          { symbol: "\\(1000\\)", meaning: "cm³ in one litre" },
        ],
      },
      authoredExample: {
        prompt: "The conductivity of a 0.035 mol L⁻¹ solution of KNO₃ is 0.0042 S cm⁻¹. Calculate its molar conductivity.",
        steps: [
          "Given: \\(\\kappa = 0.0042\\) S cm⁻¹, \\(c = 0.035\\) mol L⁻¹.",
          "Formula: \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\).",
          "Substitution: \\(\\Lambda_m = \\dfrac{0.0042 \\times 1000}{0.035} = \\dfrac{4.2}{0.035}\\).",
          "\\(\\Lambda_m = 120\\) S cm² mol⁻¹.",
        ],
        answer: "120 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A 0.0015 mol L⁻¹ solution has a conductivity of \\(2.1 \\times 10^{-4}\\) S cm⁻¹. Find its molar conductivity.",
        steps: ["\\(\\Lambda_m = \\dfrac{2.1 \\times 10^{-4} \\times 1000}{0.0015} = \\dfrac{0.21}{0.0015}\\)."],
        answer: "140 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "Water is added to a CuSO₄ solution. Does its molar conductivity rise or fall?", answer: "It rises" },
        { prompt: "Write the unit of molar conductivity.", answer: "S cm² mol⁻¹ (S m² mol⁻¹ in SI)" },
        { prompt: "Why does the conductivity of a solution fall on dilution?", answer: "There are fewer ions in each unit volume to carry the current" },
      ],
      pyqExampleId: "d4eeeaba-5d8f-4f5c-859e-a6379e338237",
      traps: [
        {
          title: "Both values rise on dilution",
          body: "Only MOLAR conductivity rises on dilution; conductivity (specific conductivity) falls. A true or false on \"conductivity increases with dilution\" is False.",
        },
        {
          title: "Forgetting the 1000",
          body: "With κ in S cm⁻¹ and c in mol L⁻¹, multiply by 1000 (cm³ per litre). Without it the answer is a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcec-kohlrausch",
      name: "Kohlrausch's law and its applications",
      intuition:
        "At infinite dilution the ions are so far apart that they do not pull on each other. Each ion then carries its own fixed share of the current, so the molar conductivity of the whole electrolyte is just the sum of its ions' shares.",
      definition:
        "- **Kohlrausch's law of independent migration of ions:** the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\).\n" +
        "- \\(\\nu_+\\) and \\(\\nu_-\\) are the numbers of cations and anions in one formula unit (for MgCl₂, 1 and 2).\n" +
        "- **Application 1:** \\(\\Lambda_m^{\\circ}\\) of a WEAK electrolyte, which cannot be read from a graph, is built from strong ones, for example \\(\\Lambda_m^{\\circ}(\\text{CH}_3\\text{COOH}) = \\Lambda_m^{\\circ}(\\text{CH}_3\\text{COONa}) + \\Lambda_m^{\\circ}(\\text{HCl}) - \\Lambda_m^{\\circ}(\\text{NaCl})\\).\n" +
        "- **Application 2:** the degree of dissociation \\(\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^{\\circ}}\\) of a weak electrolyte, and from it the dissociation constant \\(K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}\\).",
      formula: {
        label: "Kohlrausch's law",
        latex: "\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}, \\qquad \\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}, \\qquad K_a = \\frac{c\\alpha^2}{1-\\alpha}",
        symbols: [
          { symbol: "\\(\\lambda_+^{\\circ}, \\lambda_-^{\\circ}\\)", meaning: "limiting molar conductivities of the cation and the anion" },
          { symbol: "\\(\\alpha\\)", meaning: "degree of dissociation of a weak electrolyte" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(\\Lambda_m^{\\circ}\\) for MgBr₂. (\\(\\lambda^{\\circ}(\\text{Mg}^{2+}) = 106.0\\) and \\(\\lambda^{\\circ}(\\text{Br}^-) = 78.1\\) S cm² mol⁻¹)",
        steps: [
          "One MgBr₂ gives one Mg²⁺ and two Br⁻, so \\(\\nu_+ = 1\\), \\(\\nu_- = 2\\).",
          "Formula: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\).",
          "Substitution: \\(\\Lambda_m^{\\circ} = 1 \\times 106.0 + 2 \\times 78.1\\).",
          "\\(\\Lambda_m^{\\circ} = 106.0 + 156.2 = 262.2\\) S cm² mol⁻¹.",
        ],
        answer: "262.2 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "\\(\\Lambda_m^{\\circ}\\) values are HCOONa 104.7, HCl 425.9 and NaCl 126.4 S cm² mol⁻¹. Find \\(\\Lambda_m^{\\circ}\\) of methanoic acid, HCOOH.",
        steps: [
          "\\(\\Lambda_m^{\\circ}(\\text{HCOOH}) = \\Lambda_m^{\\circ}(\\text{HCOONa}) + \\Lambda_m^{\\circ}(\\text{HCl}) - \\Lambda_m^{\\circ}(\\text{NaCl})\\).",
          "\\(= 104.7 + 425.9 - 126.4\\).",
        ],
        answer: "404.2 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "A weak base has \\(\\Lambda_m = 9.8\\) and \\(\\Lambda_m^{\\circ} = 245\\) S cm² mol⁻¹. Find its degree of dissociation.", answer: "0.04", method: "\\(\\alpha = 9.8/245\\)" },
        { prompt: "Write \\(\\Lambda_m^{\\circ}\\) of NH₄OH in terms of NH₄Cl, NaOH and NaCl.", answer: "\\(\\Lambda_m^{\\circ}(\\text{NH}_4\\text{Cl}) + \\Lambda_m^{\\circ}(\\text{NaOH}) - \\Lambda_m^{\\circ}(\\text{NaCl})\\)" },
        { prompt: "Name the law that says each ion makes its own fixed contribution to \\(\\Lambda_m^{\\circ}\\).", answer: "Kohlrausch's law of independent migration of ions" },
      ],
      pyqExampleId: "445b9357-0a86-48e9-a2a3-7641414137ab",
      traps: [
        {
          title: "Forgetting the ion count",
          body: "For CaCl₂ or MgBr₂ the anion's \\(\\lambda^{\\circ}\\) is counted TWICE. Adding one cation and one anion value gives a wrong Λ°m.",
        },
        {
          title: "Using Λ°m where Λm is meant",
          body: "In \\(\\alpha = \\Lambda_m/\\Lambda_m^{\\circ}\\) the top is the value AT the given concentration (found from κ first) and the bottom is the limiting value. Swapping them gives α above 1, which is impossible.",
        },
      ],
    },
  ],
};
