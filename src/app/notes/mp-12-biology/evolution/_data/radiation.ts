import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_RADIATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "Adaptive radiation is the rise of many different species within one geographical area from a single ancestral form, each spreading into a different habitat, as with Darwin's finches and the marsupials of Australia.",
  whyItMatters:
    "2 questions, both from MP Board papers: a short answer in 2024 asking what adaptive radiation is, with an example, and a 2025 fill in the blank on the placental wolf and the Tasmanian wolf.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbev-spread",
      name: "One ancestor, many habitats",
      intuition:
        "Think of a single family that moves into an empty town and, over many generations, its branches take up every free job in it. In nature the jobs are ways of feeding and places to live, and the branches become separate species.",
      definition:
        "- **Adaptive radiation**: the evolution of **different species** in one **geographical area**, starting from **one point** and spreading (radiating) out into the area's **other habitats**.\n" +
        "- **Darwin's finches**: on the **Galapagos Islands** Darwin found many varieties of small black finches on the same island. He reasoned that they all evolved **there**.\n" +
        "- The first finches had **seed-eating** features. From them arose forms with **altered beaks**, which became **insectivorous** and **vegetarian** finches. NCERT calls them one of the best examples.\n" +
        "- **Australian marsupials**: many marsupials, each unlike the others, evolved from **one ancestral stock**, all within the island continent of **Australia**.\n" +
        "- Why the marsupials lasted: by **continental drift** Australia's pouched mammals were cut off and met **no competition** from other mammals.\n" +
        "- A full answer has three parts: the definition, a named example, and what changed in it (for the finches, the beak and the food).",
      table: {
        columns: ["Example", "Ancestor", "Where", "What arose"],
        rows: [
          { cells: ["Darwin's finches", "Seed-eating finch", "Galapagos Islands", "Insect-eating and vegetarian finches with new beaks"] },
          { cells: ["Australian marsupials", "One ancestral marsupial stock", "Australia", "Many marsupials, each different from the others"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Say whether each is adaptive radiation: (i) many lizard species on one island group, all from one ancestor, each living on a different kind of ground; (ii) the wing of a bird and the wing of a butterfly.",
        steps: [
          "(i) One ancestor gives many species spreading into different habitats of one area: this is adaptive radiation.",
          "(ii) Two unrelated groups have wings that do the same job but are built differently: this is analogy, not adaptive radiation.",
        ],
        answer: "(i) Yes, adaptive radiation; (ii) No, these are analogous organs",
      },
      practiceSet: [
        { prompt: "On which islands did Darwin see his finches?", answer: "The Galapagos Islands" },
        { prompt: "What did the ancestral finches eat?", answer: "Seeds" },
        { prompt: "Which feature of the finches changed as they took up new foods?", answer: "The beak" },
        { prompt: "Why did the pouched mammals of Australia survive?", answer: "Continental drift cut them off, so they met no competition from other mammals" },
      ],
      pyqExampleId: "6638b5f0-4f5c-42ba-973e-aaa544fe4e3b",
      traps: [
        {
          title: "The seed-eater came first",
          body: "Insect-eating and vegetarian finches arose from a seed-eating ancestor. Writing that the first finch ate insects reverses the story.",
        },
        {
          title: "Name the place with the example",
          body: "\"Birds with different beaks\" is too vague for the mark. Write Darwin's finches of the Galapagos Islands, or the marsupials of Australia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbev-lookalike",
      name: "Placental and marsupial look-alikes",
      intuition:
        "Two groups that grow up side by side in the same set of homes end up wearing similar outfits. Australia's placental mammals and marsupials each radiated into the same habitats, so each placental ended up with a marsupial twin.",
      definition:
        "- When **more than one adaptive radiation** seems to have happened in one **isolated geographical area** with different habitats, it may be called **convergent evolution**.\n" +
        "- In Australia, the **placental mammals** also radiated into many varieties.\n" +
        "- Each placental variety looks **similar to a corresponding marsupial**. NCERT's pair is the **placental wolf** and the **Tasmanian wolf**, which is a **marsupial**.\n" +
        "- They look alike because **similar habitats** selected **similar features**, not because one is the parent of the other.\n" +
        "- NCERT pictures this as Figure 6.7, the convergent evolution of Australian marsupials and placental mammals.",
      table: {
        columns: ["Point", "Adaptive radiation", "Convergent evolution"],
        rows: [
          { cells: ["How many radiations", "One, from a single stock", "More than one, in one isolated area"] },
          { cells: ["Result", "Many different species from one ancestor", "Unrelated forms that look alike"] },
          { cells: ["NCERT example", "Darwin's finches; Australian marsupials", "Placental wolf and Tasmanian wolf"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In Australia a placental mammal and a marsupial live alike and look alike. Which kind of evolution does this show, and what caused the likeness?",
        steps: [
          "Two separate radiations, one of marsupials and one of placentals, took place in one isolated area.",
          "Similar habitats picked out similar features in both groups.",
        ],
        answer: "Convergent evolution, caused by similar habitats selecting similar features",
      },
      practiceSet: [
        { prompt: "Besides the marsupials, which group of Australian mammals also shows adaptive radiation?", answer: "The placental mammals" },
        { prompt: "What name is given to more than one adaptive radiation in one isolated area?", answer: "Convergent evolution" },
      ],
      pyqExampleId: "945ef1c3-2908-49ed-b46d-b8d89dccdf02",
      traps: [
        {
          title: "Similar does not mean related",
          body: "The placental wolf did not come from the Tasmanian wolf, nor the other way round. Their likeness is convergence, from similar ways of life.",
        },
        {
          title: "Keep the pouch straight",
          body: "The Tasmanian wolf has the pouch: it is the marsupial. The placental wolf is the placental mammal. A swapped answer in a blank is marked wrong.",
        },
      ],
    },
  ],
};
