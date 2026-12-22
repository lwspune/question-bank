import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transport, Industry and Cities of Bihar",
  title: "Transport, Industry and Cities of Bihar",
  oneLineDefinition:
    "Bihar is joined to the rest of India by rail, road, river and air; Hajipur is the headquarters of the East Central Railway, Barauni has an oil refinery, and sugar mills stand in the cane belt of north Bihar.",
  whyItMatters:
    "1 question: an MCQ in the 2026 paper on which railway zone has its headquarters at Hajipur. Learn the zone with its city, and the main industries with their places.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgb-railway-zones",
      name: "Railway zones, industries and links of Bihar",
      intuition:
        "Indian Railways is divided into zones, each run from a headquarters city, like the branches of a big bank. The zone that runs most of Bihar's lines is run from Hajipur, just across the Ganga from Patna.",
      definition:
        "- **Railways:** most of Bihar's lines belong to the **East Central Railway**, with its headquarters at **Hajipur**. Other zones are run from other cities: North Central from **Prayagraj**, Eastern from **Kolkata**, North Eastern from **Gorakhpur**.\n" +
        "- **Roads and bridges:** the **Mahatma Gandhi Setu** across the Ganga joins Patna and Hajipur.\n" +
        "- **Air:** Patna and Gaya have the state's main airports.\n" +
        "- **Industries:** an **oil refinery at Barauni** (Begusarai), **sugar mills** in the cane belt of north Bihar such as West Champaran, and small industries based on farm produce.\n" +
        "- **Cities:** **Patna** is the capital and the largest city; Gaya, Bhagalpur and Muzaffarpur are other big centres.",
      table: {
        columns: ["Railway zone", "Headquarters"],
        rows: [
          {
            cells: ["East Central Railway", "Hajipur (Bihar)"],
            noteAmber: "Board 2026 asked which railway zone has its headquarters at Hajipur: the East Central Railway.",
          },
          { cells: ["North Central Railway", "Prayagraj"] },
          { cells: ["Eastern Railway", "Kolkata"] },
          { cells: ["North Eastern Railway", "Gorakhpur"] },
        ],
      },
      practiceSet: [
        { prompt: "Which bridge across the Ganga joins Patna and Hajipur?", answer: "The Mahatma Gandhi Setu" },
        { prompt: "Where in Bihar is there an oil refinery?", answer: "Barauni, in Begusarai district" },
        { prompt: "Which city is the headquarters of the Eastern Railway?", answer: "Kolkata" },
      ],
      pyqExampleId: "e0e1c5ac-31b7-46ac-8adb-7840d17b44af",
      traps: [
        {
          title: "Mixing up East Central and North Eastern",
          body: "East Central Railway is run from Hajipur. North Eastern Railway is run from Gorakhpur in Uttar Pradesh. Read the two words of the zone's name carefully.",
        },
      ],
    },
  ],
};
