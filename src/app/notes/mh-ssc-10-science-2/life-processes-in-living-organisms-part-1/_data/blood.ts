import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Transport of Materials and Blood",
  title: "Haemoglobin and Its Deficiency",
  oneLineDefinition:
    "Haemoglobin is a protein of the blood that carries oxygen to the cells; too little of it means less oxygen, less energy from cellular respiration and the condition called anaemia.",
  whyItMatters:
    "One question, from the 2017 board paper, set on the older syllabus: what happens when the body lacks haemoglobin. The present book names haemoglobin only as a protein of the blood, so link the answer to oxygen and energy and keep it short.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-haemoglobin",
      name: "What a shortage of haemoglobin does",
      intuition:
        "Haemoglobin is the oxygen carrier. Fewer carriers means fewer deliveries of oxygen to the cells, and the cells cannot run aerobic respiration fully, so the person runs low on energy.",
      definition:
        "- **Haemoglobin** is one of the proteins the body makes for the **blood** (the other the book names is antibodies).\n" +
        "- It carries **oxygen** to the cells, where oxygen is needed for the complete oxidation of glucose.\n" +
        "- If haemoglobin is deficient, the cells get **less oxygen**, **less energy** is produced, and the person feels **tired and weak**. This condition is **anaemia**.\n" +
        "- Asked in 2017 on the older syllabus; the present book does not teach transport of materials.",
      table: {
        columns: ["Step", "What follows"],
        rows: [
          { cells: ["Less haemoglobin", "Blood carries less oxygen"] },
          { cells: ["Less oxygen reaches cells", "Less glucose is fully oxidised, so less energy"] },
          { cells: ["Less energy", "Tiredness, weakness, breathlessness"] },
          { cells: ["Name of the condition", "Anaemia"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the condition caused by a deficiency of haemoglobin.", answer: "Anaemia" },
        { prompt: "Which gas does haemoglobin carry to the cells?", answer: "Oxygen" },
      ],
      pyqExampleId: "09d5aaa3-678b-480b-906e-9dbec10c99c9",
      traps: [
        {
          title: "Naming the disease without the reason",
          body: "For a consequences question, link each step: less haemoglobin, less oxygen, less energy, then anaemia.",
        },
      ],
    },
  ],
};
