import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Telling Acids from Bases, and Acids Found in Nature",
  oneLineDefinition:
    "How an indicator shows whether a solution is an acid or a base, and which acid is found in vinegar, lemon, curd, tamarind, tomato and an ant sting.",
  whyItMatters:
    "4 questions. The 2025 paper asked for two ways to identify acids and bases. The natural acids come up twice: the acid in vinegar as a fill in the blank (2023) and the acids in lemon and an ant sting (2024). The 2023 match question also paired a strong acid with HCl.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsab-indicators",
      name: "Indicators: litmus, methyl orange and phenolphthalein",
      intuition:
        "Most acids and bases look like plain water, and a laboratory chemical must never be tasted or touched. So we use an indicator, a dye that takes one colour in an acid and a different colour in a base.",
      definition:
        "- An **indicator** tells us, by a change of colour (or of smell), whether a substance is acidic or basic.\n" +
        "- **Litmus** is a purple dye taken from **lichen**, a plant of the division Thallophyta. It is purple in a solution that is neither acidic nor basic.\n" +
        "- **Natural indicators:** litmus, turmeric, red cabbage leaf extract, and coloured petals of hydrangea, petunia and geranium.\n" +
        "- **Synthetic indicators:** methyl orange and phenolphthalein.\n" +
        "- **Olfactory indicators** change smell: onion, vanilla essence and clove oil.\n" +
        "- In a two-method answer, name the indicator AND both colour changes. One colour alone does not identify anything.",
      table: {
        columns: ["Indicator", "Colour in an acid", "Colour in a base"],
        rows: [
          { cells: ["Blue litmus paper", "Turns red", "No change, stays blue"] },
          { cells: ["Red litmus paper", "No change, stays red", "Turns blue"] },
          { cells: ["Methyl orange", "Red", "Yellow"] },
          { cells: ["Phenolphthalein", "Colourless", "Pink"] },
          { cells: ["Turmeric", "No change, stays yellow", "Reddish brown"] },
        ],
      },
      practiceSet: [
        { prompt: "A few drops of phenolphthalein are added to lime water. What colour appears?", answer: "Pink, because lime water is basic" },
        { prompt: "From which plant is litmus obtained?", answer: "Lichen, a plant of the division Thallophyta" },
        { prompt: "Red litmus paper is dipped in a solution and stays red. Can you say the solution is acidic?", answer: "No. Red litmus stays red in an acid and also in a neutral solution. Test it with blue litmus: if blue turns red, it is acidic" },
      ],
      pyqExampleId: "787f56c3-0b14-42af-9e73-0363fe5a16f4",
      traps: [
        {
          title: "Giving one colour only",
          body: "\"Litmus turns red\" is half a method. Write both: an acid turns blue litmus red, and a base turns red litmus blue.",
        },
        {
          title: "Phenolphthalein in an acid",
          body: "Phenolphthalein is colourless in an acid, not red or pink. It turns pink only in a base.",
        },
        {
          title: "Saying litmus comes from flowers",
          body: "Litmus comes from lichen. Hydrangea, petunia and geranium petals are other natural indicators.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsab-acid-sources",
      name: "Acids in nature and in the laboratory",
      intuition:
        "The sour taste of many foods comes from an acid made by a living thing. These natural acids are weak. The acids kept in a laboratory, such as hydrochloric acid, are mineral acids and many of them are strong.",
      definition:
        "- **Natural acids** come from plants and animals. The board asks you to name the acid in a given source.\n" +
        "- A bee sting or an ant sting leaves **methanoic acid** (formic acid), which causes pain and burning.\n" +
        "- **Mineral acids** used in the laboratory: hydrochloric acid (HCl), sulphuric acid (H₂SO₄) and nitric acid (HNO₃).\n" +
        "- HCl gives a large number of H⁺ ions in water, so it is a **strong acid**. Acetic acid gives fewer H⁺ ions, so it is a **weak acid**.",
      table: {
        columns: ["Source", "Acid in it"],
        rows: [
          { cells: ["Vinegar", "Acetic acid (ethanoic acid)"], pyqExampleId: "2169085b-1487-432f-8cb3-21a4f2e928dd", noteAmber: "Board 2023 asked this as a fill in the blank." },
          { cells: ["Lemon, orange", "Citric acid"] },
          { cells: ["Tamarind", "Tartaric acid"] },
          { cells: ["Tomato", "Oxalic acid"] },
          { cells: ["Curd (sour milk)", "Lactic acid"] },
          { cells: ["Ant sting, nettle sting", "Methanoic acid"] },
          { cells: ["Laboratory strong acid", "Hydrochloric acid, HCl"], noteAmber: "The 2023 match question paired \"strong acid\" with HCl." },
        ],
      },
      practiceSet: [
        { prompt: "Which acid makes tamarind sour?", answer: "Tartaric acid" },
        { prompt: "Name the acid present in curd.", answer: "Lactic acid" },
        { prompt: "Is acetic acid a strong acid or a weak acid?", answer: "A weak acid: it gives fewer H⁺ ions in water than hydrochloric acid" },
      ],
      pyqExampleId: "bbb4694a-b63f-430e-b3a6-bbf6ee2cc70b",
      traps: [
        {
          title: "Tamarind and tomato swapped",
          body: "Tamarind has tartaric acid; tomato has oxalic acid. These two are the easiest pair to mix up.",
        },
        {
          title: "Calling ant-sting acid acetic acid",
          body: "An ant sting leaves methanoic acid (formic acid). Acetic acid is the acid of vinegar.",
        },
      ],
    },
  ],
};
