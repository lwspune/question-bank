import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistivity and Choosing the Right Material",
  oneLineDefinition:
    "The resistance of a wire grows with its length and falls as it gets thicker, R = ρl/A; resistivity ρ belongs to the material, and the lower it is, the better the conductor.",
  whyItMatters:
    "1 question: a 2026 MCQ gave the resistivities of four materials at 20 °C and asked which is the best conductor. The factors that decide resistance were also asked, with Ohm's law, in 2023 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-resistivity",
      name: "Resistivity and the factors of resistance",
      intuition:
        "A long, thin straw is harder to drink through than a short, wide one. A wire behaves the same way for current: longer means more resistance, thicker means less. The material decides the rest.",
      definition:
        "- Resistance is **directly proportional to the length** of the conductor: \\(R \\propto l\\).\n" +
        "- Resistance is **inversely proportional to the area of cross-section**: \\(R \\propto \\frac{1}{A}\\). A thick wire has less resistance than a thin one.\n" +
        "- Putting them together, \\(R = \\rho \\frac{l}{A}\\). The constant **ρ (rho) is the resistivity** of the material.\n" +
        "- SI unit of resistivity: the **ohm metre (Ω m)**. Resistivity depends on the material and its temperature, **not** on the length or thickness of the wire.\n" +
        "- **Lowest resistivity = best conductor.** Metals and alloys have very low resistivity, about 10⁻⁸ to 10⁻⁶ Ω m. Insulators such as rubber and glass have about 10¹² to 10¹⁷ Ω m.\n" +
        "- An **alloy** has a higher resistivity than the metals it is made of and does not oxidise (burn) readily when hot, so heating devices such as the electric iron and the toaster use alloys like nichrome.\n" +
        "- **Tungsten** is used for bulb filaments; **copper and aluminium** for transmission lines.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho \\frac{l}{A}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metre" },
          { symbol: "\\(l\\)", meaning: "length of the wire, in metre" },
          { symbol: "\\(A\\)", meaning: "area of cross-section, in square metre" },
        ],
      },
      authoredExample: {
        prompt: "A wire 2 m long has an area of cross-section of \\(1 \\times 10^{-6}\\) m² and is made of a material of resistivity \\(5 \\times 10^{-7}\\) Ω m. Find its resistance.",
        steps: [
          "Given: \\(l = 2\\) m, \\(A = 1 \\times 10^{-6}\\) m², \\(\\rho = 5 \\times 10^{-7}\\) Ω m.",
          "Formula: \\(R = \\rho \\frac{l}{A}\\).",
          "Substitution: \\(R = \\frac{5 \\times 10^{-7} \\times 2}{1 \\times 10^{-6}}\\).",
          "Answer: \\(R = 1\\) Ω.",
        ],
        answer: "1 ohm",
      },
      selfCheckExample: {
        prompt: "A copper wire 3 m long has a resistance of 9 Ω. What is the resistance of a 5 m wire of the same copper and the same thickness?",
        steps: [
          "Same material and thickness, so \\(R \\propto l\\).",
          "\\(\\frac{R}{9} = \\frac{5}{3}\\).",
          "\\(R = 9 \\times \\frac{5}{3} = 15\\) Ω.",
        ],
        answer: "15 ohm",
      },
      practiceSet: [
        { prompt: "Write the SI unit of resistivity.", answer: "Ohm metre (Ω m)" },
        { prompt: "The area of cross-section of a wire is doubled and its length kept the same. What happens to its resistance?", answer: "It becomes half." },
        { prompt: "Why are the coils of electric heaters made of an alloy and not a pure metal?", answer: "An alloy has a high resistivity and does not oxidise (burn) readily at high temperatures." },
        { prompt: "Which has the higher resistivity, glass or copper?", answer: "Glass, an insulator" },
      ],
      pyqExampleId: "428596d4-368d-469c-a807-9dde3e8b2b10",
      traps: [
        {
          title: "Highest resistivity picked as the best conductor",
          body: "A good conductor lets current through easily, so it has the lowest resistivity. Pick the smallest value in the table.",
        },
        {
          title: "Resistivity changed by cutting the wire",
          body: "Cutting a wire shorter lowers its resistance, but its resistivity stays the same: resistivity belongs to the material.",
        },
        {
          title: "Thicker wire given more resistance",
          body: "Resistance falls as the area of cross-section grows. A thick wire has less resistance than a thin wire of the same length.",
        },
      ],
    },
  ],
};
