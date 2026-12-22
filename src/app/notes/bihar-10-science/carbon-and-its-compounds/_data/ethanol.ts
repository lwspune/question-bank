import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol from Fermentation and Ethanoic Acid in Vinegar",
  oneLineDefinition:
    "Ethanol (ethyl alcohol) is made on a large scale by fermenting molasses with yeast; ethanoic acid (acetic acid) is the weak carboxylic acid whose 5 to 8% solution in water is vinegar.",
  whyItMatters:
    "2 questions, both MCQs of 2024: the acid found in vinegar and the process used to make ethyl alcohol commercially. Learn the common name and the IUPAC name of each compound side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscc-ethanol-making",
      name: "Ethanol: how it is made and what it is used for",
      intuition:
        "Yeast feeds on sugar and leaves alcohol behind. Sugarcane gives a cheap, sugary syrup called molasses, so a factory only has to let yeast work on it to get ethanol in bulk.",
      definition:
        "- **Ethanol**, C₂H₅OH, is commonly called **ethyl alcohol** or simply **alcohol**. Its functional group is -OH.\n" +
        "- **Commercial production:** sugarcane juice gives **molasses**, which is **fermented** with yeast. The sugar changes to ethanol and carbon dioxide. Fermentation is the answer, not oxidation or reduction.\n" +
        "- It is a liquid at room temperature, mixes with water in all proportions, and is a good solvent. It is used in tincture of iodine, cough syrups and tonics.\n" +
        "- It burns in air to give carbon dioxide and water, so it is added to petrol as a cleaner fuel.\n" +
        "- **Denatured alcohol:** ethanol for industry is made unfit for drinking by adding a poison such as methanol, and a blue dye so it can be recognised.\n" +
        "- Oxidising ethanol (with alkaline KMnO₄ or acidified K₂Cr₂O₇) gives ethanoic acid.",
      table: {
        columns: ["Point", "Ethanol"],
        rows: [
          { cells: ["Common name", "Ethyl alcohol"] },
          { cells: ["Made from", "Molasses (from sugarcane juice)"] },
          { cells: ["Process", "Fermentation by yeast"] },
          { cells: ["Uses", "Solvent in medicines, fuel additive in petrol"] },
          { cells: ["Oxidised to", "Ethanoic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the raw material from sugarcane that is fermented to make ethanol?", answer: "Molasses" },
        { prompt: "What is added to industrial ethanol to make it unfit for drinking?", answer: "A poison such as methanol (and a blue dye)" },
        { prompt: "What does ethanol give when it burns in enough air?", answer: "Carbon dioxide and water" },
      ],
      pyqExampleId: "87f6b89f-2d57-42e4-9f55-eaf45d66c5b7",
      traps: [
        {
          title: "Oxidation picked for making ethanol",
          body: "Oxidation turns ethanol INTO ethanoic acid. Ethanol itself is made by FERMENTATION of sugar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscc-ethanoic",
      name: "Ethanoic acid and vinegar",
      intuition:
        "The sour taste of pickles comes from vinegar. Vinegar is mostly water with a little ethanoic acid in it, a weak acid from the same family as the acids in fruits and ant stings.",
      definition:
        "- **Ethanoic acid**, CH₃COOH, is commonly called **acetic acid**. It is a **carboxylic acid** (group -COOH).\n" +
        "- A **5 to 8% solution of acetic acid in water is vinegar**. It is used as a preservative in pickles.\n" +
        "- Pure ethanoic acid melts at 290 K, so it often freezes in cold winters. That is why it is called **glacial acetic acid**.\n" +
        "- It is a **weak acid**: it turns blue litmus red but is far less acidic than hydrochloric acid.\n" +
        "- With sodium carbonate or sodium hydrogencarbonate it gives a salt (sodium ethanoate), carbon dioxide and water.\n" +
        "- With ethanol, in the presence of an acid catalyst, it gives a sweet-smelling **ester**.",
      table: {
        columns: ["Acid", "Found in", "Strong or weak"],
        rows: [
          { cells: ["Acetic (ethanoic) acid", "Vinegar", "Weak"] },
          { cells: ["Formic (methanoic) acid", "Ant sting", "Weak"] },
          { cells: ["Hydrochloric acid", "Gastric juice in the stomach", "Strong"] },
          { cells: ["Sulphuric acid", "Car batteries (a mineral acid)", "Strong"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is pure ethanoic acid called glacial acetic acid?", answer: "It melts at 290 K, so it often freezes in cold winters" },
        { prompt: "Which gas is given off when sodium hydrogencarbonate is added to ethanoic acid?", answer: "Carbon dioxide" },
        { prompt: "What is the IUPAC name of acetic acid?", answer: "Ethanoic acid" },
      ],
      pyqExampleId: "6e04fa4f-2fb9-4322-82cb-6c0009e7784f",
      traps: [
        {
          title: "Formic acid picked for vinegar",
          body: "Formic (methanoic) acid is the acid of ant stings. Vinegar is ACETIC (ethanoic) acid in water.",
        },
        {
          title: "Calling vinegar pure acid",
          body: "Vinegar is only 5 to 8% acetic acid; the rest is water. Pure acetic acid is glacial acetic acid.",
        },
      ],
    },
  ],
};
