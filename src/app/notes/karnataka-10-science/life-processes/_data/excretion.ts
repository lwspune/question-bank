import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "The Human Excretory System and Plant Wastes",
  oneLineDefinition:
    "Excretion is the removal of harmful nitrogenous wastes; in humans a pair of kidneys filters the blood in nephrons and the urine passes through the ureters to the urinary bladder and out through the urethra.",
  whyItMatters:
    "1 question: in 2024 the paper asked a diagram of the human excretory system with the urinary bladder labelled. How plants get rid of wastes was asked in 2025, filed with transport in human beings.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslp-kidney",
      name: "Kidneys, nephrons and the path of urine",
      intuition:
        "The kidneys are the body's water filters. Blood goes in, the nephrons take out urea and extra water, keep back what is useful, and send the waste down a tube to be stored and passed out.",
      definition:
        "- **Excretion:** the biological process of removing harmful metabolic wastes, such as nitrogenous **urea** or **uric acid**, from the body.\n" +
        "- **Organs:** a pair of **kidneys** (in the abdomen, one on either side of the backbone), a pair of **ureters**, a **urinary bladder** and a **urethra**.\n" +
        "- **Nephron:** the filtration unit of the kidney. A cluster of thin-walled capillaries sits in the cup-shaped **Bowman's capsule**, which collects the filtrate. Each kidney has a large number of nephrons.\n" +
        "- As the filtrate flows along the tube, **glucose, amino acids, salts and a major amount of water** are selectively reabsorbed. The amount of water reabsorbed depends on how much excess water and dissolved waste the body has.\n" +
        "- Urine goes from each kidney down its **ureter** to the **urinary bladder**, where it is stored until released through the **urethra**. The bladder is muscular and under nervous control.\n" +
        "- **Artificial kidney (haemodialysis):** used when kidneys fail; it removes nitrogenous waste from blood by dialysis, but with no reabsorption.\n" +
        "- **Plants** get rid of wastes in other ways: oxygen and carbon dioxide through stomata, excess water by transpiration, wastes stored in vacuoles or in leaves that fall, resins and gums in old xylem, and some wastes released into the soil.",
      table: {
        columns: ["Organ", "Job", "Where it is"],
        rows: [
          { cells: ["Kidneys (two)", "Filter wastes from blood and make urine", "Abdomen, one on either side of the backbone"] },
          { cells: ["Ureters (two)", "Carry urine from each kidney to the bladder", "From each kidney down to the bladder"] },
          { cells: ["Urinary bladder", "Stores urine", "Lower abdomen, below the kidneys"] },
          { cells: ["Urethra", "Carries urine out of the body", "From the bladder to the outside"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the cup-shaped end of the nephron called?", answer: "Bowman's capsule" },
        { prompt: "Name two substances reabsorbed from the filtrate in the nephron.", answer: "Glucose and amino acids (also salts and water)" },
        { prompt: "In what form are some plant wastes stored in old xylem?", answer: "Resins and gums" },
      ],
      pyqExampleId: "5d0b030f-00be-4006-8b2c-2d587e08704e",
      traps: [
        {
          title: "Ureter and urethra confused",
          body: "The ureters (two) run from the kidneys to the bladder. The urethra (one) runs from the bladder to the outside. Label them carefully on the diagram.",
        },
        {
          title: "Kidneys drawn in the wrong place",
          body: "Draw the two bean-shaped kidneys high in the abdomen on either side of the backbone, with the bladder below and between them. A labelled, neat diagram carries the marks.",
        },
        {
          title: "Saying the nephron throws everything out",
          body: "The nephron filters, then takes back useful glucose, amino acids, salts and much water. Only the waste and the extra water leave as urine.",
        },
      ],
    },
  ],
};
