import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Acids, Bases and Indicators",
  oneLineDefinition:
    "How indicators tell an acid from a base, which bases are strong, and the lime water reaction that shows carbon dioxide.",
  whyItMatters:
    "5 questions. The 2026 papers asked where litmus comes from, its colour in a neutral solution and two other natural indicators, and the colour of methyl orange in a strong acid. Lime water with carbon dioxide is asked twice (2025 and 2026), and a 2025 MCQ asked which base is strong.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsab-indicators",
      name: "Indicators",
      intuition:
        "Acids and bases mostly look like water, and you must never taste a laboratory chemical. An indicator does the telling: it shows one colour in an acid and another in a base.",
      definition:
        "- An **indicator** is a substance that shows by a change of colour or smell whether a solution is acidic or basic.\n" +
        "- **Litmus** is a purple dye extracted from **lichen**, a plant of the division Thallophyta. Litmus solution is purple when it is neither acidic nor basic.\n" +
        "- Other natural indicators: turmeric, red cabbage leaf extract, and the coloured petals of hydrangea, petunia and geranium.\n" +
        "- Synthetic indicators: methyl orange and phenolphthalein.\n" +
        "- **Olfactory indicators** change their smell: onion, vanilla essence and clove oil lose their smell in a basic solution.",
      table: {
        columns: ["Indicator", "In an acid", "In a base"],
        rows: [
          { cells: ["Blue litmus", "Turns red", "Stays blue"] },
          { cells: ["Red litmus", "Stays red", "Turns blue"] },
          { cells: ["Methyl orange", "Red", "Yellow"] },
          { cells: ["Phenolphthalein", "Colourless", "Pink"] },
          { cells: ["Turmeric", "Stays yellow", "Turns reddish brown"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour does phenolphthalein show in sodium hydroxide solution?", answer: "Pink" },
        { prompt: "Name two olfactory indicators.", answer: "Onion and vanilla essence (clove oil is a third)" },
        { prompt: "A yellow turmeric stain on a shirt turns reddish brown when soap is rubbed on it. Why?", answer: "Soap solution is basic, and turmeric turns reddish brown in a base" },
      ],
      pyqExampleId: "88af6339-6b47-4350-9cc0-ee7f35469860",
      traps: [
        {
          title: "Saying litmus comes from a flower",
          body: "Litmus is extracted from lichen. Hydrangea, petunia and geranium petals are separate natural indicators.",
        },
        {
          title: "Mixing up methyl orange and phenolphthalein",
          body: "Methyl orange is red in an acid and yellow in a base; phenolphthalein is colourless in an acid and pink in a base. Learn them as a pair of rows, not one rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsab-bases",
      name: "Bases, alkalis and lime water",
      intuition:
        "A base is the chemical opposite of an acid. Some bases dissolve in water and give plenty of hydroxide ions; these soapy, bitter solutions are alkalis. Lime water is a weak solution of calcium hydroxide, and it is the standard test for carbon dioxide.",
      definition:
        "- **Base:** a substance that gives hydroxide ions, OH⁻, in water. A base that dissolves in water is an **alkali**.\n" +
        "- **Strong base:** dissolves and gives a large number of OH⁻ ions (NaOH, KOH). **Weak base:** gives few OH⁻ ions (NH₄OH), or hardly dissolves (Cu(OH)₂, Al(OH)₃).\n" +
        "- Bases are bitter and soapy to touch, and turn red litmus blue.\n" +
        "- **Lime water test:** carbon dioxide turns lime water milky because insoluble calcium carbonate forms.\n" +
        "- With excess carbon dioxide the milkiness goes, because soluble calcium hydrogencarbonate forms: \\(\\text{CaCO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2 \\rightarrow \\text{Ca(HCO}_3)_2\\).",
      formula: {
        label: "Lime water turns milky",
        latex: "\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)",
      },
      authoredExample: {
        prompt: "A gas from a reaction is passed through lime water for a short time, and then for a long time. Describe what you see at each stage and write the equations.",
        steps: [
          "Short time: lime water turns milky. \\(\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3 + \\text{H}_2\\text{O}\\); the white solid is calcium carbonate.",
          "Long time: the milkiness disappears. \\(\\text{CaCO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2 \\rightarrow \\text{Ca(HCO}_3)_2\\), which dissolves in water.",
          "The gas is carbon dioxide.",
        ],
        answer: "Milky at first (CaCO₃), clear again with excess CO₂ (soluble Ca(HCO₃)₂)",
      },
      practiceSet: [
        { prompt: "Are all bases alkalis? Explain.", answer: "No. Only bases that dissolve in water are alkalis; Cu(OH)₂, for example, does not dissolve" },
        { prompt: "Name one strong base and one weak base.", answer: "Strong: KOH (or NaOH). Weak: NH₄OH" },
        { prompt: "Which ion makes a solution basic?", answer: "The hydroxide ion, OH⁻" },
      ],
      pyqExampleId: "d6c7d067-853b-4257-b61c-37991ff71271",
      traps: [
        {
          title: "Calling NH₄OH strong because it is an alkali",
          body: "Ammonium hydroxide dissolves but gives few OH⁻ ions, so it is a weak base. Strength is about how many ions form, not about dissolving.",
        },
        {
          title: "Writing CaO as the lime water reactant",
          body: "Lime water is calcium hydroxide solution, Ca(OH)₂. CaO is quick lime, the solid.",
        },
      ],
    },
  ],
};
