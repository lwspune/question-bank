import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_OSMOSIS_NOTE: SubtopicNote = {
  subtopicName: "Osmosis and Diffusion",
  title: "Osmosis and Diffusion",
  oneLineDefinition:
    "Osmosis is the movement of water through a semi-permeable membrane into a more concentrated solution; diffusion is the spreading of particles from higher to lower concentration without any membrane.",
  whyItMatters:
    "One question, from the 2017 board paper, set on the older syllabus: the process by which water enters raisins through their membranes. The present book does not teach it in this chapter, so give it little time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-osmosis",
      name: "Osmosis against diffusion",
      intuition:
        "Water tends to move towards the side where there is less water and more dissolved substance. When a membrane stands in the way and lets only water through, that movement is osmosis.",
      definition:
        "- A **semi-permeable membrane** lets water pass but holds back the dissolved substances.\n" +
        "- **Osmosis**: water moves through a semi-permeable membrane from a dilute solution (more water) into a concentrated one (less water).\n" +
        "- **Diffusion**: particles of a gas or dissolved substance spread from a region of higher concentration to one of lower concentration; no membrane is needed.\n" +
        "- **Adsorption** is different again: a substance sticks to a surface; nothing is taken inside.\n" +
        "- Asked in 2017 on the older syllabus; the present book does not cover it.",
      table: {
        columns: ["Point", "Osmosis", "Diffusion"],
        rows: [
          { cells: ["What moves", "Water (the solvent)", "Particles of a gas or dissolved substance"] },
          { cells: ["Membrane", "A semi-permeable membrane is needed", "No membrane is needed"] },
          { cells: ["Direction", "Into the more concentrated solution", "From higher to lower concentration"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of membrane is needed for osmosis?", answer: "A semi-permeable membrane" },
        { prompt: "Oxygen moves into a plant cell from air around it. Name the process.", answer: "Diffusion" },
      ],
      pyqExampleId: "9115035e-6d78-45e3-9cd9-7e129acf1255",
      traps: [
        {
          title: "Confusing absorption, adsorption and osmosis",
          body: "Water entering through a membrane is osmosis. Adsorption is sticking to a surface; absorption is too general for a one-mark answer here.",
        },
      ],
    },
  ],
};
