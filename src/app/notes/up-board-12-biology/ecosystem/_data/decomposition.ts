import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposers break detritus down into carbon dioxide, water and nutrients by fragmentation, leaching, catabolism, humification and mineralisation, with detritivores such as the earthworm doing the first step.",
  whyItMatters:
    "9 UP Board questions, five of them in 2026. The board asks decomposition and its steps with a diagram, humus, detritus and detritivores with examples, and the names of two decomposers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbec-steps",
      name: "Steps of decomposition and humus",
      intuition:
        "First chop the dead matter up, then wash out what dissolves, digest the rest, and slowly unlock the nutrients stored in humus.",
      definition:
        "- **Decomposition**: decomposers break down complex organic matter into inorganic substances such as **carbon dioxide, water and nutrients**. The earthworm is the farmer's 'friend' because it helps break down organic matter and loosens the soil.\n" +
        "- **Detritus** (dead leaves, bark, flowers, dead remains of animals, fecal matter) is the **raw material** for decomposition.\n" +
        "- The important steps are **fragmentation, leaching, catabolism, humification and mineralisation**. Fragmentation, leaching and catabolism **operate simultaneously** on the detritus.\n" +
        "- **Humification** leads to accumulation of **humus**: a **dark coloured, amorphous** substance, **highly resistant to microbial action**, which decomposes at an extremely slow rate. Being **colloidal**, it serves as a **reservoir of nutrients**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Fragmentation", "Detritivores such as the earthworm break detritus into smaller particles"],
          },
          { cells: ["Leaching", "Water-soluble inorganic nutrients go down into the soil and are precipitated as unavailable salts"] },
          { cells: ["Catabolism", "Bacterial and fungal enzymes degrade detritus into simpler inorganic substances"] },
          { cells: ["Humification", "Humus accumulates in the soil"] },
          {
            cells: ["Mineralisation", "Some microbes degrade humus further, releasing inorganic nutrients"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "After heavy rain, a farmer finds that some soluble nutrients from fallen leaves have gone deep into the soil as salts the crop cannot use. Which step of decomposition is this?",
        steps: [
          "Water-soluble inorganic nutrients move down into the soil horizon.",
          "There they are precipitated as unavailable salts: this is leaching.",
        ],
        answer: "Leaching",
      },
      practiceSet: [
        { prompt: "List the five steps of decomposition.", answer: "Fragmentation, leaching, catabolism, humification and mineralisation" },
        { prompt: "Which three steps act on detritus at the same time?", answer: "Fragmentation, leaching and catabolism" },
      ],
      pyqExampleId: "f30a4dd9-ea05-4b89-9b50-fd3525c44f71",
      traps: [
        {
          title: "Humus is dark and resistant",
          body: "Humus is dark coloured, amorphous and colloidal, and highly resistant to microbial action; it decomposes extremely slowly.",
        },
        {
          title: "Mineralisation acts on humus",
          body: "Mineralisation releases inorganic nutrients from humus. Catabolism is the step in which enzymes degrade the detritus itself.",
        },
        {
          title: "Leached nutrients are not available",
          body: "Leaching carries soluble nutrients down where they are precipitated as unavailable salts.",
        },
      ],
    },
  ],
};
