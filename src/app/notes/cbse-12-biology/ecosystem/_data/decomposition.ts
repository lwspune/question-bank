import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposers break detritus down into carbon dioxide, water and nutrients by fragmentation, leaching, catabolism, humification and mineralisation; the rate depends on what the detritus is made of and on temperature and moisture.",
  whyItMatters:
    "14 questions, 10 of them from board papers: two in 2023, three each in 2024 and 2025, and two in 2026. The board asks for the steps in order, the features of humus, and which detritus or soil decomposes faster.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbec-steps",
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
            pyqExampleId: "4aee983a-8d18-43e3-ba87-855fe8810a8a",
            noteAmber: "NCERT exercise: common detritivores.",
          },
          { cells: ["Leaching", "Water-soluble inorganic nutrients go down into the soil and are precipitated as unavailable salts"] },
          { cells: ["Catabolism", "Bacterial and fungal enzymes degrade detritus into simpler inorganic substances"] },
          { cells: ["Humification", "Humus accumulates in the soil"] },
          {
            cells: ["Mineralisation", "Some microbes degrade humus further, releasing inorganic nutrients"],
            pyqExampleId: "ff3145fc-9dcb-4780-8f57-ac55487ca031",
            noteAmber: "Board 2025: what mineralisation releases.",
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
      pyqExampleId: "df48b167-e4ec-4c8e-bdae-8fda48074ef6",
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
    {
      kind: "reference" as const,
      slug: "cbbec-rate",
      name: "What controls the rate of decomposition",
      intuition:
        "Easy food and warm, damp, airy soil make microbes work fast; tough material, cold or lack of air slows them.",
      definition:
        "- Decomposition is **largely an oxygen-requiring process**.\n" +
        "- Its rate is controlled by the **chemical composition of detritus** and by **climatic factors**.\n" +
        "- In a given climate, decomposition is **slower** if detritus is rich in **lignin and chitin**, and **quicker** if it is rich in **nitrogen** and **water-soluble substances like sugars**.\n" +
        "- **Temperature and soil moisture** are the most important climatic factors, acting through the activity of soil microbes.\n" +
        "- A **warm and moist** environment favours decomposition; **low temperature** and **anaerobiosis** inhibit it, so organic matter builds up.",
      table: {
        columns: ["Climatic condition", "Effect on decomposition"],
        rows: [
          {
            cells: ["Warm and moist", "Favours it"],
            pyqExampleId: "828f2f55-aeb1-48c5-957b-832ed7d9b472",
            noteAmber: "Board 2024: how detritus and temperature affect the rate.",
          },
          { cells: ["Low temperature", "Inhibits it; organic matter builds up"] },
          { cells: ["Anaerobiosis (no oxygen)", "Inhibits it; organic matter builds up"] },
        ],
      },
      selfCheckExample: {
        prompt: "Leaves fall into a waterlogged, cold marsh and into a warm, moist forest floor. Where will they decompose faster, and why?",
        steps: [
          "Decomposition needs oxygen and is favoured by warmth and moisture.",
          "The marsh is cold and waterlogged, so it is short of oxygen; the forest floor is warm and moist.",
        ],
        answer: "On the warm, moist forest floor; cold and lack of oxygen inhibit decomposition in the marsh",
      },
      practiceSet: [
        { prompt: "Name the two most important climatic factors controlling decomposition.", answer: "Temperature and soil moisture" },
        { prompt: "Name two substances that make detritus decompose quickly.", answer: "Nitrogen and water-soluble substances like sugars" },
      ],
      pyqExampleId: "84cc906f-c3ae-4e3c-9544-986925b337f8",
      traps: [
        {
          title: "Lignin and chitin slow it down",
          body: "Detritus rich in lignin and chitin decomposes slowly; detritus rich in nitrogen and sugars decomposes quickly.",
        },
        {
          title: "Oxygen matters",
          body: "Decomposition is largely aerobic, so anaerobic conditions inhibit it and organic matter accumulates.",
        },
      ],
    },
  ],
};
