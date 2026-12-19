import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolytic Cells and Electrolysis",
  title: "Electrolysis: Products and Faraday's Laws",
  oneLineDefinition:
    "In electrolysis, oxidation happens at the anode and reduction at the cathode; Faraday's laws say the mass deposited is m = ZIt and that one charge deposits masses in the ratio of equivalent weights, with 1 F = 96500 C per mole of electrons.",
  whyItMatters:
    "6 questions: three from 2025 and one each from 2023, 2024 and 2026. A 2025 short answer asks Faraday's second law. The MCQs ask the cathode product of aqueous NaCl (2023), the copper deposited by 96500 C (2024), where oxidation takes place and the charge to free 32 g of oxygen (2025), and the equation of Faraday's first law (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcec-products",
      name: "Products of electrolysis",
      intuition:
        "At each electrode, several species compete to react. The one that is easiest to reduce (at the cathode) or to oxidise (at the anode) wins. In salt water, water is far easier to reduce than Na⁺, so hydrogen comes off, not sodium.",
      definition:
        "- **Anode:** oxidation (anions lose electrons). **Cathode:** reduction (cations gain electrons). This holds in every cell.\n" +
        "- **Molten NaCl:** Na at the cathode, Cl₂ at the anode.\n" +
        "- **Aqueous NaCl:** at the cathode water is reduced in preference to Na⁺ (E° −0.83 V against −2.71 V): \\(2\\text{H}_2\\text{O} + 2e^- \\rightarrow \\text{H}_2 + 2\\text{OH}^-\\). Cl₂ forms at the anode. NaOH is left in solution.\n" +
        "- **Aqueous CuSO₄ with platinum electrodes:** Cu at the cathode, O₂ at the anode.",
      table: {
        columns: ["Electrolyte", "At cathode", "At anode"],
        rows: [
          { cells: ["Molten NaCl", "Sodium", "Chlorine"] },
          { cells: ["Aqueous NaCl", "Hydrogen", "Chlorine"] },
          { cells: ["Aqueous CuSO₄ (Pt electrodes)", "Copper", "Oxygen"] },
          { cells: ["Dilute H₂SO₄ (Pt electrodes)", "Hydrogen", "Oxygen"] },
        ],
      },
      practiceSet: [
        { prompt: "What is formed at the cathode when molten NaCl is electrolysed?", answer: "Sodium metal" },
        { prompt: "At which electrode does reduction take place in electrolysis?", answer: "At the cathode" },
        { prompt: "What is left in solution after the electrolysis of brine?", answer: "Sodium hydroxide" },
      ],
      pyqExampleId: "33b7b6df-2b57-4273-823a-9488ed094556",
      traps: [
        {
          title: "Sodium at the cathode from brine",
          body: "From AQUEOUS NaCl, the cathode gives HYDROGEN: water is reduced before Na⁺. Sodium comes only from MOLTEN NaCl.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcec-faraday",
      name: "Faraday's laws of electrolysis",
      intuition:
        "Every ion deposited needs a fixed number of electrons. So the mass deposited is simply proportional to the number of electrons passed, the charge. One mole of electrons carries 96500 C, called one faraday.",
      definition:
        "- **First law:** the mass deposited is directly proportional to the quantity of electricity passed: \\(m = ZQ = Z \\times I \\times t\\), where Z is the electrochemical equivalent.\n" +
        "- **Second law:** when the same quantity of electricity passes through different electrolytes in series, the masses deposited are proportional to their equivalent weights: \\(\\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2}\\).\n" +
        "- **1 faraday (F) = 96500 C** = the charge on 1 mol of electrons.\n" +
        "- Moles of electrons for 1 mol of product: Ag⁺ needs 1, Cu²⁺ needs 2, Al³⁺ needs 3, O₂ (from 2O²⁻) needs 4.\n" +
        "- Equivalent weight = molar mass ÷ electrons per ion; so 1 F deposits one gram equivalent: 108 g Ag, 31.75 g Cu, 9 g Al.",
      formula: {
        label: "Faraday's first law",
        latex: "m = Z\\,I\\,t, \\qquad m = \\frac{M \\times I \\times t}{n \\times 96500}",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "electrochemical equivalent, g C⁻¹" },
          { symbol: "\\(I, t\\)", meaning: "current in ampere, time in seconds" },
          { symbol: "\\(n\\)", meaning: "electrons needed per ion" },
        ],
      },
      authoredExample: {
        prompt: "A current of 2 A is passed through silver nitrate solution for 965 s. Find the mass of silver deposited. (Ag = 108 g mol⁻¹)",
        steps: [
          "Given: \\(I = 2\\) A, \\(t = 965\\) s, \\(M = 108\\), \\(n = 1\\) (Ag⁺ + e⁻ → Ag).",
          "Charge \\(Q = I \\times t = 2 \\times 965 = 1930\\) C.",
          "\\(m = \\dfrac{108 \\times 1930}{1 \\times 96500} = 2.16\\) g.",
        ],
        answer: "2.16 g",
      },
      selfCheckExample: {
        prompt: "How many faradays are needed to deposit 27 g of aluminium from Al³⁺? (Al = 27)",
        steps: ["1 mol Al needs 3 mol electrons."],
        answer: "3 F",
      },
      practiceSet: [
        { prompt: "State Faraday's first law.", answer: "The mass deposited at an electrode is directly proportional to the quantity of electricity passed (m = ZIt)" },
        { prompt: "What charge, in coulombs, is one faraday?", answer: "96500 C, the charge on one mole of electrons" },
        { prompt: "How many grams of silver does 1 F deposit? (Ag = 108)", answer: "108 g" },
      ],
      pyqExampleId: "18689ac3-4acd-4633-a80c-8201aeac56ad",
      traps: [
        {
          title: "One faraday deposits one mole",
          body: "One faraday deposits one mole only of a +1 ion. For Cu²⁺ it deposits half a mole (31.75 g); for O₂ you need 4 F per mole.",
        },
        {
          title: "Time in minutes",
          body: "In \\(Q = It\\), time must be in SECONDS. Convert minutes and hours first.",
        },
      ],
    },
  ],
};
