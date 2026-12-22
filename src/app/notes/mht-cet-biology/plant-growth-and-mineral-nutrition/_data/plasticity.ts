import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_PLASTICITY_NOTE: SubtopicNote = {
  subtopicName: "Plasticity",
  title: "Plasticity and Heterophylly: Intrinsic and Environmental",
  oneLineDefinition:
    "Plasticity as a plant's ability to form different structures in response to internal or outside stimuli, shown best by heterophylly, and which plants show each kind.",
  whyItMatters:
    "1 question, from the 24 April 2026 Shift I paper: in which plant's leaves intrinsic plasticity is seen. The answer turns on one split, coriander and cotton (internal) against buttercup (environment), so learn the plant names in their two groups.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-heterophylly",
      name: "Heterophylly: internal or environmental",
      intuition:
        "Look at a young coriander plant and then an old one: the lower leaves are broad, the upper ones fine and feathery, though the plant never moved. Now look at buttercup: its leaves under water are cut into threads and those above water are broad. In coriander the change comes from inside; in buttercup it comes from the surroundings.",
      definition:
        "**Plasticity** is the capacity of being moulded or formed: the ability of a plant to form different kinds of structures in response to environmental (external) or internal stimuli, at different phases of life.\n\n" +
        "- **Heterophylly** is the commonest example: different forms of leaves on the same plant, in different growth phases or under different conditions.\n" +
        "- **Intrinsic (internal) plasticity:** juvenile and mature leaves differ. Examples: **coriander, cotton and larkspur (Delphinium)**.\n" +
        "- **Environmental plasticity:** leaf form changes with habitat, as in **buttercup (Ranunculus)**, whose submerged leaves differ from its aerial ones.",
      table: {
        columns: ["Kind of heterophylly", "Cause", "Examples"],
        rows: [
          { cells: ["Intrinsic", "Change of growth phase, juvenile to adult", "Coriander, cotton, larkspur"] },
          { cells: ["Environmental", "Change of habitat, water to land", "Buttercup (Ranunculus)"] },
        ],
      },
      pyqExampleId: "e1e7e08b-dc22-467b-800d-816afe9ad49e",
      selfCheckExample: {
        prompt: "A buttercup growing at a pond's edge has finely divided leaves under water and broad leaves above it. Is this intrinsic or environmental plasticity?",
        steps: [
          "The two leaf forms follow the medium the leaf grows in, water or air.",
          "A change driven by the surroundings is environmental plasticity.",
        ],
        answer: "Environmental plasticity (environmental heterophylly).",
      },
      practiceSet: [
        { prompt: "Define plasticity in plants.", answer: "The ability to form different kinds of structures in response to internal or environmental stimuli" },
        { prompt: "What is heterophylly?", answer: "Different forms of leaves on the same plant" },
        { prompt: "Name a plant other than coriander that shows intrinsic plasticity.", answer: "Cotton (or larkspur, Delphinium)" },
        { prompt: "Which genus shows environmental heterophylly?", answer: "Ranunculus (buttercup)" },
      ],
      traps: [
        {
          title: "Buttercup is the environmental one",
          body: "Buttercup is the best-known heterophyllous plant, so a hurried student picks it for **intrinsic** plasticity. Its change is **environmental**. For intrinsic, choose **coriander, cotton or larkspur**.",
        },
      ],
    },
  ],
};
