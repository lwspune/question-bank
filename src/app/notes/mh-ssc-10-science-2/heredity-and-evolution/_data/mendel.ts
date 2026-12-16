import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_HE_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Monohybrid and Dihybrid Crosses",
  oneLineDefinition:
    "A monohybrid cross follows one pair of contrasting characters and gives a 3 : 1 ratio in F2; a dihybrid cross follows two pairs at once and gives 9 : 3 : 3 : 1.",
  whyItMatters:
    "One question, from the 2017 board paper: distinguish a monohybrid cross from a dihybrid cross. It came from the older book. The present book only names Mendel as the pioneer of modern genetics, so learn the table below and give this page little time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2he-mendel",
      name: "Monohybrid cross and dihybrid cross",
      intuition:
        "Follow one trait, such as height, and you count two kinds of plants in a 3 : 1 ratio. Follow two traits together, such as seed shape and seed colour, and you count four kinds, two of them new mixes, in a 9 : 3 : 3 : 1 ratio.",
      definition:
        "- **Older book only (board 2017).** The present book does not teach these crosses.\n" +
        "- **Monohybrid cross:** two pure plants differing in **one pair** of contrasting characters, such as tall (TT) and dwarf (tt). F1 is all tall (Tt). In F2 the plants are **tall : dwarf = 3 : 1**, and the genotypes are **1 TT : 2 Tt : 1 tt**.\n" +
        "- **Dihybrid cross:** two pure plants differing in **two pairs** at once, such as round yellow seeds (RRYY) and wrinkled green seeds (rryy). F1 is all round yellow (RrYy). In F2 the ratio is **9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green**.\n" +
        "- Round green and wrinkled yellow are **new combinations**, which shows that the two pairs are inherited independently.\n" +
        "- A monohybrid cross shows the **law of dominance** and the **law of segregation**; a dihybrid cross also shows the **law of independent assortment**.",
      table: {
        columns: ["Point", "Monohybrid cross", "Dihybrid cross"],
        rows: [
          { cells: ["Characters followed", "One pair of contrasting characters", "Two pairs of contrasting characters"] },
          { cells: ["Example", "Tall × dwarf pea plants", "Round yellow × wrinkled green seeds"] },
          { cells: ["F1", "All tall (Tt)", "All round yellow (RrYy)"] },
          {
            cells: ["F2 ratio of appearance", "3 : 1", "9 : 3 : 3 : 1"],
            noteAmber: "Board 2017 asked for these differences.",
          },
          { cells: ["F2 ratio of genotypes", "1 TT : 2 Tt : 1 tt", "Nine genotypes, from RRYY to rryy"] },
          { cells: ["Laws shown", "Dominance and segregation", "Also independent assortment"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pure tall plant is crossed with a pure dwarf plant and the F1 plants self-pollinate. Out of 400 F2 plants, how many are expected to be tall?",
        steps: [
          "F2 tall : dwarf = 3 : 1, so there are 3 + 1 = 4 parts.",
          "One part = 400 ÷ 4 = 100 plants.",
          "Tall = 3 × 100 = 300 plants.",
        ],
        answer: "300 tall plants",
      },
      practiceSet: [
        { prompt: "Out of 1600 F2 plants of a round yellow × wrinkled green cross, how many have wrinkled green seeds?", answer: "100 (one part in sixteen)" },
        { prompt: "Out of 1600 F2 plants of a round yellow × wrinkled green cross, how many have round green seeds?", answer: "300" },
        { prompt: "What share of the F2 plants of a tall × dwarf cross are pure tall (TT)?", answer: "One in four" },
      ],
      pyqExampleId: "9aa801a6-b0e5-43bf-ada9-f1940b550de8",
      traps: [
        {
          title: "Giving 1 : 2 : 1 as the ratio of appearance",
          body: "1 : 2 : 1 is the genotype ratio of a monohybrid F2. The tall and dwarf plants are in the ratio 3 : 1.",
        },
        {
          title: "A one-sided 'distinguish'",
          body: "Each point must be written for both crosses, side by side. A point about the monohybrid cross alone earns nothing.",
        },
      ],
    },
  ],
};
