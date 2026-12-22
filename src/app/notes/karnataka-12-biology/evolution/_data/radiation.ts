import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_RADIATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "Adaptive radiation is the evolution of many species in one geographical area from a single starting point, radiating into different habitats; Darwin's finches and the Australian marsupials are NCERT's examples.",
  whyItMatters:
    "1 question, in 2026 (Exam 2): a 3-mark answer justifying that Darwin's finches of the Galapagos Islands are an example of adaptive radiation. Define the term, then fit the finches to each part of the definition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-radiate",
      name: "Darwin's finches and Australian marsupials",
      intuition:
        "Picture one ancestor at the centre of a map and arrows going out to every kind of home and food nearby. Each arrow ends in a new species, all in the same region.",
      definition:
        "- **Adaptive radiation** is the evolution of **different species in a given geographical area**, starting from **a point** and literally **radiating to other areas** of geography (habitats).\n" +
        "- On the **Galapagos Islands** Darwin saw many varieties of small black birds, later called **Darwin's finches**. He conjectured that all of them **evolved on the island itself**.\n" +
        "- From the original **seed-eating** finches, forms with **altered beaks** arose, so that some became **insectivorous** and others **vegetarian** finches. The beak suits the food.\n" +
        "- **Australian marsupials:** many marsupials, each different from the other, evolved from **an ancestral stock**, all within the Australian island continent.\n" +
        "- When **more than one adaptive radiation** occurs in an isolated area (in different habitats), the result can be called **convergent evolution**. Placental mammals in Australia also radiated, into forms that each look like a matching marsupial, such as the **placental wolf and the Tasmanian wolf** (a marsupial).",
      table: {
        columns: ["Example", "Starting point", "Forms that arose", "Where"],
        rows: [
          { cells: ["Darwin's finches", "Seed-eating finches", "Insectivorous and vegetarian finches with altered beaks", "Galapagos Islands"] },
          { cells: ["Marsupials", "One ancestral marsupial stock", "Many different marsupials", "Australia"] },
          { cells: ["Placental mammals", "Placental ancestors", "Forms each similar to a marsupial, such as the placental wolf", "Australia"] },
        ],
      },
      selfCheckExample: {
        prompt: "The placental wolf and the Tasmanian wolf look very alike, yet one is a placental mammal and the other a marsupial. What does their likeness show?",
        steps: [
          "They come from two separate radiations, one of marsupials and one of placentals, in the same isolated area.",
          "Similar habitats selected a similar body plan in the two groups.",
          "More than one adaptive radiation producing look-alikes in one area is convergent evolution.",
        ],
        answer: "Convergent evolution",
      },
      practiceSet: [
        { prompt: "What did the original Galapagos finches feed on?", answer: "Seeds" },
        { prompt: "Which feature of the finches changed to suit new foods?", answer: "The beak" },
        { prompt: "On which island continent do marsupials show adaptive radiation?", answer: "Australia" },
      ],
      pyqExampleId: "ed0d6a97-32c1-4870-951c-c897465e4f0e",
      traps: [
        {
          title: "Justify means fit the definition",
          body: "A 3-mark justification needs three things: one ancestral type (seed eaters), one area (the Galapagos), and many new forms for different foods (insectivorous and vegetarian finches). Describing birds alone misses marks.",
        },
        {
          title: "They evolved on the island",
          body: "Darwin held that the finch varieties evolved on the islands themselves, not that several kinds flew in from the mainland.",
        },
        {
          title: "Radiation and convergence are different words",
          body: "Marsupials spreading into many forms is adaptive radiation. The likeness between a marsupial and a placental twin, such as the two wolves, is convergent evolution.",
        },
      ],
    },
  ],
};
