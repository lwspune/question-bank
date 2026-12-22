import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_PLANT_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Plant Growth",
  title: "Plant Growth: Quantitative and Qualitative Change, Meristems",
  oneLineDefinition:
    "Growth as a permanent, irreversible increase in bulk with a change of form, its quantitative and qualitative sides, and the three meristems where it happens.",
  whyItMatters:
    "1 question, from the 9 April 2025 Shift I paper: pick the qualitative change from a list of increases. The other three options were all measurable increases, so the skill is telling a change in kind from a change in amount.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-growth-kinds",
      name: "Quantitative and qualitative growth",
      intuition:
        "A seedling gets taller, heavier and gains more cells: you can measure each of these with a scale or a balance. It also gains new kinds of cells (xylem, guard cells, root hairs) that were not there before. The first set is the amount of growth; the second is the kind of growth.",
      definition:
        "**Growth** is a permanent, irreversible increase in the bulk of an organism, accompanied by a change of form.\n\n" +
        "- **Quantitative side:** an increase in length, breadth, size, volume, body mass, dry weight or number of cells. It is the end product of successful metabolism.\n" +
        "- **Qualitative side:** a change in the nature of the plant. **Development** is an ordered change; **differentiation** takes cells to a higher, more complex state.\n" +
        "- In vascular plants growth is **indeterminate** and goes on all life, but only in **meristems**. Root and stem grow indefinitely; leaves, flowers and fruits are **determinate** and stop at a fixed size. Unicellular plants grow uniformly and determinately.",
      table: {
        columns: ["Meristem", "Where it lies", "What it adds"],
        rows: [
          { cells: ["Apical", "Tips of root and shoot", "Length or height; primary growth"] },
          { cells: ["Intercalary", "At the node or base of the internode", "Length of internodes; leaf primordia and lateral buds"] },
          { cells: ["Lateral (vascular cambium)", "Strip in the vascular bundles of dicot and gymnosperm stems", "Girth, by adding secondary vascular tissue"] },
        ],
      },
      pyqExampleId: "2c2b2e1f-f3d9-44f1-beed-cf0106dd029b",
      selfCheckExample: {
        prompt: "A sugarcane stem lengthens mainly at the base of each internode, not only at its tip. Which meristem is at work there, and what else does that meristem form?",
        steps: [
          "Growth at the node or base of the internode is the job of the intercalary meristem.",
          "The book adds that it forms leaf primordia and lateral buds.",
        ],
        answer: "The intercalary meristem; it also forms leaf primordia and lateral buds.",
      },
      practiceSet: [
        { prompt: "Which meristem makes the stem thicker?", answer: "The lateral meristem (vascular cambium)" },
        { prompt: "Is the growth of a leaf determinate or indeterminate?", answer: "Determinate: it stops at a genetically fixed size" },
        { prompt: "To which regions is growth restricted in a vascular plant?", answer: "The meristems, where new cells are formed all the time" },
        { prompt: "Name the two sides of growth.", answer: "Quantitative (increase in amount) and qualitative (change in kind)" },
      ],
      traps: [
        {
          title: "More cells is still quantitative",
          body: "A hurried student calls an **increase in cell number** qualitative because cells are involved. It is a count, so it is **quantitative**. Only **differentiation** (new kinds of cells) is qualitative.",
        },
        {
          title: "Plants grow all life, organs do not",
          body: "The plant body has **indeterminate** growth, but leaves, flowers and fruits are **determinate**. An option saying every plant organ grows without limit is false.",
        },
      ],
    },
  ],
};
