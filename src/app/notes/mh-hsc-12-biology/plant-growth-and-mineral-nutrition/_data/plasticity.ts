import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_PLASTICITY_NOTE: SubtopicNote = {
  subtopicName: "Plasticity",
  title: "Plasticity and Heterophylly",
  oneLineDefinition:
    "The ability of a plant to form different structures in response to its surroundings or stage of life, shown by heterophylly.",
  whyItMatters:
    "One question, from the 2026 board paper: explain the term plasticity. Give the definition and the heterophylly examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-plasticity",
      name: "Plasticity",
      intuition:
        "The same plant can grow different-looking leaves: one shape when young and another when old, or one shape under water and another in air.",
      definition:
        "**Plasticity** is the capacity of being moulded or formed: the ability of plants to form **different kinds of structures** in response to different environmental (external) or internal stimuli, in various phases of life.\n\n" +
        "**Heterophylly** (different forms of leaves on the same plant) is the example:\n" +
        "- **Intrinsic (developmental):** juvenile and mature leaves differ, as in **cotton**, **coriander** and **larkspur** (*Delphinium*).\n" +
        "- **Environmental:** leaves differ with habitat, as in **buttercup** (*Ranunculus*), whose submerged and aerial leaves differ.",
      table: {
        columns: ["Kind of heterophylly", "Example"],
        rows: [
          { cells: ["Intrinsic (with age)", "Cotton, coriander, larkspur"] },
          { cells: ["Environmental (with habitat)", "Buttercup (*Ranunculus*)"] },
        ],
      },
      pyqExampleId: "0827bcf8-3df3-462f-9bde-5d8fc877138f",
      selfCheckExample: {
        prompt: "A water plant has finely divided leaves under water and broad leaves above it. Is this plasticity?",
        steps: ["The same plant forms different leaves.", "The difference is caused by the environment."],
        answer: "Yes: environmental heterophylly, a form of plasticity.",
      },
      practiceSet: [
        { prompt: "Define plasticity.", answer: "The ability of plants to form different structures in response to environmental or internal stimuli" },
        { prompt: "Give an example of heterophylly due to environment.", answer: "Buttercup (*Ranunculus*)" },
      ],
      traps: [
        {
          title: "Coriander and cotton are intrinsic",
          body: "In **cotton and coriander** the leaf change comes with **age** (intrinsic); in **buttercup** it comes with **habitat** (environmental).",
        },
      ],
    },
  ],
};
