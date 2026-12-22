import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_HE_CHROMOSOMES_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Autosomes, Sex Chromosomes and the Sex of a Child",
  oneLineDefinition:
    "A human body cell has 23 pairs of chromosomes, 22 pairs of autosomes and one pair of sex chromosomes; women are XX and men XY, so the chromosome a child gets from the father decides whether it is a girl or a boy.",
  whyItMatters:
    "1 question: a 2026 Section A MCQ on the number of autosomes in humans. Learn the split of the 23 pairs and the X and Y rule, which a written answer can also ask.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btshe-autosomes",
      name: "Autosomes and sex chromosomes",
      intuition:
        "Every egg from the mother carries an X, like a fixed card. The sperm from the father carries either an X or a Y, like a coin toss. The father's card decides the child's sex, and the toss comes out about half and half.",
      definition:
        "- A human body cell has **46 chromosomes**, in **23 pairs**.\n" +
        "- **22 pairs are autosomes:** in each pair one copy comes from the mother and one from the father, and the two match.\n" +
        "- **1 pair is the sex chromosomes.** **Women are XX**, a perfect pair. **Men are XY**: one normal-sized X and one short Y.\n" +
        "- Every **egg** carries 22 autosomes and **one X**. A **sperm** carries 22 autosomes and **either an X or a Y**.\n" +
        "- Egg (X) + sperm with X gives **XX, a girl**. Egg (X) + sperm with Y gives **XY, a boy**. So the **father's chromosome decides the sex** of the child, and about half the children are boys and half girls.\n" +
        "- **Other animals use other ways.** In a few reptiles the **temperature** at which the eggs are kept decides the sex. Snails can **change their sex**. In humans the sex is decided mainly by the genes.",
      table: {
        columns: ["Cell", "Autosomes", "Sex chromosomes"],
        rows: [
          { cells: ["Body cell of a woman", "22 pairs (44)", "XX"] },
          { cells: ["Body cell of a man", "22 pairs (44)", "XY"] },
          { cells: ["Egg", "22", "X only"] },
          { cells: ["Sperm", "22", "X or Y"] },
        ],
      },
      practiceSet: [
        { prompt: "Which sex chromosome does every human egg carry?", answer: "An X chromosome" },
        { prompt: "Which parent decides whether a child will be a boy?", answer: "The father, by giving a sperm with a Y chromosome" },
        { prompt: "In some reptiles, what decides whether an egg hatches as a male or a female?", answer: "The temperature at which the egg is kept" },
      ],
      pyqExampleId: "1e2c9816-91d8-46d6-a189-97c0733d1cd2",
      traps: [
        {
          title: "The sex pair counted among the autosomes",
          body: "The total number of pairs includes the sex chromosomes. Autosomes are all the pairs except the sex pair, so take one pair away from the total before you answer.",
        },
        {
          title: "Mother blamed for the sex of the child",
          body: "Every egg carries an X, so the mother cannot decide the sex. The father's sperm, with an X or a Y, decides it.",
        },
      ],
    },
  ],
};
