import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Electrolytic Solutions",
  title: "Conductance: Conductivity, Cell Constant and Molar Conductivity",
  oneLineDefinition:
    "Ions carry current in an electrolyte solution; conductivity (specific conductance) κ = G* ÷ R with cell constant G* = l/A, and molar conductivity Λm = κ × 1000 ÷ C rises on dilution while κ falls.",
  whyItMatters:
    "7 questions: two from 2023, three from 2024 and one each from 2025 and 2026. A 2024 short answer asks the effect of dilution on molar conductance. The MCQs ask what conducts in solution (2023), the cell constant (2023 and 2024, the same question), who gave the theory of ionisation (2024), the unit of specific conductance (2025) and what happens to specific conductance on dilution (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcec-conductivity",
      name: "Resistance, conductivity and the cell constant",
      intuition:
        "An electrolyte conducts because its ions move. Conductivity is the conductance of a 1 cm cube of the solution, so it is a property of the solution itself, not of the vessel. The cell constant converts what a particular conductivity cell measures into that standard cube.",
      definition:
        "- **Electrolytes** (acids, bases, salts) conduct in solution because they split into ions (Arrhenius's theory of electrolytic dissociation, 1887). Non-electrolytes such as sugar do not; pure water hardly conducts.\n" +
        "- \\(R = \\rho\\dfrac{l}{A}\\); **conductance** \\(G = \\dfrac{1}{R}\\), unit S (ohm⁻¹).\n" +
        "- **Conductivity (specific conductance)** \\(\\kappa = \\dfrac{1}{\\rho}\\), unit S cm⁻¹ = ohm⁻¹ cm⁻¹ (S m⁻¹ in SI).\n" +
        "- **Cell constant** \\(G^* = \\dfrac{l}{A}\\): distance between the electrodes ÷ their area; unit cm⁻¹.\n" +
        "- So \\(\\kappa = \\dfrac{G^*}{R}\\).",
      formula: {
        label: "Conductivity",
        latex: "\\kappa = \\frac{1}{\\rho} = \\frac{G^*}{R}, \\qquad G^* = \\frac{l}{A}",
        symbols: [
          { symbol: "\\(l\\)", meaning: "distance between the electrodes" },
          { symbol: "\\(A\\)", meaning: "area of cross-section of each electrode" },
          { symbol: "\\(R\\)", meaning: "measured resistance of the solution" },
        ],
      },
      authoredExample: {
        prompt: "A conductivity cell with cell constant 1.5 cm⁻¹ shows a resistance of 300 ohm with a KCl solution. Find the conductivity of the solution.",
        steps: [
          "Given: \\(G^* = 1.5\\) cm⁻¹, \\(R = 300\\) ohm.",
          "Formula: \\(\\kappa = \\dfrac{G^*}{R}\\).",
          "\\(\\kappa = \\dfrac{1.5}{300} = 0.005\\) S cm⁻¹.",
        ],
        answer: "0.005 S cm⁻¹ (5 × 10⁻³ ohm⁻¹ cm⁻¹)",
      },
      selfCheckExample: {
        prompt: "The electrodes of a conductivity cell are 2 cm apart, each of area 4 cm². Find the cell constant.",
        steps: ["\\(G^* = \\dfrac{l}{A} = \\dfrac{2}{4}\\)."],
        answer: "0.5 cm⁻¹",
      },
      practiceSet: [
        { prompt: "What is the unit of conductance?", answer: "Siemens (S), the same as ohm⁻¹" },
        { prompt: "Who proposed the theory of electrolytic dissociation?", answer: "Svante Arrhenius" },
        { prompt: "What is the unit of cell constant?", answer: "cm⁻¹ (m⁻¹ in SI)" },
      ],
      pyqExampleId: "4d60bd93-bafb-4528-a575-6229dca32a00",
      traps: [
        {
          title: "Cell constant as A/l",
          body: "The cell constant is DISTANCE over AREA, \\(l/A\\). A/l and R/A are the decoy options.",
        },
        {
          title: "Unit of conductivity as ohm cm⁻¹",
          body: "Conductivity is the reciprocal of resistivity (ohm cm), so its unit is ohm⁻¹ cm⁻¹.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcec-dilution",
      name: "Molar conductivity and the effect of dilution",
      intuition:
        "Dilute a solution and each cubic centimetre holds fewer ions, so conductivity falls. But molar conductivity follows one mole of electrolyte however much water it is in, and on dilution those ions move more freely (and a weak electrolyte splits more), so molar conductivity rises.",
      definition:
        "- **Molar conductivity:** \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{C}\\) with κ in S cm⁻¹ and C in mol L⁻¹; unit S cm² mol⁻¹.\n" +
        "- **On dilution:** conductivity κ DECREASES (fewer ions per unit volume); molar conductivity \\(\\Lambda_m\\) INCREASES.\n" +
        "- **Strong electrolyte:** \\(\\Lambda_m\\) rises slowly, \\(\\Lambda_m = \\Lambda_m^{\\circ} - A\\sqrt{C}\\) (interionic attraction falls).\n" +
        "- **Weak electrolyte:** \\(\\Lambda_m\\) rises steeply at low concentration, because the degree of dissociation increases.\n" +
        "- **Kohlrausch's law:** at infinite dilution, \\(\\Lambda_m^{\\circ}\\) of an electrolyte is the sum of the limiting molar conductivities of its ions.",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{C}",
      },
      authoredExample: {
        prompt: "The conductivity of 0.02 M KCl solution is 0.0025 S cm⁻¹. Find its molar conductivity.",
        steps: [
          "Given: \\(\\kappa = 0.0025\\) S cm⁻¹, \\(C = 0.02\\) mol L⁻¹.",
          "\\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{C} = \\dfrac{0.0025 \\times 1000}{0.02}\\).",
          "\\(\\Lambda_m = 125\\) S cm² mol⁻¹.",
        ],
        answer: "125 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "\\(\\lambda^{\\circ}\\) for Na⁺ is 50.1 and for Cl⁻ is 76.3 S cm² mol⁻¹. Find \\(\\Lambda_m^{\\circ}\\) for NaCl.",
        steps: ["Kohlrausch: \\(\\Lambda_m^{\\circ} = 50.1 + 76.3\\)."],
        answer: "126.4 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "What happens to the molar conductivity of acetic acid on dilution, and why?", answer: "It rises steeply, because its degree of dissociation increases" },
        { prompt: "State Kohlrausch's law.", answer: "At infinite dilution, the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion" },
      ],
      pyqExampleId: "d6e9a4df-20ff-4111-82dc-0b3b5fc6a4b5",
      traps: [
        {
          title: "Both conductivities rise on dilution",
          body: "Specific conductance FALLS on dilution; molar conductance RISES. MCQs test exactly this split.",
        },
        {
          title: "Forgetting the 1000",
          body: "With κ in S cm⁻¹ and C in mol L⁻¹, multiply by 1000 to convert litres to cm³, or the answer is a thousand times too small.",
        },
      ],
    },
  ],
};
