import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_PURIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Purification of Colloidal Solutions",
  title: "Purifying Colloids: Dialysis and Ultrafiltration",
  oneLineDefinition:
    "Dialysis removes dissolved electrolytes from a sol through a parchment or cellophane membrane that lets ions pass but holds back colloidal particles; electrodialysis speeds it with an electric field, and ultrafiltration uses very fine filters.",
  whyItMatters:
    "1 question, a 2023 MCQ: the process that purifies colloidal sols. Its distractors are peptization, coagulation and flocculation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-dialysis",
      name: "Dialysis, electrodialysis and ultrafiltration",
      intuition:
        "A sol made by a chemical method is full of leftover ions that would make it coagulate. A membrane with pores too small for colloidal particles but big enough for ions lets those ions leak away into fresh water.",
      definition:
        "- **Dialysis:** the sol in a parchment or cellophane bag is kept in running water; ions and small molecules diffuse out, colloidal particles stay.\n" +
        "- **Electrodialysis:** an electric field across the membrane drives the ions out faster (only for electrolytes).\n" +
        "- **Ultrafiltration:** filter paper soaked in collodion has pores small enough to hold back colloidal particles.\n" +
        "- The kidneys clean blood by the same idea; an artificial kidney is a dialysis machine.",
      table: {
        columns: ["Process", "What it does to a sol"],
        rows: [
          { cells: ["Dialysis", "Removes dissolved ions (purifies)"] },
          { cells: ["Peptization", "Makes a sol from a precipitate"] },
          { cells: ["Coagulation", "Destroys the sol"] },
        ],
      },
      practiceSet: [
        { prompt: "Which membranes are used in dialysis?", answer: "Parchment or cellophane" },
        { prompt: "How is dialysis made faster?", answer: "By applying an electric field (electrodialysis)" },
        { prompt: "Which body organ works on the principle of dialysis?", answer: "The kidney" },
      ],
      pyqExampleId: "2b7c7119-f5bd-4483-b1f1-9a18e6e87209",
      traps: [
        {
          title: "Flocculation as purification",
          body: "Flocculation and coagulation settle the colloid out, destroying the sol. Purifying it means removing ions: dialysis.",
        },
      ],
    },
  ],
};
