import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_ECG_NOTE: SubtopicNote = {
  subtopicName: "Electrocardiogram",
  title: "Electrocardiogram (ECG)",
  oneLineDefinition:
    "What an ECG records, where its ten electrodes go, what the P wave, QRS complex and T wave stand for, and what a doctor reads from it.",
  whyItMatters:
    "3 questions, all EASY: one from 2025 and two from 2026. Two ask what the P wave or the QRS complex shows, one asks how many electrodes go on the chest. Three waves and two electrode counts cover the page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-ecg-waves",
      name: "ECG electrodes and waves",
      intuition:
        "Each heartbeat is an electric wave spreading through the heart, and a little of it reaches the skin. Electrodes pick it up and a machine draws it: a small bump as the atria fire, a tall spike as the ventricles fire, a broad hump as the ventricles reset.",
      definition:
        "- An **electrocardiogram (ECG)** is the graph of the electrical changes picked up at the body surface as the impulse passes through the heart wall. It is made by an **electrocardiograph**, which detects and amplifies the signals.\n" +
        "- **Electrodes:** **4 limb electrodes** (two on the arms, two on the legs) and **6 chest electrodes**.\n" +
        "- **P wave:** a small upward bump: **atrial depolarisation**.\n" +
        "- **QRS complex:** a small dip, a tall sharp spike and a dip: **ventricular depolarisation**. Atrial repolarisation is hidden under it.\n" +
        "- **T wave:** small, wide and upward: **ventricular repolarisation**.\n" +
        "- The graph also shows the P-R interval, the S-T segment and the Q-T interval. The **P-R interval** runs from the start of the P wave to the start of the QRS complex: the time the impulse takes from the atria to the ventricles.\n" +
        "- **Uses:** finding faults in the conducting pathway, enlarged chambers, damaged heart muscle, reduced blood supply to the heart muscle and causes of chest pain.",
      table: {
        columns: ["Part of the record", "What it shows"],
        rows: [
          { cells: ["P wave", "Atrial depolarisation"], pyqExampleId: "f0296ba3-6987-446f-912d-6eb00da42771" },
          { cells: ["QRS complex", "Ventricular depolarisation"] },
          { cells: ["T wave", "Ventricular repolarisation"] },
          { cells: ["Limb electrodes", "4 (two arms, two legs)"] },
          { cells: ["Chest electrodes", "6"], pyqExampleId: "21e6f56f-0666-47e4-a21f-9ff427426227" },
        ],
      },
      pyqExampleId: "124fd7c5-e035-43e9-8e97-761cfb2554e1",
      selfCheckExample: {
        prompt: "A doctor suspects the impulse is held up between the atria and the ventricles. Which part of the ECG will she measure?",
        steps: [
          "The P wave marks the atria; the QRS complex marks the ventricles.",
          "The gap from the start of P to the start of QRS is the P-R interval, the atria-to-ventricles travel time.",
        ],
        answer: "The P-R interval.",
      },
      practiceSet: [
        { prompt: "How many electrodes in all are used, counting limbs and chest?", answer: "10 (4 limb and 6 chest)" },
        { prompt: "Which wave of the ECG shows ventricular repolarisation?", answer: "The T wave" },
        { prompt: "What is the instrument that records an ECG called?", answer: "The electrocardiograph (ECG machine)" },
        { prompt: "Under which wave is atrial repolarisation hidden?", answer: "The QRS complex" },
      ],
      traps: [
        {
          title: "QRS is depolarisation",
          body: "The **QRS** complex is ventricular **de**polarisation; ventricular **re**polarisation is the **T** wave. The statement \"QRS shows ventricular repolarisation\" is the usual wrong one.",
        },
        {
          title: "The P wave is not the SA node itself",
          body: "The P wave records the **atrial muscle** depolarising. It is not the firing of the SA node, and the impulse goes **from the SA node to the AV node**, never back.",
        },
      ],
    },
  ],
};
