import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_SOLUBILITY_NOTE: SubtopicNote = {
  subtopicName: "Solubility",
  title: "How Temperature and Pressure Change the Solubility of a Gas",
  oneLineDefinition:
    "The solubility of a gas in a liquid rises with the partial pressure of the gas (Henry's law) and falls as the temperature rises, because dissolving a gas gives out heat.",
  whyItMatters:
    "1 question, a 2026 Section A fill in the blank: on increasing temperature, the solubility of gases in liquids decreases. Learn the one word and the reason behind it, since the reason is what a short answer would ask.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcso-gas-warming",
      name: "Henry's law and the effect of temperature on gas solubility",
      intuition:
        "Leave a glass of cold tap water in a warm room and small bubbles form on its sides. The air that was dissolved in the cold water cannot all stay dissolved once the water warms, so some of it comes out.",
      definition:
        "- **Henry's law:** at constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid. In mole fraction form, \\(p = K_H\\,x\\).\n" +
        "- \\(K_H\\) depends on the gas and the temperature. The HIGHER the value of \\(K_H\\), the LOWER the solubility of the gas.\n" +
        "- **Temperature:** dissolving a gas is like condensing it, so heat is given out (exothermic). By Le Chatelier's principle a rise in temperature shifts the equilibrium back, and the solubility DECREASES.\n" +
        "- \\(K_H\\) for nitrogen and for oxygen in water rises from 293 K to 303 K, which shows both gases get less soluble as water warms.\n" +
        "- Uses of Henry's law: soda water bottles are sealed under high pressure to hold more CO₂; scuba divers breathe air diluted with helium to avoid the bends.\n" +
        "- Aquatic animals are more comfortable in cold water because cold water holds more dissolved oxygen.",
      formula: {
        label: "Henry's law",
        latex: "p = K_H\\,x",
        symbols: [
          { symbol: "\\(p\\)", meaning: "partial pressure of the gas above the solution" },
          { symbol: "\\(x\\)", meaning: "mole fraction of the gas in the solution" },
          { symbol: "\\(K_H\\)", meaning: "Henry's law constant, in units of pressure" },
        ],
      },
      authoredExample: {
        prompt: "Nitrogen above water at 293 K has a partial pressure of 0.60 bar. Henry's law constant for nitrogen in water at 293 K is 76.48 kbar. Find the mole fraction of nitrogen in the water.",
        steps: [
          "Given: \\(p = 0.60\\) bar, \\(K_H = 76.48\\) kbar \\(= 76480\\) bar.",
          "Formula: \\(x = \\dfrac{p}{K_H}\\).",
          "Substitution: \\(x = \\dfrac{0.60}{76480} = 7.85 \\times 10^{-6}\\).",
        ],
        answer: "About \\(7.85 \\times 10^{-6}\\) (mole fraction has no unit)",
      },
      selfCheckExample: {
        prompt: "Henry's law constant for oxygen in water is 34.86 kbar at 293 K and 46.82 kbar at 303 K. In which water is oxygen more soluble?",
        steps: ["A higher \\(K_H\\) means a lower solubility, and \\(K_H\\) is lower at 293 K."],
        answer: "In the cooler water, at 293 K",
      },
      practiceSet: [
        { prompt: "Why are bottles of soda water sealed under high pressure?", answer: "By Henry's law, a higher pressure of CO₂ makes more of it dissolve in the water" },
        { prompt: "Why do fish find cold water more comfortable than warm water?", answer: "Gas solubility falls as temperature rises, so cold water holds more dissolved oxygen" },
        { prompt: "State Henry's law.", answer: "At constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid" },
      ],
      pyqExampleId: "0c22dc4c-8398-4415-b80c-0a9e85149698",
      traps: [
        {
          title: "Thinking of sugar, not of gas",
          body: "More sugar dissolves in hot tea, so students write 'increases'. A GAS behaves the other way: its solubility decreases as the temperature rises.",
        },
        {
          title: "Higher KH as more soluble",
          body: "\\(K_H\\) sits on the pressure side of \\(p = K_H x\\). For the same pressure, a larger \\(K_H\\) gives a SMALLER mole fraction, so the gas is less soluble.",
        },
        {
          title: "Henry's law without 'constant temperature'",
          body: "The proportionality holds at a fixed temperature. A statement that leaves out the condition is incomplete.",
        },
      ],
    },
  ],
};
