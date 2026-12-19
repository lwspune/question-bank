import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_COLLOIDS_NOTE: SubtopicNote = {
  subtopicName: "Colloids",
  title: "Colloids: True Solution, Colloid and Suspension",
  oneLineDefinition:
    "A colloid is a mixture whose dispersed particles are larger than in a true solution (about 1 nm) but smaller than in a suspension; the board takes the colloidal range as 1 nm to 100 nm (NCERT gives up to 1000 nm).",
  whyItMatters:
    "1 question, a 2026 MCQ: the size range of colloidal particles. The comparison below also feeds the classification page that follows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-colloid-size",
      name: "Particle size of the three kinds of mixture",
      intuition:
        "Particle size decides everything here. Tiny particles in a true solution pass through any filter and never settle; large ones in a suspension settle on standing; colloidal particles sit between and pass filter paper but not a parchment membrane.",
      definition:
        "- **True solution:** particles below about 1 nm; clear; pass through filter paper and membranes.\n" +
        "- **Colloid:** about 1 nm to 100 nm (NCERT: up to 1000 nm); pass filter paper but not parchment; scatter light (Tyndall effect).\n" +
        "- **Suspension:** above about 100 nm (or 1000 nm); settle on standing; held back by filter paper.\n" +
        "- A colloid has a **dispersed phase** (the particles) and a **dispersion medium** (what they are spread in).",
      table: {
        columns: ["Mixture", "Particle size", "Settles?", "Passes filter paper?"],
        rows: [
          { cells: ["True solution", "Below 1 nm", "No", "Yes"] },
          { cells: ["Colloid", "1 nm to 100 nm", "No", "Yes"] },
          { cells: ["Suspension", "Above 100 nm", "Yes", "No"] },
        ],
      },
      practiceSet: [
        { prompt: "Which kind of mixture shows the Tyndall effect?", answer: "A colloid" },
        { prompt: "Is sugar dissolved in water a colloid?", answer: "No: it is a true solution" },
        { prompt: "What are the two parts of a colloid called?", answer: "Dispersed phase and dispersion medium" },
      ],
      pyqExampleId: "cad7187e-30b6-4b9f-bf25-dea324a189aa",
      traps: [
        {
          title: "Starting the colloid range at 10 nm",
          body: "The colloidal range starts at about 1 nm, where a true solution ends. Options beginning at 10 nm are wrong.",
        },
      ],
    },
  ],
};
