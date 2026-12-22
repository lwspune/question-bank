import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_SOLUBILITY_NOTE: SubtopicNote = {
  subtopicName: "Solubility",
  title: "Solubility of Gases and Henry's Law",
  oneLineDefinition:
    "Solubility is the most solute a given amount of solvent can dissolve at a stated temperature; for a gas in a liquid, Henry's law says the gas's mole fraction in the solution grows in step with its partial pressure.",
  whyItMatters:
    "2 questions: a 2024 blank asking which law decides the solubility of a gas in a liquid, and a 2026 written OR asking two applications of Henry's law and the role of molecular interaction in a solution of alcohol and water. Learn the law in words and as p = KH x, with two uses ready.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcso-henry-gas",
      name: "Henry's law and its applications",
      intuition:
        "Press more gas down on a liquid and more gas molecules strike the surface each second, so more of them stay dissolved. That is why a soda bottle fizzes when you open it: the pressure drops and the extra gas leaves.",
      definition:
        "- **Solubility** of a substance is its maximum amount that can be dissolved in a specified amount of solvent at a specified temperature. It depends on the nature of solute and solvent, the temperature and the pressure.\n" +
        "- **Solids in liquids:** like dissolves like (polar in polar, non-polar in non-polar). Pressure has no significant effect, because solids and liquids are hardly compressible.\n" +
        "- **Henry's law:** at a constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas over the liquid. In its common form, the partial pressure of the gas equals \\(K_H\\) times its mole fraction in the solution.\n" +
        "- \\(K_H\\) depends on the nature of the gas. **The higher the \\(K_H\\), the lower the solubility.** \\(K_H\\) rises with temperature, so gases dissolve less in warm water.\n" +
        "- **Applications:** soft drinks and soda water are sealed under high pressure to dissolve more CO₂; scuba divers breathe air diluted with helium (11.7% helium, 56.2% nitrogen, 32.1% oxygen) to avoid the bends; at high altitude the low partial pressure of oxygen causes anoxia.",
      formula: {
        label: "Henry's law",
        latex: "p = K_H\\, x",
        symbols: [
          { symbol: "\\(p\\)", meaning: "partial pressure of the gas over the solution" },
          { symbol: "\\(K_H\\)", meaning: "Henry's law constant, in the same unit as p" },
          { symbol: "\\(x\\)", meaning: "mole fraction of the gas in the solution" },
        ],
      },
      authoredExample: {
        prompt: "A gas has a Henry's law constant of 40 kbar in water at 298 K. Find its mole fraction in water when its partial pressure is 0.8 bar.",
        steps: [
          "Given: \\(K_H = 40\\ \\text{kbar} = 4.0 \\times 10^{4}\\ \\text{bar}\\), \\(p = 0.8\\ \\text{bar}\\).",
          "Formula: \\(p = K_H x\\), so \\(x = \\dfrac{p}{K_H}\\).",
          "\\(x = \\dfrac{0.8\\ \\text{bar}}{4.0 \\times 10^{4}\\ \\text{bar}} = 2.0 \\times 10^{-5}\\).",
        ],
        answer: "2.0 × 10⁻⁵",
      },
      selfCheckExample: {
        prompt: "At constant temperature, the partial pressure of a gas over water is tripled. What happens to its mole fraction in the water?",
        steps: ["\\(x = \\dfrac{p}{K_H}\\), and \\(K_H\\) stays the same at a fixed temperature."],
        answer: "It is tripled",
      },
      practiceSet: [
        { prompt: "Two gases have \\(K_H\\) values of 1.7 kbar and 76 kbar in water at the same temperature. Which is more soluble?", answer: "The gas with 1.7 kbar: a lower \\(K_H\\) means a higher solubility" },
        { prompt: "Why do aquatic animals feel more comfortable in cold water than in warm water?", answer: "A gas dissolves less as temperature rises, so cold water holds more dissolved oxygen" },
        { prompt: "What is the bends, and how do scuba divers avoid it?", answer: "Nitrogen dissolved in the blood at high pressure comes out as bubbles when the diver rises; tanks of air diluted with helium avoid it" },
      ],
      pyqExampleId: "cbe5b562-39bd-42fc-a576-0a3ad0c36dce",
      traps: [
        {
          title: "Using the total pressure",
          body: "Henry's law uses the PARTIAL pressure of the gas, not the total pressure above the liquid.",
        },
        {
          title: "A big KH as a soluble gas",
          body: "\\(K_H\\) sits on the pressure side of \\(p = K_H x\\). A larger \\(K_H\\) gives a SMALLER mole fraction at the same pressure, so the gas is less soluble.",
        },
        {
          title: "Gases dissolving more when warm",
          body: "Dissolving a gas gives out heat, so a rise in temperature drives gas OUT of the liquid. Solubility of a gas falls as temperature rises.",
        },
        {
          title: "Raoult's law in the blank",
          body: "The solubility of a GAS in a liquid is Henry's law. Raoult's law is about the vapour pressure of a solution.",
        },
      ],
    },
  ],
};
