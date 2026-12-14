import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_CIRCULATION_NOTE: SubtopicNote = {
  subtopicName: "Blood, Heart and Kidneys",
  title: "Blood, Heart and Kidneys",
  oneLineDefinition:
    "Heart chambers in different animals, the path of blood, the bundle of His, the Rh factor, how kidneys make urine and hold pH, and which wastes contain nitrogen.",
  whyItMatters:
    "Ten questions in the bank, five on the heart and blood and five on the kidneys.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbici-heart",
      name: "Heart and blood",
      intuition: "The heart keeps oxygen-rich and oxygen-poor blood apart; more chambers keep them more apart.",
      definition:
        "- Fishes have **2** chambers, amphibians and most reptiles **3**, birds and mammals **4**.\n" +
        "- Blood flows: **right auricle, right ventricle, (lungs), left auricle, left ventricle**.\n" +
        "- The **bundle of His** is specialised **muscle** fibre in the ventricles.\n" +
        "- **Urea** travels dissolved in the **plasma**.\n" +
        "- A second foetus is at risk when an **Rh-negative mother** carries an Rh-positive child.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Statements on 4-, 3- and 2-chambered hearts", "All three correct"], pyqExampleId: "79ddb647-5000-42b1-8df2-91244a98623b" },
          { cells: ["Order of blood flow through the heart", "Right auricle, right ventricle, left auricle, left ventricle"], pyqExampleId: "dabd4d0c-527a-40c3-b4c2-a286f97f8ff7" },
          { cells: ["Bundle of His is a network of", "Muscle fibres only in the ventricle"], pyqExampleId: "a3f130a9-3fab-44b0-8dc7-f48c8294c074" },
          { cells: ["Urea is transported by", "Plasma of the blood"], pyqExampleId: "66dd7d85-def9-4994-88dc-90af9afbfb18" },
          { cells: ["Fatal to the second foetus", "Rh+ father, Rh- mother"], pyqExampleId: "600d3670-9e28-409c-91d0-2d2426f2908a" },
        ],
      },
      pyqExampleId: "dabd4d0c-527a-40c3-b4c2-a286f97f8ff7",
      selfCheckExample: {
        prompt: "Which chamber of the heart pumps blood out to the whole body?",
        steps: ["The right side sends blood to the lungs.", "The left side sends it to the body, through the aorta."],
        answer: "The left ventricle.",
      },
      practiceSet: [{ prompt: "How many chambers does a frog's heart have?", answer: "Three" }],
      traps: [
        {
          title: "The mother must be Rh-negative",
          body: "Trouble comes only when an **Rh-negative mother** carries an Rh-positive child. An Rh-positive mother is never at risk.",
        },
        {
          title: "Muscle, not nerve",
          body: "The bundle of His conducts the beat, but it is made of **cardiac muscle**, not nerve fibre.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbici-kidneys",
      name: "Kidneys and excretion",
      intuition: "The kidneys (मूत्रपिंड) filter the blood, take back what is useful and add what must go.",
      definition:
        "- Urine forms in order: **ultrafiltration, selective reabsorption, tubular secretion**.\n" +
        "- About **1 litre** of blood flows through the kidneys each minute.\n" +
        "- Kidneys hold blood pH by **removing hydrogen ions**.\n" +
        "- Nitrogenous wastes: ammonia, urea, **creatinine**. **Creatine** is kept in muscle.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Sequence of urine formation", "Ultrafiltration, reabsorption, secretion"], pyqExampleId: "b7878430-161f-4c88-b984-c49a94217ae6" },
          { cells: ["Blood flow through the kidneys per minute", "1 litre"], pyqExampleId: "cffedb59-0223-4bf9-bc36-b6bcac57c19b" },
          { cells: ["Kidneys keep pH balance by", "Removing hydrogen ions from blood"], pyqExampleId: "0843d672-81f8-42ac-908a-2a730d9f429c" },
          { cells: ["Not a nitrogenous excretory waste", "Creatine"], pyqExampleId: "f4bc64e3-ab4b-4269-ae55-9164fd0507b5" },
        ],
      },
      pyqExampleId: "b7878430-161f-4c88-b984-c49a94217ae6",
      selfCheckExample: {
        prompt: "In which part of the nephron does ultrafiltration take place?",
        steps: ["Ultrafiltration is the first step.", "It happens where blood first meets the nephron, in a ball of capillaries."],
        answer: "The glomerulus.",
      },
      practiceSet: [{ prompt: "Is creatinine a waste product?", answer: "Yes" }],
      traps: [
        {
          title: "Creatine or creatinine",
          body: "One letter apart. **Creatinine** is excreted; **creatine** is stored in muscle and is not a waste.",
        },
        {
          title: "Filter first",
          body: "Nothing can be reabsorbed before it is filtered. **Ultrafiltration** comes first, secretion last.",
        },
      ],
    },
  ],
};
