import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution",
  title: "Mechanism of Evolution",
  oneLineDefinition:
    "Variation supplies the raw material for evolution: de Vries traced it to sudden large mutations (saltation), and a population must be cut off from its parent stock before it can become a new species.",
  whyItMatters:
    "1 question, a one-mark MCQ from the 2025 Bihar Board paper: the important factor in forming a new species. Know de Vries, the evening primrose and saltation, and how mutation, variation and isolation differ in what they do.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-speciation",
      name: "Mutation, saltation and the splitting of species",
      intuition:
        "Darwin could see that individuals differ but not where the differences come from. De Vries watched new forms of evening primrose appear suddenly and decided that big jumps, not tiny steps, drive evolution. Even so, a new species needs one more thing: its members must stop breeding with the parent stock.",
      definition:
        "- Mendel had described inherited **factors**, but Darwin did not use them, and he gave no source for **variation**.\n" +
        "- **Hugo de Vries**, in the first decade of the twentieth century, worked on **evening primrose** and proposed **mutations**: **large differences that appear suddenly** in a population.\n" +
        "- He held that **mutation causes evolution**, not the small heritable variations Darwin spoke of.\n" +
        "- Mutations are **random and directionless**; Darwinian variations are **small and directional**.\n" +
        "- For Darwin evolution was **gradual**; de Vries called his idea **saltation**, a **single-step large mutation** causing speciation. Later work in **population genetics** settled much of the debate.\n" +
        "- **Isolation** (asked in 2025; the present NCERT book does not name it): when part of a population is cut off from the rest by a barrier such as a mountain or sea (**geographical isolation**), or can no longer mate with it (**reproductive isolation**), variations build up separately and a **new species** forms. Mutation and variation give the raw material; isolation splits one species into two.",
      table: {
        columns: ["Factor", "Its role in forming a species"],
        rows: [
          { cells: ["Mutation", "Makes new, sudden heritable changes"] },
          { cells: ["Variation", "Differences among individuals for selection to act on"] },
          { cells: ["Natural selection", "Keeps the variants that leave more offspring"] },
          { cells: ["Isolation", "Stops interbreeding, so the parts drift apart into separate species"] },
        ],
      },
      selfCheckExample: {
        prompt: "Darwin pictured evolution as slow and gradual. What did de Vries call his opposite idea, and on which plant did he work?",
        steps: [
          "De Vries saw large new forms arise in a single step.",
          "He named this saltation, from his work on evening primrose.",
        ],
        answer: "Saltation (single-step large mutation), from work on evening primrose",
      },
      practiceSet: [
        { prompt: "Are mutations directional or directionless?", answer: "Random and directionless" },
        { prompt: "Name two kinds of isolation that help a new species form.", answer: "Geographical isolation and reproductive isolation" },
        { prompt: "Whose work on inherited factors did Darwin leave out?", answer: "Mendel's" },
      ],
      pyqExampleId: "a5d8dc97-fb3a-47b2-8445-d453962b96cd",
      traps: [
        {
          title: "Raw material against the split",
          body: "Mutation and variation supply the differences, but they do not by themselves make two species. Isolation does that, and it is the answer the board expects for forming a new species.",
        },
        {
          title: "Saltation belongs to de Vries",
          body: "Saltation means a single-step large mutation. It is not Darwin's word, and it is not the founder effect.",
        },
      ],
    },
  ],
};
