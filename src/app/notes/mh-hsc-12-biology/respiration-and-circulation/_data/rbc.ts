import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_RBC_NOTE: SubtopicNote = {
  subtopicName: "Red Blood Corpuscles",
  title: "Red Blood Corpuscles: Count, Life and Haemoglobin",
  oneLineDefinition:
    "The structure of erythrocytes, their count and life span, where they are made and destroyed, haematocrit and haemoglobin.",
  whyItMatters:
    "The board asked for haematocrit and the terms for a fall in RBCs and a rise in WBCs (2024); the exercise asks which blood cell has no nucleus.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-rbc",
      name: "Erythrocytes",
      intuition:
        "An RBC is a bag of haemoglobin. It throws out its nucleus and mitochondria to make room for more pigment, so it cannot repair itself and lives only about four months.",
      definition:
        "- **Shape:** small, circular, **biconcave** and **enucleated** (no nucleus, no mitochondria) in mammals; the camel and llama are exceptions with nucleated RBCs.\n" +
        "- **Count (total RBC count):** about **5.1 to 5.8 million/mm³** in males and **4.3 to 5.2 million/mm³** in females.\n" +
        "- **Life span:** about **120 days**.\n" +
        "- **Erythropoiesis** (formation): in the **liver and spleen** of the foetus, in the **red bone marrow** of the adult; needs vitamin B₁₂, folic acid and iron, and is stimulated by the kidney hormone **erythropoietin**.\n" +
        "- Old RBCs are destroyed in the **liver and spleen** (graveyard of RBCs).\n" +
        "- **Haematocrit:** the ratio of the volume of RBCs to the total volume of blood; it differs between men and women.\n" +
        "- **Haemoglobin:** about **14 to 17 gm%** in men and **13 to 15 gm%** in women.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Polycythemia", "Increase in the number of RBCs"] },
          { cells: ["Erythrocytopenia", "Decrease in the number of RBCs"] },
          { cells: ["Anaemia", "Fewer RBCs, less haemoglobin, or both"] },
          { cells: ["Enucleated", "Without a nucleus (mature human RBC)"], pyqExampleId: "771978d1-a721-42ac-a789-d00b332a1a78" },
        ],
      },
      pyqExampleId: "d079eca5-5007-467b-9adf-77c055e12bb6",
      selfCheckExample: {
        prompt: "Why do mature human RBCs survive only about 120 days?",
        steps: ["They have no nucleus or mitochondria.", "So they cannot make new proteins to repair themselves."],
        answer: "Without a nucleus they cannot repair themselves, so they wear out and are destroyed in the liver and spleen.",
      },
      practiceSet: [
        { prompt: "Where are RBCs formed in an adult?", answer: "Red bone marrow" },
        { prompt: "Which hormone stimulates RBC production, and which organ makes it?", answer: "Erythropoietin, made by the kidney" },
        { prompt: "Name the graveyard of RBCs.", answer: "Liver and spleen" },
      ],
      traps: [
        {
          title: "Erythrocytopenia and anaemia differ",
          body: "**Erythrocytopenia** is a fall in RBC **number**. **Anaemia** is a fall in RBC number **or** in haemoglobin, or both.",
        },
      ],
    },
  ],
};
