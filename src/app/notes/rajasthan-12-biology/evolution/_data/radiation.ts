import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_RADIATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "Adaptive radiation is the evolution of many species from one starting point in a geographical area, spreading into its different habitats; the book's examples are the finches Darwin saw and Australia's marsupials.",
  whyItMatters:
    "2 questions, both from board papers: a short answer in 2023 asking you to explain adaptive radiation with an example, and a fill in the blank in 2026 that wants the word convergent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbev-finches",
      name: "Darwin's finches",
      intuition:
        "Picture one kind of bird landing on an island where nobody else eats insects or leaves. Over many generations its descendants take up each unused way of feeding, and their beaks change to match.",
      definition:
        "- On the **Galapagos Islands** Darwin saw small black birds, later named **Darwin's finches**, in many varieties on the same island. He guessed all of them had evolved **on that island**.\n" +
        "- The **ancestor was seed-eating**. Forms with **changed beaks** arose from it and became **insect-eating** (insectivorous) and **vegetarian** finches.\n" +
        "- **Adaptive radiation**: different species evolving in one geographical area **from a single point**, spreading outwards into its **different habitats**.\n" +
        "- The finches are one of the best examples. The **Australian marsupials** are a second: many different marsupials arose from **one ancestral stock**, all inside the Australian island continent.\n" +
        "- A short answer is complete with three parts: the definition, a named example, and one line on what changed (the beak and the food).",
      table: {
        columns: ["Example", "Starting form", "What it gave rise to"],
        rows: [
          { cells: ["Darwin's finches, Galapagos Islands", "A seed-eating finch", "Insect-eating and vegetarian finches with different beaks"] },
          { cells: ["Australian marsupials", "One ancestral marsupial stock", "Many different marsupials across Australia"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A single kind of beetle reaches a group of empty islands. Its descendants become leaf-eaters, wood-borers and hunters of other insects, each with different mouthparts. Name the process and say why it fits.",
        steps: [
          "All the new kinds came from one starting form.",
          "They spread into different habitats and ways of feeding in one geographical area.",
          "That is the definition of adaptive radiation.",
        ],
        answer: "Adaptive radiation: many species from one ancestor, radiating into different habitats",
      },
      practiceSet: [
        { prompt: "What did the ancestor of Darwin's finches feed on?", answer: "Seeds" },
        { prompt: "Which part of the finches changed most as new forms arose?", answer: "The beak" },
        { prompt: "Give the second NCERT example of adaptive radiation.", answer: "The Australian marsupials" },
      ],
      pyqExampleId: "aaf3a790-ae9e-4442-bf4f-cc311920226e",
      traps: [
        {
          title: "The ancestor ate seeds",
          body: "The original finch was a seed-eater. Insect-eating and vegetarian finches are its descendants, not its ancestors.",
        },
        {
          title: "A definition without an example loses marks",
          body: "\"Explain with example\" wants a named example. Write Darwin's finches of the Galapagos Islands, not just \"birds on an island\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbev-convergent",
      name: "Convergent evolution in Australia",
      intuition:
        "Australia was cut off, so two separate groups of mammals each radiated into the same set of habitats. Living the same kind of life, they ended up looking alike without being close relatives.",
      definition:
        "- When **more than one adaptive radiation** seems to have happened in **one isolated geographical area** (with different habitats), it is called **convergent evolution**.\n" +
        "- In Australia, the **marsupials** radiated from one ancestral stock, and the **placental mammals** there radiated too.\n" +
        "- Each placental form came to look **similar** to a matching marsupial. NCERT's example is the **placental wolf** and the **Tasmanian wolf**, a marsupial.\n" +
        "- The two look alike because similar habitats selected similar features, not because they share a recent ancestor.",
      table: {
        columns: ["Term", "What happens", "Example"],
        rows: [
          { cells: ["Adaptive radiation", "One stock radiates into many habitats of one area", "Darwin's finches"] },
          { cells: ["Convergent evolution", "Two or more radiations in one isolated area give look-alikes", "Placental wolf and Tasmanian wolf"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A placental wolf and a Tasmanian wolf look much alike. Is one descended from the other? Explain in one line.",
        steps: [
          "The Tasmanian wolf is a marsupial; the placental wolf is a placental mammal.",
          "Each came from its own adaptive radiation in Australia, and similar habitats selected similar features.",
        ],
        answer: "No: they arose in separate radiations and look alike through convergent evolution",
      },
      practiceSet: [
        { prompt: "Which marsupial does NCERT pair with the placental wolf?", answer: "The Tasmanian wolf" },
        { prompt: "Name the two groups of mammals that radiated in Australia.", answer: "Marsupials and placental mammals" },
      ],
      pyqExampleId: "3891122a-fdb6-434c-a84c-7bb6b9cffa77",
      traps: [
        {
          title: "Look-alike is not close kin",
          body: "Similar Australian marsupials and placentals did not descend from one another. Their likeness comes from similar habitats, which is convergence.",
        },
        {
          title: "Tasmanian wolf is the marsupial",
          body: "Of the wolf pair, the Tasmanian wolf is the pouched marsupial and the placental wolf is the placental mammal. Do not swap them in a table.",
        },
      ],
    },
  ],
};
