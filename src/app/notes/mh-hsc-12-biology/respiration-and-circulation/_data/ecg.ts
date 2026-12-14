import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_ECG_NOTE: SubtopicNote = {
  subtopicName: "Electrocardiogram",
  title: "The Electrocardiogram: P, QRS and T",
  oneLineDefinition:
    "How an ECG records the heart's electrical activity, where the electrodes go, and what the P wave, QRS complex and T wave mean.",
  whyItMatters:
    "The board asked for the cardiac cycle with a labelled ECG and the meaning of the P wave and QRS complex (2026); the exercise asks which wave shows atrial depolarization.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-ecg",
      name: "Reading an ECG",
      intuition:
        "Each wave on an ECG is a burst of electricity just before a chamber contracts or as it recovers: a small bump for the atria, a tall spike for the ventricles, a rounded bump as the ventricles reset.",
      definition:
        "An **electrocardiogram (ECG)** is a graph of the electrical changes in the heart during a cardiac cycle, recorded by an **electrocardiograph**.\n" +
        "- **Electrodes:** four on the limbs (two arms, two legs) and **six on the chest**.\n" +
        "- **P wave:** a small upward wave: **atrial depolarization**.\n" +
        "- **QRS complex:** a small dip, a sharp tall spike, then a dip: **ventricular depolarization**.\n" +
        "- **T wave:** small, wide and upward: **ventricular repolarization**.\n\n" +
        "Depolarization comes just before contraction; repolarization comes with relaxation. Changes in the shape or timing of the waves help doctors diagnose heart disease.",
      table: {
        columns: ["Wave", "Represents"],
        rows: [
          { cells: ["P wave", "Atrial depolarization"], pyqExampleId: "91184512-5b87-4942-90f3-6dcbfb97b393" },
          { cells: ["QRS complex", "Ventricular depolarization"] },
          { cells: ["T wave", "Ventricular repolarization"] },
        ],
      },
      pyqExampleId: "2fb0b5f4-b517-4e0a-ac77-323de78b55b7",
      selfCheckExample: {
        prompt: "Why is there no separate wave for atrial repolarization on a normal ECG?",
        steps: ["Atrial repolarization happens at the same time as ventricular depolarization.", "The much larger QRS complex hides it."],
        answer: "It is hidden inside the QRS complex.",
      },
      practiceSet: [
        { prompt: "How many electrodes are placed on the chest?", answer: "Six" },
        { prompt: "What does the T wave represent?", answer: "Ventricular repolarization" },
      ],
      traps: [
        {
          title: "QRS is the ventricles",
          body: "The tall **QRS** spike belongs to the **ventricles** (depolarization), not the atria. The atria have only the small **P** wave.",
        },
      ],
    },
  ],
};
