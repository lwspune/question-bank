import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_ST_TECHNOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Science and Technology",
  title: "Science and Technology",
  oneLineDefinition:
    "Lasers, radar, sonar and lidar, MRI and CT scans, digital signals, the microwave oven, food additives and the Human Genome Project.",
  whyItMatters:
    "Eight questions in the bank, four of them asking which device or signal does which job. Learn the table of devices.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsstte-devices",
      name: "Devices and signals",
      intuition: "Each detecting device sends out one kind of wave and reads what comes back.",
      definition:
        "- **Radar** uses radio waves (detects missiles and aircraft); **sonar** uses sound under water; **lidar** uses laser light to **monitor the environment**.\n" +
        "- A \\(\\mathrm{CO_2}\\) laser can cut stainless steel. Gold plating is done by **electroplating**.\n" +
        "- **MRI** uses magnets and radio waves, not X-ray radiation, and gives thin section images of any part of the body.\n" +
        "- **Digital** signals take values in **discrete steps** and use the **binary** (द्विमान) system.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Statement not true among laser, MRI, radar, sonar uses", "Sonar for gold plating"], pyqExampleId: "50cf062d-c459-4e9b-a651-d4bc43b92045" },
          { cells: ["Laser system for monitoring the environment", "Lidar"], pyqExampleId: "1aa2a6ab-8935-48ae-9c38-065d757bbb36" },
          { cells: ["MRI gives thin section images; CT superior to X-rays and MRI", "Only a"], pyqExampleId: "98dc51a6-3d0a-4158-a3c7-3a5e2b066f95" },
          { cells: ["Digital signals: not continuous, discrete steps, binary, decimal", "a, b and c"], pyqExampleId: "049476a5-0fc0-4689-8ce7-66b7c05a9121" },
        ],
      },
      pyqExampleId: "1aa2a6ab-8935-48ae-9c38-065d757bbb36",
      selfCheckExample: {
        prompt: "A ship wants to find the depth of the sea below it. Radar, sonar or lidar?",
        steps: ["Radio waves and light are soaked up quickly by sea water.", "Sound travels far under water."],
        answer: "Sonar.",
      },
      practiceSet: [
        { prompt: "Which number system do digital signals use?", answer: "Binary" },
        { prompt: "Does MRI use X-rays?", answer: "No, it uses magnets and radio waves" },
      ],
      traps: [
        {
          title: "Sonar is sound, not plating",
          body: "Sonar times echoes of sound under water. Plating silver with gold is **electroplating**, so that statement is the false one.",
        },
        {
          title: "Digital is binary only",
          body: "Digital signals use **binary** 0 and 1, so the statement adding the decimal system is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsstte-food-genes",
      name: "Food technology and the genome",
      intuition: "Microwaves heat food from inside without a flame; the genome project set out to list every human gene.",
      definition:
        "- A **microwave oven** (2.45 GHz) cooks with **no flame**, **destroys fewer nutrients** and can **sterilise** food.\n" +
        "- The **Human Genome Project** (1990) set out to identify the **20,000 to 25,000** human genes and to sequence about **3 billion** base pairs. Cloning animals was never a goal.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Advantages of a microwave oven: no flame, fewer nutrients lost, physical change, sterilisation", "(a), (b) and (d)"], pyqExampleId: "e7372a06-0531-41cd-9f0f-c0b6ec1dc516" },
          { cells: ["Main objective of the Human Genome Project 1990", "Only a: identify 20,000 to 25,000 genes"], pyqExampleId: "c1888894-b0a1-4e07-9e73-1985a60aa2d6" },
        ],
      },
      pyqExampleId: "c1888894-b0a1-4e07-9e73-1985a60aa2d6",
      selfCheckExample: {
        prompt: "Did the Human Genome Project aim to clone a sheep?",
        steps: ["Its goals were to find the genes and read the DNA sequence.", "Cloning was separate work."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "About how many base pairs are in the human genome?", answer: "About 3 billion" }],
      traps: [
        {
          title: "Three billion, not five",
          body: "The human genome has about **3 billion** base pairs. The statement giving 5 billion is wrong, which leaves only (a).",
        },
        {
          title: "A physical change is not an advantage",
          body: "No flame, less nutrient loss and sterilisation are the oven's advantages. A **physical change** in food is not one of them.",
        },
      ],
    },
  ],
};
