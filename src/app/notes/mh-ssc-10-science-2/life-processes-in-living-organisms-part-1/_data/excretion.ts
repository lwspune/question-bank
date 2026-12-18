import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretory System",
  title: "Drawing the Human Excretory System",
  oneLineDefinition:
    "The human excretory system is a pair of kidneys with their renal arteries and veins, two ureters, the urinary bladder and the urethra; a board diagram must show and label each.",
  whyItMatters:
    "One question, from the 2017 board paper, set on the older syllabus: draw a neat labelled diagram of the human excretory system. The present book does not teach it in this chapter, so learn the parts in order from top to bottom.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-excretory",
      name: "Parts to draw and label",
      intuition:
        "Follow the path of urine from where it is made to where it leaves: kidneys, then the tubes down, then the store, then the way out.",
      definition:
        "- Draw a pair of **bean-shaped kidneys**, one on each side of the backbone.\n" +
        "- Show the **renal artery** bringing blood into each kidney and the **renal vein** taking cleaned blood out.\n" +
        "- From each kidney a narrow **ureter** runs down to the single **urinary bladder**.\n" +
        "- The **urethra** leads out from the bladder.\n" +
        "- A labelled diagram carries marks: every part asked must be named with a clear label line.\n" +
        "- Asked in 2017 on the older syllabus; the present book does not cover it.",
      table: {
        columns: ["Part", "Where to draw it"],
        rows: [
          { cells: ["Kidneys", "A pair, one on each side of the backbone"] },
          { cells: ["Renal artery and renal vein", "Joined to each kidney on its inner side"] },
          { cells: ["Ureters", "One tube from each kidney down to the bladder"] },
          { cells: ["Urinary bladder", "A single sac below the kidneys"] },
          { cells: ["Urethra", "The tube leading out of the bladder"] },
        ],
      },
      practiceSet: [
        { prompt: "How many ureters does the human excretory system have?", answer: "Two, one from each kidney" },
        { prompt: "Which blood vessel brings blood into the kidney?", answer: "The renal artery" },
      ],
      pyqExampleId: "d3e925c3-8467-417c-9f3e-75017d6e2b97",
      traps: [
        {
          title: "An unlabelled or half-labelled diagram",
          body: "The marks are for the labels as much as the drawing: name the kidneys, ureters, urinary bladder and urethra at the least.",
        },
      ],
    },
  ],
};
