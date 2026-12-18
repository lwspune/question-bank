import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_PURIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Purification of Colloidal Solutions",
  title: "Purification of Colloids: Dialysis",
  oneLineDefinition:
    "Why a freshly made sol must be purified, and how dialysis, electrodialysis and ultrafiltration remove dissolved electrolytes from it.",
  whyItMatters:
    "1 question, from the 2023 UP Board paper: explain dialysis. Name the membrane, say what passes through it and what does not, and add electrodialysis and the artificial kidney for full marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-dialysis",
      name: "Dialysis, electrodialysis and ultrafiltration",
      intuition:
        "A fresh sol carries dissolved ions left over from its making, and too many of them will coagulate it. A membrane with pores that let ions and small molecules slip through but hold back colloid particles can sieve them out, just as a kidney cleans blood.",
      definition:
        "- **Purification** removes excess electrolytes and other soluble impurities from a sol; a small amount of electrolyte is still needed to keep it stable.\n" +
        "- **Dialysis:** removal of dissolved substances from a colloidal solution by diffusion through a suitable membrane (parchment or cellophane). Ions and small molecules pass through; colloid particles do not. Fresh water flows outside the bag and carries the impurities away.\n" +
        "- **Electrodialysis:** dialysis sped up by applying an electric field across the membrane, when the impurities are electrolytes.\n" +
        "- **Ultrafiltration:** filtering a sol through special filter papers made less porous with collodion, which hold back the colloid particles.\n" +
        "- The **artificial kidney** purifies blood by dialysis.",
      table: {
        columns: ["Method", "How it works", "Use"],
        rows: [
          { cells: ["Dialysis", "Ions diffuse out through a parchment or cellophane membrane", "Removing electrolytes from a sol; artificial kidney"], pyqExampleId: "5b540e28-1876-4092-aca4-88f6f7c474ac" },
          { cells: ["Electrodialysis", "An electric field drives the ions out faster", "When the impurity is an electrolyte"] },
          { cells: ["Ultrafiltration", "Collodion-treated filter paper holds back colloid particles", "Separating the colloid from the medium"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a membrane used in dialysis.", answer: "Parchment or cellophane" },
        { prompt: "How can dialysis be made faster when the impurity is an electrolyte?", answer: "By applying an electric field: electrodialysis" },
        { prompt: "Which medical device works on the principle of dialysis?", answer: "The artificial kidney" },
      ],
      pyqExampleId: "5b540e28-1876-4092-aca4-88f6f7c474ac",
      traps: [
        {
          title: "Colloid particles through the membrane",
          body: "Only ions and small molecules pass through the dialysis membrane; the colloid particles stay inside the bag. That is the whole point of the method.",
        },
        {
          title: "Removing every ion",
          body: "Too long a dialysis removes the ions that keep a lyophobic sol charged, and it coagulates. Purification removes only the excess.",
        },
      ],
    },
  ],
};
