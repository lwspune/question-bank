import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposers break detritus, the dead remains of plants and animals, into carbon dioxide, water and nutrients through fragmentation, leaching, catabolism, humification and mineralisation.",
  whyItMatters:
    "3 questions: a 2-mark answer in 2024 on what decomposition and detritus mean, and one-mark MCQs on mineralisation of humus in 2025 and on detritus in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabec-detritus",
      name: "Decomposition, detritus and the organisms that do it",
      intuition:
        "Nature recycles. Dead leaves and dead animals are not waste: they are the raw material that soil organisms turn back into the simple substances plants take up again.",
      definition:
        "- **Decomposition** is the process in which **decomposers** break down complex organic matter into inorganic substances like **carbon dioxide, water and nutrients**.\n" +
        "- **Detritus** is the dead plant remains such as **leaves, bark and flowers**, and the dead remains of animals, **including fecal matter**. Detritus is the **raw material** for decomposition.\n" +
        "- **Detritivores**, such as the **earthworm**, break detritus into smaller particles. The earthworm is called the farmer's 'friend' because it helps break down organic matter and loosens the soil.\n" +
        "- **Decomposers** are heterotrophic organisms, mainly **fungi and bacteria**, also called **saprotrophs**. They secrete digestive enzymes that break dead matter into simple inorganic materials, which they then absorb.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Detritus", "Dead plant and animal remains, the raw material of decomposition", "Fallen leaves, bark, dead insects, dung"] },
          { cells: ["Detritivore", "Animal that breaks detritus into small particles", "Earthworm"] },
          { cells: ["Decomposer", "Microbe that digests detritus with its enzymes", "Bacteria and fungi"] },
          {
            cells: ["Humus", "Dark, amorphous, colloidal matter formed from detritus in the soil", "A slow-release reservoir of nutrients in soil"],
            noteAmber: "Board 2026 (Exam 1) offered humus as a wrong option for dead leaves, bark and flowers: that is detritus.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Is a living earthworm part of detritus? Is the body of a dead frog part of detritus? Give a reason for each.",
        steps: [
          "Detritus is made of dead remains only, so a living earthworm is not detritus. It is a detritivore that feeds on detritus.",
          "Detritus includes the dead remains of animals, so the dead frog is detritus.",
        ],
        answer: "No for the living earthworm; yes for the dead frog",
      },
      practiceSet: [
        { prompt: "What is the raw material for decomposition?", answer: "Detritus" },
        { prompt: "Name the inorganic substances that decomposition gives.", answer: "Carbon dioxide, water and nutrients" },
      ],
      pyqExampleId: "b9c0adcb-dd55-4351-9fd1-c6c90d04bebe",
      traps: [
        {
          title: "Detritus is not humus",
          body: "Dead leaves, bark and flowers are detritus. Humus is the dark, resistant substance formed from detritus later, during humification in the soil.",
        },
        {
          title: "Detritivore and decomposer are different",
          body: "The earthworm only breaks detritus into small pieces. The chemical breakdown is done by the enzymes of bacteria and fungi.",
        },
        {
          title: "Two terms asked, two definitions needed",
          body: "A 2-mark 'what is meant by' question on two terms gives a mark to each. Define decomposition with its products and detritus with its examples; leaving out either loses a full mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabec-steps",
      name: "Steps of decomposition and what controls its rate",
      intuition:
        "Chop the dead matter, let rain wash out what dissolves, let enzymes digest the rest, then slowly unlock the nutrients stored in humus.",
      definition:
        "- The important steps of decomposition are **fragmentation, leaching, catabolism, humification and mineralisation**.\n" +
        "- Fragmentation, leaching and catabolism **operate simultaneously** on the detritus. **Humification and mineralisation** occur during decomposition **in the soil**.\n" +
        "- **Humus** is **dark coloured and amorphous**, **highly resistant to microbial action**, and decomposes at an extremely slow rate. Being **colloidal**, it serves as a **reservoir of nutrients**.\n" +
        "- Decomposition is largely an **oxygen-requiring** process. It is **slower** when detritus is rich in **lignin and chitin**, and **quicker** when it is rich in **nitrogen and water-soluble substances like sugars**.\n" +
        "- **Temperature and soil moisture** are the most important climatic factors. A **warm and moist** environment favours decomposition; **low temperature and anaerobiosis** inhibit it, so organic matter builds up.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Fragmentation", "Detritivores such as the earthworm break detritus into smaller particles"] },
          { cells: ["Leaching", "Water-soluble inorganic nutrients go down into the soil horizon and are precipitated as unavailable salts"] },
          { cells: ["Catabolism", "Bacterial and fungal enzymes degrade detritus into simpler inorganic substances"] },
          { cells: ["Humification", "A dark, amorphous substance called humus accumulates in the soil"] },
          {
            cells: ["Mineralisation", "Some microbes degrade humus further and inorganic nutrients are released"],
            noteAmber: "Board 2025 asked for this step in a one-mark MCQ.",
            pyqExampleId: "bfaa13d0-c3d2-43de-9199-9c182640a8ce",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A soil scientist finds a dark, colloidal layer in forest soil that microbes attack only very slowly. Name the substance and the step that formed it.",
        steps: [
          "A dark, amorphous, colloidal substance highly resistant to microbial action is humus.",
          "The step that leads to the accumulation of humus is humification.",
        ],
        answer: "Humus, formed by humification",
      },
      practiceSet: [
        {
          prompt: "Which decomposes more slowly: detritus rich in lignin, or detritus rich in sugars?",
          answer: "Detritus rich in lignin (lignin and chitin slow decomposition down)",
        },
        { prompt: "Name two conditions that inhibit decomposition.", answer: "Low temperature and anaerobiosis (lack of oxygen)" },
      ],
      pyqExampleId: "bfaa13d0-c3d2-43de-9199-9c182640a8ce",
      traps: [
        {
          title: "Humification makes humus, mineralisation breaks it",
          body: "Both steps are about humus, so students swap them. Humification forms humus; mineralisation is the slow degradation of humus that releases inorganic nutrients.",
        },
        {
          title: "Catabolism acts on detritus",
          body: "Catabolism is the enzyme breakdown of the detritus itself by bacteria and fungi, not the breakdown of humus.",
        },
        {
          title: "Leaching loses nutrients",
          body: "In leaching, soluble nutrients sink into the soil and become unavailable salts. It does not release nutrients for plants.",
        },
      ],
    },
  ],
};
