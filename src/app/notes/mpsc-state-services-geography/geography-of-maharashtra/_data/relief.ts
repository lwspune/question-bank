import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GM_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Relief, Rivers and Climate",
  title: "Relief, Rivers and Climate",
  oneLineDefinition:
    "The hill ranges of the Maharashtra plateau with the basin south of each, why the Sahyadri edge is curved, the state's confluences and river towns, and its monsoon.",
  whyItMatters:
    "Ten questions in the bank, four of them on the ranges and the Sahyadri. Learn the ranges from north to south with the basin below each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgmre-ranges",
      name: "Ranges of the plateau and the Sahyadri",
      intuition:
        "From north to south the plateau alternates: a hill range, then the river basin to its south, then the next range.",
      definition:
        "- North to south: **Satpuda**, then the **Tapi-Purna** basin; **Satmala-Ajanta**, then the **Godavari**; **Harishchandra-Balaghat**, then the **Bhima**; **Shambhu Mahadev**, then the **Krishna**.\n" +
        "- The **Harishchandra** range lies between the **Pravara** and the **Kukadi**; the **Manjra** flows on the **Balaghat** plateau.\n" +
        "- **Kalsubai**, the highest peak, is in the **Sahyadri**.\n" +
        "- The Sahyadri edge is **curved** because the short Konkan rivers cut back into it by **headward erosion**.",
      table: {
        columns: ["Range", "Basin to its south"],
        rows: [
          { cells: ["Satpuda", "Tapi-Purna"], pyqExampleId: "5fee668d-a9a8-4c6a-8df0-b59e4bac3a93" },
          { cells: ["Satmala-Ajanta", "Godavari"], pyqExampleId: "5fee668d-a9a8-4c6a-8df0-b59e4bac3a93" },
          { cells: ["Harishchandra-Balaghat", "Bhima"], pyqExampleId: "5fee668d-a9a8-4c6a-8df0-b59e4bac3a93" },
          { cells: ["Shambhu Mahadev", "Krishna"], pyqExampleId: "5fee668d-a9a8-4c6a-8df0-b59e4bac3a93" },
          { cells: ["Between Pravara and Kukadi", "Harishchandra range"], pyqExampleId: "c97f10c8-db8a-43c0-ae03-6e5f49fca2f2" },
          { cells: ["Kalsubai is in", "The Sahyadri"], pyqExampleId: "c2dad0c5-d5a2-4f44-9389-c30891d44c80" },
          { cells: ["Why the Sahyadri edge curves", "Headward erosion by Konkan rivers"], pyqExampleId: "caa1d724-3afc-4559-9fb0-2ee82e7d6c61" },
        ],
      },
      pyqExampleId: "5fee668d-a9a8-4c6a-8df0-b59e4bac3a93",
      selfCheckExample: {
        prompt: "Which river basin lies just south of the Harishchandra-Balaghat range?",
        steps: [
          "The Satmala-Ajanta hills have the Godavari to their south.",
          "The next range south, Harishchandra-Balaghat, has the Bhima below it.",
        ],
        answer: "The Bhima basin.",
      },
      practiceSet: [
        { prompt: "On which plateau does the Manjra flow?", answer: "The Balaghat plateau" },
        { prompt: "In which range is Kalsubai?", answer: "The Sahyadri" },
      ],
      traps: [
        {
          title: "Headward, not lateral or downward",
          body: "The options offer three kinds of river erosion. Only **headward** erosion cuts back into the scarp and bends it.",
        },
        {
          title: "All four pairs are right",
          body: "The range-and-basin question has every statement true; choosing only some loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgmre-rivers",
      name: "River towns and confluences",
      intuition:
        "Each confluence town (संगम) stands where a named tributary meets a main river; learn the pair with the town.",
      definition:
        "- River towns: **Dhule** on the **Panzara**, **Pawnar** on the **Dham**, **Sangamner** on the **Pravara**, **Bhusawal** on the **Tapi**.\n" +
        "- Confluences: **Prakashe**, Tapi and Gomati (Gomai); **Mudavad**, Tapi and Panzara; **Mahuli**, Krishna and Venna; **Tulapur**, Bhima and Indrayani.\n" +
        "- No river of Maharashtra flows full all year: all are **rain-fed**, not perennial.",
      table: {
        columns: ["Place", "River"],
        rows: [
          { cells: ["Dhule; Pawnar", "Panzara; Dham"], pyqExampleId: "7d04c10f-ebe1-4d7e-8ce7-327423d4404f" },
          { cells: ["Sangamner; Bhusawal", "Pravara; Tapi"], pyqExampleId: "7d04c10f-ebe1-4d7e-8ce7-327423d4404f" },
          { cells: ["Prakashe; Mudavad", "Tapi-Gomati; Tapi-Panzara"], pyqExampleId: "3bf483f0-6005-421a-aeff-d11140fb4123" },
          { cells: ["Mahuli; Tulapur", "Krishna-Venna; Bhima-Indrayani"], pyqExampleId: "3bf483f0-6005-421a-aeff-d11140fb4123" },
          { cells: ["Perennial river in Maharashtra", "None"], pyqExampleId: "44f51a42-0241-4aa8-9fcb-a372ce108e73" },
        ],
      },
      pyqExampleId: "3bf483f0-6005-421a-aeff-d11140fb4123",
      selfCheckExample: {
        prompt: "At which confluence does the Indrayani meet the Bhima?",
        steps: ["Both rivers are in Pune district.", "They meet at Tulapur."],
        answer: "Tulapur.",
      },
      practiceSet: [
        { prompt: "On which river is Sangamner?", answer: "The Pravara" },
        { prompt: "Which rivers meet at Mahuli?", answer: "The Krishna and the Venna" },
      ],
      traps: [
        {
          title: "Prakashe is Gomati, Mudavad is Panzara",
          body: "Both are Tapi confluences, so the options swap the tributaries. Prakashe takes the **Gomati**; Mudavad the **Panzara**.",
        },
        {
          title: "Godavari is not perennial",
          body: "The Godavari is the state's longest river, but it shrinks in summer. The answer is **none**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgmre-climate",
      name: "The monsoon",
      intuition:
        "Maharashtra's rain comes on one wind, from the Arabian Sea in summer.",
      definition:
        "- The **south-west** monsoon (नैऋत्य मान्सून) blows over Maharashtra from **June to September**.\n" +
        "- The north-east monsoon is the winter wind and brings the state little rain.",
      table: {
        columns: ["Question", "Answer"],
        rows: [{ cells: ["Monsoon of June to September", "South-west"], pyqExampleId: "7adb005f-869f-46b3-a4dc-53b7d038a8ad" }],
      },
      pyqExampleId: "7adb005f-869f-46b3-a4dc-53b7d038a8ad",
      selfCheckExample: {
        prompt: "From which direction do the June-September monsoon winds come?",
        steps: ["They blow in from the Arabian Sea.", "The Arabian Sea lies to the south-west."],
        answer: "The south-west.",
      },
      practiceSet: [{ prompt: "Which monsoon brings Maharashtra its rain?", answer: "The south-west monsoon" }],
      traps: [
        {
          title: "South-west, not south-east",
          body: "The options include **south east**; the summer monsoon over Maharashtra is the **south-west** wind.",
        },
        {
          title: "North-east is winter",
          body: "The north-east monsoon blows in winter and rains mainly on Tamil Nadu.",
        },
      ],
    },
  ],
};
