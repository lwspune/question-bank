import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SO_IDEAL_NOTE: SubtopicNote = {
  subtopicName: "Ideal and Non-ideal Solutions",
  title: "Raoult's Law, Ideal and Non-ideal Solutions",
  oneLineDefinition:
    "Raoult's law says each volatile component's partial vapour pressure equals its pure vapour pressure times its mole fraction; an ideal solution obeys it at every concentration, a non-ideal one deviates positively or negatively.",
  whyItMatters:
    "6 questions: one from 2023, two each from 2024 and 2025 and one from 2026. Long answers ask Raoult's law with the ideal and non-ideal distinction (2025) and the differences between ideal and non-ideal solutions (2026). The MCQs ask which pair is not ideal (2023), which pair shows positive deviation and the composition of the HCl and water azeotrope (2024), and the name of a solution that deviates (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcso-raoult",
      name: "Raoult's law for a mixture of two liquids",
      intuition:
        "In a mixture of two volatile liquids, only the molecules at the surface can escape. If a liquid makes up 60% of the molecules, it holds about 60% of the surface, so it gives 60% of the vapour pressure it would give on its own.",
      definition:
        "- **Raoult's law:** for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution: \\(p_1 = p_1^{\\circ} x_1\\), \\(p_2 = p_2^{\\circ} x_2\\).\n" +
        "- **Total vapour pressure** (Dalton's law): \\(p = p_1 + p_2 = p_1^{\\circ} + (p_2^{\\circ} - p_1^{\\circ})\\,x_2\\), a straight line against \\(x_2\\).\n" +
        "- For a non-volatile solute it becomes: the relative lowering of vapour pressure equals the mole fraction of the solute (see the colligative page).",
      formula: {
        label: "Raoult's law",
        latex: "p = p_1^{\\circ} x_1 + p_2^{\\circ} x_2",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_2^{\\circ}\\)", meaning: "vapour pressures of the pure liquids" },
          { symbol: "\\(x_1, x_2\\)", meaning: "their mole fractions in the solution" },
        ],
      },
      authoredExample: {
        prompt: "At 300 K, pure liquid A has a vapour pressure of 80 kPa and pure liquid B 30 kPa. Find the total vapour pressure of an ideal solution with \\(x_A = 0.4\\).",
        steps: [
          "Given: \\(p_A^{\\circ} = 80\\) kPa, \\(p_B^{\\circ} = 30\\) kPa, \\(x_A = 0.4\\), so \\(x_B = 0.6\\).",
          "\\(p_A = 80 \\times 0.4 = 32\\) kPa; \\(p_B = 30 \\times 0.6 = 18\\) kPa.",
          "\\(p = 32 + 18 = 50\\) kPa.",
        ],
        answer: "50 kPa",
      },
      selfCheckExample: {
        prompt: "An ideal solution has equal mole fractions of two liquids with pure vapour pressures 100 mm Hg and 40 mm Hg. Find its total vapour pressure.",
        steps: ["\\(p = 100 \\times 0.5 + 40 \\times 0.5\\)."],
        answer: "70 mm Hg",
      },
      practiceSet: [
        { prompt: "State Raoult's law for a solution of two volatile liquids.", answer: "The partial vapour pressure of each component is directly proportional to its mole fraction in the solution" },
        { prompt: "Pure toluene has vapour pressure 30 kPa. Find its partial vapour pressure in an ideal solution where its mole fraction is 0.3.", answer: "\\(30 \\times 0.3 = 9\\) kPa" },
      ],
      pyqExampleId: "6780c5e5-bf5b-4314-94ad-19c981cc6401",
      traps: [
        {
          title: "Using the vapour-phase mole fraction",
          body: "In \\(p_1 = p_1^{\\circ}x_1\\), \\(x_1\\) is the mole fraction in the LIQUID. The vapour is richer in the more volatile liquid.",
        },
        {
          title: "Stating the law without 'volatile'",
          body: "This form is for VOLATILE components. For a non-volatile solute, state the relative lowering form.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcso-ideal-nonideal",
      name: "Ideal and non-ideal solutions compared",
      intuition:
        "If the molecules of A and B pull on each other just as they pull on their own kind, mixing changes nothing: no heat, no change in volume, and Raoult's law holds. Any mismatch in those pulls makes the solution non-ideal.",
      definition:
        "- **Ideal solution:** obeys Raoult's law over the entire range of concentration; \\(\\Delta_{\\text{mix}}H = 0\\) and \\(\\Delta_{\\text{mix}}V = 0\\); A-B attractions equal A-A and B-B attractions.\n" +
        "- **Non-ideal solution:** does not obey Raoult's law; it shows **positive or negative deviation**.\n" +
        "- Nearly ideal pairs are made of very similar molecules: n-hexane and n-heptane, bromoethane and chloroethane, benzene and toluene.",
      table: {
        columns: ["Point", "Ideal solution", "Non-ideal solution"],
        rows: [
          { cells: ["Raoult's law", "Obeyed at all concentrations", "Not obeyed"] },
          { cells: ["Enthalpy of mixing", "Zero", "Not zero"] },
          { cells: ["Volume of mixing", "Zero", "Not zero"] },
          { cells: ["Attractions", "A-B equal to A-A and B-B", "A-B weaker or stronger than A-A and B-B"] },
          { cells: ["Example", "Benzene and toluene", "Ethanol and acetone; chloroform and acetone"], noteAmber: "Board 2026 asked these differences; 2025 asked them with Raoult's law." },
        ],
      },
      practiceSet: [
        { prompt: "What are the enthalpy and volume of mixing for an ideal solution?", answer: "Both are zero" },
        { prompt: "Give one pair of liquids that forms a nearly ideal solution.", answer: "n-Hexane and n-heptane (or benzene and toluene)" },
        { prompt: "What name is given to a solution that shows positive or negative deviation from Raoult's law?", answer: "A non-ideal solution" },
      ],
      pyqExampleId: "1f094f17-a49c-4f1d-a7bc-fb552d052b98",
      traps: [
        {
          title: "Only one side of the distinction",
          body: "A 'distinguish' answer needs both columns on each point: say what the ideal solution does AND what the non-ideal one does.",
        },
        {
          title: "Chloroform and acetone as ideal",
          body: "They hydrogen bond with each other, so they are NON-ideal (negative deviation), even though both are simple liquids.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcso-deviation",
      name: "Positive and negative deviation; azeotropes",
      intuition:
        "If A and B like each other less than they like their own kind, molecules escape more easily and the vapour pressure rises above Raoult's line. If they like each other more, molecules are held back and the vapour pressure falls below it.",
      definition:
        "- **Positive deviation:** A-B attractions weaker; vapour pressure higher than Raoult's law predicts; \\(\\Delta_{\\text{mix}}H > 0\\), \\(\\Delta_{\\text{mix}}V > 0\\). Ethanol and acetone, carbon disulphide and acetone, ethanol and water, chloroform and ethanol.\n" +
        "- **Negative deviation:** A-B attractions stronger; vapour pressure lower; \\(\\Delta_{\\text{mix}}H < 0\\), \\(\\Delta_{\\text{mix}}V < 0\\). Chloroform and acetone (a hydrogen bond forms between them), phenol and aniline.\n" +
        "- **Azeotrope:** a binary mixture that boils at a fixed temperature with the same composition in liquid and vapour, so it cannot be separated by fractional distillation.\n" +
        "- **Minimum boiling azeotrope:** large positive deviation (ethanol and water, about 95% ethanol). **Maximum boiling azeotrope:** large negative deviation (nitric acid and water, 68% nitric acid; hydrochloric acid and water, about 20.2% HCl).",
      table: {
        columns: ["Point", "Positive deviation", "Negative deviation"],
        rows: [
          { cells: ["A-B attractions", "Weaker than A-A, B-B", "Stronger than A-A, B-B"] },
          { cells: ["Vapour pressure", "Higher than Raoult's law", "Lower than Raoult's law"] },
          { cells: ["Heat on mixing", "Absorbed", "Released"] },
          { cells: ["Volume on mixing", "Increases", "Decreases"] },
          { cells: ["Azeotrope formed", "Minimum boiling", "Maximum boiling"] },
        ],
      },
      practiceSet: [
        { prompt: "Which type of azeotrope do ethanol and water form?", answer: "A minimum boiling azeotrope (large positive deviation)" },
        { prompt: "Does the volume increase or decrease when two liquids showing negative deviation are mixed?", answer: "It decreases" },
        { prompt: "Why can an azeotrope not be separated by fractional distillation?", answer: "Its liquid and vapour have the same composition, so it boils without change" },
      ],
      pyqExampleId: "14d3f51d-2cce-4586-ae26-96a0dafbfef0",
      traps: [
        {
          title: "Chloroform with ethanol and with acetone",
          body: "With ETHANOL, chloroform breaks ethanol's hydrogen bonds: positive deviation. With ACETONE, it forms a new hydrogen bond: negative deviation.",
        },
        {
          title: "Swapping the azeotrope types",
          body: "Positive deviation raises the vapour pressure and LOWERS the boiling point: minimum boiling. Negative deviation gives a maximum boiling azeotrope.",
        },
      ],
    },
  ],
};
