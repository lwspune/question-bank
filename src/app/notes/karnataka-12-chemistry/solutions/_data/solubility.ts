import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_SOLUBILITY_NOTE: SubtopicNote = {
  subtopicName: "Solubility",
  title: "Solubility of Solids and Gases, and Henry's Law",
  oneLineDefinition:
    "Solubility is the maximum amount of a substance that dissolves in a given amount of solvent at a given temperature; temperature decides it for solids, while for gases Henry's law ties it to the partial pressure.",
  whyItMatters:
    "3 questions. Two are Part A MCQs: how an endothermic dissolution responds to heating (2024) and the percentage of helium in a scuba diver's tank (2026). The third is a 2026 3-mark problem that turned the solubility of a gas in molality into a Henry's law constant.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacso-solid-heat",
      name: "What changes the solubility of a solid in a liquid",
      intuition:
        "Dissolving is a tug of war between dissolving and crystallising. If dissolving soaks up heat, warming the beaker hands it more of what it needs, so more solid goes in. If dissolving gives out heat, warming pushes the other way.",
      definition:
        "- **Saturated solution:** no more solute can be dissolved at the given temperature and pressure; dissolved and undissolved solute are in dynamic equilibrium.\n" +
        "- **Like dissolves like:** polar solutes dissolve in polar solvents, non-polar solutes in non-polar solvents.\n" +
        "- **Temperature (Le Chatelier's principle):** if dissolution is endothermic (ΔsolH greater than 0), solubility INCREASES with rise in temperature; if it is exothermic (ΔsolH less than 0), solubility DECREASES.\n" +
        "- **Pressure:** no significant effect on solids in liquids, because solids and liquids are highly incompressible.",
      table: {
        columns: ["Factor", "Effect on a solid dissolving in a liquid"],
        rows: [
          { cells: ["Nature of solute and solvent", "Polar dissolves in polar, non-polar in non-polar: salt dissolves in water, naphthalene in benzene"] },
          { cells: ["Rise in temperature, endothermic dissolution", "Solubility increases"], pyqExampleId: "bc9ccccd-e723-43c2-8db1-e9d83fbfacd4", noteAmber: "Board 2024 asked this as an MCQ." },
          { cells: ["Rise in temperature, exothermic dissolution", "Solubility decreases"] },
          { cells: ["Change in pressure", "No significant effect"] },
        ],
      },
      practiceSet: [
        { prompt: "Dissolving a salt gives out heat. Will it dissolve better in hot water or in cold water?", answer: "In cold water: for an exothermic dissolution solubility falls as temperature rises" },
        { prompt: "Why does pressure hardly affect the solubility of a solid in a liquid?", answer: "Solids and liquids are highly incompressible, so pressure changes them very little" },
        { prompt: "Which principle predicts the effect of temperature on solubility?", answer: "Le Chatelier's principle" },
      ],
      pyqExampleId: "bc9ccccd-e723-43c2-8db1-e9d83fbfacd4",
      traps: [
        {
          title: "Every solid dissolves more when hot",
          body: "That is true only when dissolution ABSORBS heat. For an exothermic dissolution the solubility falls as the temperature rises.",
        },
        {
          title: "Mixing up the rule for gases",
          body: "Dissolving a gas gives out heat, so a gas is LESS soluble in warm water. Do not carry the endothermic solid's trend over to a gas.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacso-henry-kh",
      name: "Henry's law, its constant and its uses",
      intuition:
        "More gas pressing on a liquid means more gas molecules striking and entering the surface every second, so more stay dissolved. Take the pressure away, as when a bottle of soda is opened, and the extra gas bubbles out.",
      definition:
        "- **Henry's law:** at a constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas present above the surface of the liquid.\n" +
        "- Common form: the partial pressure of the gas in the vapour phase is proportional to its mole fraction in the solution, \\(p = K_H\\,x\\).\n" +
        "- \\(K_H\\) depends on the nature of the gas. **The higher the \\(K_H\\) at a given pressure, the lower the solubility.** \\(K_H\\) increases with temperature, so gases dissolve less on warming.\n" +
        "- **Numerical steps:** change molality into mole fraction first (moles of gas ÷ moles of gas plus moles of water, with 1 kg of water = 1000 ÷ 18 mol), then \\(K_H = \\dfrac{p}{x}\\) in the unit of p.\n" +
        "- **Uses:** soft drinks are sealed under high pressure to raise the solubility of CO₂; scuba tanks carry air diluted with helium (11.7% helium, 56.2% nitrogen and 32.1% oxygen) to avoid the bends and nitrogen's toxic effects; at high altitude the low partial pressure of oxygen causes anoxia.",
      formula: {
        label: "Henry's law",
        latex: "p = K_H\\, x",
        symbols: [
          { symbol: "\\(p\\)", meaning: "partial pressure of the gas above the solution" },
          { symbol: "\\(K_H\\)", meaning: "Henry's law constant, in the same unit as p" },
          { symbol: "\\(x\\)", meaning: "mole fraction of the gas in the solution" },
        ],
      },
      authoredExample: {
        prompt: "The Henry's law constant of a gas in water at 298 K is 50 kbar. Find its mole fraction in water when its partial pressure is 1.5 bar. What becomes of it if the partial pressure falls to 0.5 bar?",
        steps: [
          "Given: \\(K_H = 50\\ \\text{kbar} = 5.0 \\times 10^{4}\\ \\text{bar}\\), \\(p = 1.5\\ \\text{bar}\\).",
          "Formula: \\(p = K_H x\\), so \\(x = \\dfrac{p}{K_H}\\).",
          "\\(x = \\dfrac{1.5\\ \\text{bar}}{5.0 \\times 10^{4}\\ \\text{bar}} = 3.0 \\times 10^{-5}\\).",
          "At 0.5 bar, a third of the pressure: \\(x = \\dfrac{0.5}{5.0 \\times 10^{4}} = 1.0 \\times 10^{-5}\\).",
        ],
        answer: "3.0 × 10⁻⁵, falling to 1.0 × 10⁻⁵",
      },
      selfCheckExample: {
        prompt: "At 298 K a gas has a Henry's law constant of 30 kbar in water. What partial pressure of the gas gives a mole fraction of 1.0 × 10⁻⁴ in the water?",
        steps: ["\\(p = K_H x = 3.0 \\times 10^{4}\\ \\text{bar} \\times 1.0 \\times 10^{-4}\\)."],
        answer: "3.0 bar",
      },
      practiceSet: [
        { prompt: "State Henry's law.", answer: "At a constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid" },
        { prompt: "Gas P has a Henry's law constant of 2 kbar and gas Q of 70 kbar in water at one temperature. Which is more soluble?", answer: "Gas P: the lower the constant, the higher the solubility" },
        { prompt: "Why are bottles of soda water sealed under high pressure?", answer: "A high partial pressure of CO₂ makes more of it dissolve, by Henry's law" },
      ],
      pyqExampleId: "2780b461-a1e3-4194-a55c-62635b83b58f",
      traps: [
        {
          title: "Using molality in place of mole fraction",
          body: "In \\(p = K_H x\\), x is a MOLE FRACTION. A solubility given in mol kg⁻¹ must first be changed: moles of gas over moles of gas plus moles of water.",
        },
        {
          title: "Reading a large KH as very soluble",
          body: "\\(K_H\\) multiplies x to give p. A bigger \\(K_H\\) means a SMALLER x at the same pressure: the gas is less soluble.",
        },
        {
          title: "Picking the nitrogen figure",
          body: "The scuba tank holds 11.7% HELIUM. The options also print 56.2 (nitrogen) and 32.1 (oxygen); learn which number belongs to which gas.",
        },
        {
          title: "Total pressure in the formula",
          body: "Henry's law uses the PARTIAL pressure of the dissolving gas, not the total pressure of the gas mixture above the liquid.",
        },
      ],
    },
  ],
};
