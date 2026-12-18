import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_SOLUBILITY_NOTE: SubtopicNote = {
  subtopicName: "Solubility",
  title: "Solubility of Gases: Henry's Law and Temperature",
  oneLineDefinition:
    "Henry's law (p = KH·x) links the pressure of a gas above a liquid to how much of it dissolves; its uses in soda water, scuba diving and at high altitudes; and why a gas dissolves less as the liquid gets warmer.",
  whyItMatters:
    "3 questions, all from UP Board papers of 2025 and 2026. In 2026 the board asked to state or explain Henry's law twice, once with its important applications; in 2025 it asked why the solubility of gases in liquids always falls as the temperature rises. The statement, the equation p = KH·x and three applications make a full 4-mark answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcso-henry",
      name: "Henry's law",
      intuition:
        "Squeeze more gas into the space above a liquid and more gas molecules hit the surface every second, so more of them go into the liquid. The amount dissolved keeps pace with the pressure: double the partial pressure and the dissolved amount doubles, as long as the temperature stays the same.",
      definition:
        "- **Statement:** at a constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas present above the surface of the liquid or solution.\n" +
        "- **Common form:** the partial pressure of the gas in the vapour phase (p) is proportional to the mole fraction of the gas in the solution (x): \\(p = K_H\\,x\\).\n" +
        "- \\(K_H\\) is Henry's law constant. It depends on the nature of the gas; at a given pressure, the HIGHER the \\(K_H\\), the LOWER the solubility.\n" +
        "- \\(K_H\\) of a gas rises with temperature (for \\(\\text{N}_2\\) in water, 76.48 kbar at 293 K and 88.84 kbar at 303 K), so solubility falls as temperature rises.\n" +
        "- Raoult's law is a special case of Henry's law in which \\(K_H\\) equals \\(p_1^{\\circ}\\).",
      formula: {
        label: "Henry's law",
        latex: "p = K_H\\,x",
        symbols: [
          { symbol: "\\(p\\)", meaning: "partial pressure of the gas above the solution" },
          { symbol: "\\(x\\)", meaning: "mole fraction of the gas in the solution" },
          { symbol: "\\(K_H\\)", meaning: "Henry's law constant (same pressure unit as p)" },
        ],
      },
      authoredExample: {
        prompt: "Nitrogen gas stands over water at 303 K with a partial pressure of 0.75 bar. Henry's law constant for N₂ in water at 303 K is 88.84 kbar. Work out the millimoles of N₂ dissolved in each litre of water, taking 1 litre of water as 55.5 mol.",
        steps: [
          "Given: \\(p = 0.75\\) bar, \\(K_H = 88.84\\) kbar \\(= 88\\,840\\) bar.",
          "Formula: \\(x = \\dfrac{p}{K_H}\\).",
          "Substitution: \\(x = \\dfrac{0.75}{88\\,840} = 8.44 \\times 10^{-6}\\).",
          "The dissolved N₂ is tiny beside 55.5 mol of water, so \\(x \\approx \\dfrac{n}{55.5}\\) and \\(n = 8.44 \\times 10^{-6} \\times 55.5 = 4.69 \\times 10^{-4}\\) mol.",
          "In millimoles: \\(4.69 \\times 10^{-4} \\times 1000 = 0.469\\) mmol.",
        ],
        answer: "About 0.469 mmol of N₂ per litre",
      },
      selfCheckExample: {
        prompt: "At 293 K, Henry's law constant is 144.97 kbar for helium and 34.86 kbar for oxygen. Which gas is more soluble in water at the same partial pressure?",
        steps: ["A higher \\(K_H\\) means a lower solubility.", "Oxygen has the lower \\(K_H\\)."],
        answer: "Oxygen",
      },
      practiceSet: [
        { prompt: "State Henry's law in terms of mole fraction.", answer: "The partial pressure of a gas in the vapour phase is proportional to its mole fraction in the solution: \\(p = K_H\\,x\\)" },
        { prompt: "What happens to the solubility of a gas if its partial pressure above the liquid is doubled at constant temperature?", answer: "It doubles" },
        { prompt: "In what sense is Raoult's law a special case of Henry's law?", answer: "Both say the partial pressure is proportional to the mole fraction; in Raoult's law the constant \\(K_H\\) equals \\(p_1^{\\circ}\\), the vapour pressure of the pure component" },
      ],
      pyqExampleId: "dbd667ae-60e5-408a-a1fb-69e9a4cb03a9",
      traps: [
        {
          title: "Leaving out 'at constant temperature'",
          body: "Henry's law holds only at a fixed temperature. A statement without that condition loses the mark for the law.",
        },
        {
          title: "Reading a large KH as high solubility",
          body: "It is the other way round. \\(p = K_H\\,x\\) gives \\(x = p/K_H\\), so the gas with the larger \\(K_H\\) dissolves less.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcso-henry-uses",
      name: "Applications of Henry's law",
      intuition:
        "Every application is the same idea at work: more pressure, more gas in the liquid; less pressure, the gas comes out. Soda fizzes when you open the bottle, a diver's blood fizzes if he rises too fast, and a climber's blood carries less oxygen high up.",
      definition:
        "- **Soft drinks and soda water:** the bottle is sealed under high pressure to increase the solubility of CO₂.\n" +
        "- **Scuba divers:** at depth, high pressure increases the solubility of atmospheric gases in the blood. On rising, the pressure falls, nitrogen comes out as bubbles that block capillaries: the painful and dangerous condition called **bends**. Tanks are filled with air diluted with helium (11.7% helium, 56.2% nitrogen, 32.1% oxygen).\n" +
        "- **High altitudes:** the partial pressure of oxygen is less than at ground level, so blood and tissues hold less oxygen. Climbers become weak and unable to think clearly: **anoxia**.",
      table: {
        columns: ["Situation", "What happens", "Henry's law link"],
        rows: [
          {
            cells: ["Soda water bottle", "Sealed under high pressure; gas bubbles out when opened", "Higher pressure of CO₂ means more CO₂ dissolved"],
            noteAmber: "Board 2026 asked to state Henry's law and its important applications.",
            pyqExampleId: "86b76c8a-3500-4afe-9991-4ee6d122d9b5",
          },
          { cells: ["Scuba diver deep under water", "Breathes air at high pressure; more gas dissolves in the blood", "Higher partial pressure means higher solubility"] },
          { cells: ["Diver coming up quickly", "Nitrogen forms bubbles in the blood: bends", "Pressure falls, so solubility falls and the gas leaves the blood"] },
          { cells: ["Diver's tank", "Air diluted with helium (11.7% helium, 56.2% nitrogen, 32.1% oxygen)", "Less nitrogen dissolves, avoiding bends and nitrogen's toxic effects"] },
          { cells: ["Climber at high altitude", "Weakness and unclear thinking: anoxia", "Low partial pressure of oxygen, so little oxygen dissolves in the blood"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the tanks used by scuba divers contain air diluted with helium?",
        steps: [
          "At depth the pressure is high, so much nitrogen would dissolve in the blood.",
          "Diluting the air with helium lowers the nitrogen in the tank, which avoids bends and the toxic effects of too much nitrogen.",
        ],
        answer: "To avoid bends and the toxic effects of a high nitrogen concentration in the blood",
      },
      practiceSet: [
        { prompt: "Name the medical condition caused by nitrogen bubbles in a diver's blood.", answer: "Bends" },
        { prompt: "What is anoxia and why does it happen at high altitudes?", answer: "Weakness and inability to think clearly from low blood oxygen; the partial pressure of oxygen is low, so less dissolves" },
      ],
      pyqExampleId: "86b76c8a-3500-4afe-9991-4ee6d122d9b5",
      traps: [
        {
          title: "Applications without the law behind them",
          body: "Naming soda water, bends and anoxia is not enough. Write one line for each saying how the pressure changes and so how the solubility changes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcso-gas-temperature",
      name: "Why gases dissolve less in a warm liquid",
      intuition:
        "A gas going into a liquid is like a vapour condensing: its molecules lose their freedom and heat is given out. Heating a system that gives out heat pushes it back, so warming the liquid drives the gas out. Fish feel this: there is more dissolved oxygen in cold water.",
      definition:
        "- Dissolving a gas in a liquid is similar to condensation, and heat is evolved: the process is exothermic.\n" +
        "- Dissolution is a dynamic equilibrium, so it follows Le Chatelier's principle: raising the temperature shifts it backward, and less gas stays dissolved.\n" +
        "- So the solubility of gases in liquids decreases with rise in temperature, and \\(K_H\\) increases with temperature.\n" +
        "- This is why aquatic species are more comfortable in cold waters than in warm waters.",
      table: {
        columns: ["Change", "Effect on a gas's solubility", "Reason"],
        rows: [
          { cells: ["Pressure of the gas raised", "Increases", "More gas particles strike the surface and enter the liquid (Henry's law)"] },
          {
            cells: ["Temperature raised", "Decreases", "Dissolving is exothermic, so by Le Chatelier's principle heat shifts the equilibrium back"],
            noteAmber: "Board 2025 asked why the solubility of gases in liquids always falls as the temperature rises.",
            pyqExampleId: "a69a99f0-a481-4005-aa56-a3e239be2d80",
          },
          { cells: ["N₂ in water from 293 K to 303 K", "Decreases", "KH rises from 76.48 kbar to 88.84 kbar"] },
          { cells: ["O₂ in water from 293 K to 303 K", "Decreases", "KH rises from 34.86 kbar to 46.82 kbar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are aquatic animals more comfortable in cold water than in warm water?",
        steps: [
          "Oxygen dissolves in water with the release of heat.",
          "In warm water less oxygen stays dissolved; cold water holds more.",
        ],
        answer: "Cold water holds more dissolved oxygen, because the solubility of a gas falls as the temperature rises",
      },
      practiceSet: [
        { prompt: "Is the dissolution of a gas in a liquid exothermic or endothermic?", answer: "Exothermic: it is similar to condensation and heat is evolved" },
        { prompt: "What happens to Henry's law constant of a gas when the temperature rises?", answer: "It increases, which means the gas becomes less soluble" },
      ],
      pyqExampleId: "a69a99f0-a481-4005-aa56-a3e239be2d80",
      traps: [
        {
          title: "Using the rule for solids",
          body: "A solid whose dissolution is endothermic dissolves more on heating, but a gas always dissolves less. Name Le Chatelier's principle and the heat given out, not just 'heat drives the gas away'.",
        },
      ],
    },
  ],
};
