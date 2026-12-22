import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_RADIATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "Adaptive radiation is the rise of many species from one ancestor in one region, each fitting a different habitat; when unrelated lines in similar habitats end up alike, that is convergent evolution.",
  whyItMatters:
    "1 question, a one-mark MCQ from the 2025 Bihar Board paper: which pair of animals shows convergent evolution. Learn Darwin's finches and the Australian marsupials as the two NCERT examples, and the marsupial and placental look-alike pairs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-radiate",
      name: "Darwin's finches, Australian marsupials and convergence",
      intuition:
        "Picture one ancestor arriving in an empty land. Its young spread into every kind of home on offer, and each line changes to suit its own home: that is radiation. Now picture two unrelated lines doing the same job in the same kind of home: they end up looking alike, and that is convergence.",
      definition:
        "- On the **Galapagos Islands** Darwin found many kinds of small black birds, now called **Darwin's finches**, all on the same island. He thought they had evolved there.\n" +
        "- The ancestor was a **seed-eating** finch. Forms with **changed beaks** arose from it, becoming **insect-eating** and **vegetarian** finches.\n" +
        "- **Adaptive radiation**: different species evolve in one geographical area **from a single starting point** and spread out into other habitats. Darwin's finches and the **Australian marsupials** are the classic examples.\n" +
        "- In Australia, many different marsupials evolved from **one ancestral stock**. Placental mammals there radiated too, and each placental form looks like a matching marsupial.\n" +
        "- When more than one adaptive radiation happens in an isolated area and the lines come to look alike, it is called **convergent evolution**. A standard animal example is the streamlined, finned body of a shark, a dolphin and an ichthyosaur, three unrelated groups.",
      table: {
        columns: ["Placental mammal", "Marsupial look-alike"],
        rows: [
          { cells: ["Flying squirrel", "Flying phalanger"] },
          { cells: ["Anteater", "Numbat"] },
          { cells: ["Wolf", "Tasmanian wolf"] },
          { cells: ["Bobcat", "Tasmanian tiger cat"] },
          { cells: ["Lemur", "Spotted cuscus"] },
        ],
      },
      selfCheckExample: {
        prompt: "The placental flying squirrel and the marsupial flying phalanger both glide between trees on flaps of skin. Why do they look alike, and what is this called?",
        steps: [
          "They come from different mammal lines, placental and marsupial.",
          "The same tree-top way of life selected the same gliding features in both.",
        ],
        answer: "Similar habitats selected similar features in unrelated lines: convergent evolution",
      },
      practiceSet: [
        { prompt: "On which islands did Darwin study the finches?", answer: "The Galapagos Islands" },
        { prompt: "What did the ancestral finch feed on?", answer: "Seeds" },
        { prompt: "Which Australian marsupial looks like the placental anteater?", answer: "The numbat" },
      ],
      pyqExampleId: "56ef2f2a-b57d-4a5c-a7d1-82f1a9bfa415",
      traps: [
        {
          title: "Radiation spreads from one point",
          body: "Adaptive radiation starts from one ancestor in one region and branches out. Many unrelated groups coming to look alike is convergence.",
        },
        {
          title: "Convergence needs unrelated groups",
          body: "Two close relatives such as a rat and a dog are both mammals with the same body plan, so their likeness is not convergence. Pick the pair from different groups that share a habitat.",
        },
        {
          title: "The original finch ate seeds",
          body: "The insect-eating and vegetarian finches came later. The ancestor was the seed-eater.",
        },
      ],
    },
  ],
};
