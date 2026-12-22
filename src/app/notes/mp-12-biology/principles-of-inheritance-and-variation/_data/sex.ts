import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination",
  oneLineDefinition:
    "Sex is fixed by chromosomes: XO in grasshoppers, XY in humans, ZW in birds, and in honey bees by whether the egg is fertilised, which gives diploid females and haploid males.",
  whyItMatters:
    "1 question, a written answer of the 2026 MP Board paper (the OR choice): sex determination in the honey bee with a diagram. Learn the honey bee as the main answer and the XO, XY and ZW types beside it, because the diagram and the chromosome numbers carry the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-honeybee",
      name: "XO, XY, ZW and the honey bee",
      intuition:
        "In most animals one sex makes two kinds of gametes and so decides the sex of the young. The honey bee breaks the pattern: a queen simply chooses whether to fertilise an egg, and that choice alone makes a daughter or a son.",
      definition:
        "- **Henking (1891)** traced a nuclear structure through spermatogenesis in some insects: half the sperm got it, half did not. He called it the **X body**; it was later shown to be a chromosome, the **X chromosome**. The chromosomes that decide sex are **sex chromosomes**; the rest are **autosomes**.\n" +
        "- **XO type** (grasshopper): all eggs carry an X; some sperm carry an X and some do not. Females are **XX**; males have **only one X**, so a male has one chromosome fewer than a female.\n" +
        "- **XY type** (many insects and mammals including man): females **XX**, males **XY**; male and female have the same number of chromosomes. The male makes two kinds of sperm: **male heterogamety**.\n" +
        "- **ZW type** (many birds): females **ZW** form two kinds of eggs, males **ZZ**: **female heterogamety**.\n" +
        "- **Humans**: of the 23 pairs, **22 pairs (autosomes)** are alike in both sexes. Females are XX and make only X eggs; males are XY and make X and Y sperm in equal numbers. So the **sperm decides the sex** of the child, with an equal chance of a girl or a boy.\n" +
        "**The honey bee (draw it as a labelled diagram):**\n" +
        "- Sex depends on the **number of sets of chromosomes** received: the **haplodiploid** system.\n" +
        "- A **fertilised egg** (egg + sperm) develops into a **female**, a queen or a worker: **diploid, 2n = 32**.\n" +
        "- An **unfertilised egg** develops into a **male (drone)** by **parthenogenesis**: **haploid, n = 16**.\n" +
        "- The queen forms eggs (n = 16) by **meiosis**; the drone forms sperm (n = 16) by **mitosis**.\n" +
        "- So a drone **has no father and cannot have sons**, but has a **grandfather** and can have **grandsons**.",
      table: {
        columns: ["Type", "Example", "Female", "Male"],
        rows: [
          { cells: ["XO", "Grasshopper", "XX", "X only (XO)"] },
          { cells: ["XY", "Humans, many insects", "XX", "XY"] },
          { cells: ["ZW", "Birds", "ZW", "ZZ"] },
          {
            cells: ["Haplodiploid", "Honey bee", "Diploid, from a fertilised egg", "Haploid drone, from an unfertilised egg"],
            pyqExampleId: "9fc0d86a-0135-47b1-90ad-157915d57449",
            noteAmber: "Board 2026 (the OR choice) asked this with a diagram.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A couple has three daughters, and relatives blame the mother for not having a son. Using human sex chromosomes, explain who decides the sex of the child and why the blame is wrong.",
        steps: [
          "The mother is XX and every egg she forms carries an X chromosome.",
          "The father is XY and forms two kinds of sperm, half with X and half with Y.",
          "An egg fertilised by an X sperm gives a girl (XX); by a Y sperm, a boy (XY).",
          "So the father's sperm decides the sex, by chance, and the mother has no part in it.",
        ],
        answer: "The father's sperm (X or Y) decides the sex; the mother's eggs all carry X, so she cannot decide it",
      },
      practiceSet: [
        { prompt: "What name did Henking give to the structure he saw in half the sperm?", answer: "The X body" },
        { prompt: "In birds, which sex forms two different kinds of gametes?", answer: "The female (ZW): female heterogamety" },
        { prompt: "By what process does an unfertilised honey bee egg become a drone?", answer: "Parthenogenesis" },
        { prompt: "Why can a drone have a grandson but never a son?", answer: "A drone comes from an unfertilised egg, so it has no father and its sperm give only daughters; those daughters' sons are its grandsons" },
        { prompt: "Which type of sex determination does the grasshopper show?", answer: "XO type" },
      ],
      pyqExampleId: "9fc0d86a-0135-47b1-90ad-157915d57449",
      traps: [
        {
          title: "Drone sperm form by mitosis",
          body: "The drone is already haploid, so it makes sperm by mitosis. Only the queen's eggs form by meiosis. Writing meiosis for the drone loses the mark.",
        },
        {
          title: "Workers are females too",
          body: "Both the queen and the workers come from fertilised eggs and are diploid females. Only the drones are males.",
        },
        {
          title: "The diagram must show both routes",
          body: "Draw the queen and the drone at the top, eggs and sperm below them, then two arrows: egg with sperm to a female, egg alone to a drone. Write the chromosome number at each stage.",
        },
      ],
    },
  ],
};
