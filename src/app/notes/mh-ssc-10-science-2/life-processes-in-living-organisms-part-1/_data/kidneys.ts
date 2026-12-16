import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_KIDNEYS_NOTE: SubtopicNote = {
  subtopicName: "Excretory System in Human Beings",
  title: "Functions of the Kidney, Ureter and Urinary Bladder",
  oneLineDefinition:
    "The kidneys filter the blood and form urine, the ureters carry urine down to the urinary bladder, the bladder stores it, and the urethra lets it out of the body.",
  whyItMatters:
    "One question, from the 2018 board paper, set on the older syllabus: a labelled diagram of the human excretory system with the functions of the kidney, ureter and urinary bladder. The present book does not teach it in this chapter, so learn one line for each organ.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-kidneys",
      name: "What each excretory organ does",
      intuition:
        "Think of a water purifier with a pipe, a tank and a tap. The kidneys clean the blood, the ureters are the pipes, the bladder is the tank and the urethra is the tap.",
      definition:
        "- **Kidney**: the main excretory organ. It filters the blood, removes nitrogenous wastes (such as urea), excess water and salts, and forms **urine**; useful substances go back into the blood.\n" +
        "- **Ureter**: a narrow tube from each kidney that carries urine down to the bladder.\n" +
        "- **Urinary bladder**: a muscular sac that **stores urine** for a time.\n" +
        "- **Urethra**: the tube through which urine is passed out of the body.\n" +
        "- Asked in 2018 on the older syllabus; the present book does not cover it.",
      table: {
        columns: ["Organ", "Function"],
        rows: [
          { cells: ["Kidney", "Filters blood and forms urine"] },
          { cells: ["Ureter", "Carries urine from the kidney to the bladder"] },
          { cells: ["Urinary bladder", "Stores urine"] },
          { cells: ["Urethra", "Passes urine out of the body"] },
        ],
      },
      practiceSet: [
        { prompt: "Through which tube is urine passed out of the body?", answer: "The urethra" },
        { prompt: "Name one nitrogenous waste removed by the kidneys.", answer: "Urea" },
      ],
      pyqExampleId: "c1cfb71f-4e79-4884-a601-33f10f6da2b0",
      traps: [
        {
          title: "Saying the ureter stores urine",
          body: "The ureter only carries urine. The urinary bladder stores it.",
        },
      ],
    },
  ],
};
