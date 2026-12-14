import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Mountains, Plateaus and Plains",
  title: "Mountains, Plateaus and Plains",
  oneLineDefinition:
    "The regional divisions of the Himalaya, its ranges and highest peaks, the north-east hills, the Aravalli, the Deccan basalt, the Bhabar and the coastal plains.",
  whyItMatters:
    "Thirteen questions in the bank, five of them on the Himalaya and the north-east hills. The rest are on the peninsula: its hills, plateaus and plains.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgire-himalaya",
      name: "The Himalaya and the north-east hills",
      intuition:
        "The Himalaya is cut into four regions by rivers, and each region is named for the land it overlooks.",
      definition:
        "- West to east: **Punjab Himalaya**, Indus to Sutlej; **Kumaon Himalaya**, Sutlej to Kali; **Nepal Himalaya**, Kali to Tista; **Assam Himalaya**, Tista to Brahmaputra.\n" +
        "- The **Zaskar** range lies between the Karakoram and the Pir Panjal. The Shivalik lies south of the Pir Panjal.\n" +
        "- North-east hills from west to east: **Garo**, **Khasi**, **Jaintia**, then the **Barail** range.\n" +
        "- Height order of three peaks: **Kanchenjunga** (8,586 m), **Nanga Parbat** (8,126 m), **Nanda Devi** (7,816 m).",
      table: {
        columns: ["Division or range", "Where"],
        rows: [
          { cells: ["Punjab Himalaya", "Indus to Sutlej"], pyqExampleId: "85bf6ab9-85e1-4e00-a997-3520547b8885" },
          { cells: ["Kumaon Himalaya", "Sutlej to Kali"], pyqExampleId: "85bf6ab9-85e1-4e00-a997-3520547b8885" },
          { cells: ["Nepal Himalaya", "Kali to Tista"], pyqExampleId: "85bf6ab9-85e1-4e00-a997-3520547b8885" },
          { cells: ["Assam Himalaya", "Tista to Brahmaputra"], pyqExampleId: "85bf6ab9-85e1-4e00-a997-3520547b8885" },
          { cells: ["Between Karakoram and Pir Panjal", "Zaskar"], pyqExampleId: "2e67fca4-ba21-43c0-a27c-e8abfa466ee0" },
          { cells: ["North-east hills, west to east", "Garo, Khasi, Jaintia, Barail"], pyqExampleId: "1fbc6ba2-8d86-4ce7-86bf-86bb5a8a14de" },
        ],
      },
      pyqExampleId: "85bf6ab9-85e1-4e00-a997-3520547b8885",
      selfCheckExample: {
        prompt: "Which division of the Himalaya lies between the Sutlej and the Kali?",
        steps: ["The Punjab Himalaya ends at the Sutlej.", "The next division, up to the Kali, is the Kumaon Himalaya."],
        answer: "The Kumaon Himalaya.",
      },
      practiceSet: [
        { prompt: "Which range lies between the Karakoram and the Pir Panjal?", answer: "The Zaskar" },
        { prompt: "Which of the Garo, Khasi and Jaintia hills is farthest west?", answer: "The Garo hills" },
      ],
      traps: [
        {
          title: "Zaskar, not Shivalik",
          body: "The Shivalik is the outermost range, south of the Pir Panjal. The range **between** the Karakoram and the Pir Panjal is the **Zaskar**.",
        },
        {
          title: "Garo is west, Barail is east",
          body: "Options start the list with Barail or Jaintia. The order runs **Garo, Khasi, Jaintia, Barail**, west to east.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgire-peninsula",
      name: "Peninsular hills, plateaus and plains",
      intuition:
        "The peninsula is old, hard rock; the plains along its edge and at the Himalaya's foot are young deposits.",
      definition:
        "- The **Nilgiri** hills join the Eastern and Western Ghats.\n" +
        "- The **Aravalli** is among the **oldest** fold mountains in the world, rich in marble, granite, zinc and copper, mined for centuries, with the forts of Chittorgarh, Kumbhalgarh and Ranthambore.\n" +
        "- The **Deccan plateau** is made of **basalt**, laid down by lava that poured out and cooled in layers.\n" +
        "- The **Bhabar** (भाबर) is a porous belt of pebbles at the foot of the Shivalik: small streams sink into it, it is **not fit for crops**, and its people are cattle-keeping **Gujjars**.\n" +
        "- The **coastal plains** carry water transport, coconut, fishing and tourism.",
      table: {
        columns: ["Statement", "Answer"],
        rows: [
          { cells: ["Hills joining the Eastern and Western Ghats", "Nilgiri"], pyqExampleId: "7d8c41a0-837d-4c10-a2bf-75440007d68d" },
          { cells: ["Aravalli is one of the youngest fold mountains", "False, one of the oldest"], pyqExampleId: "bd099ff1-958f-48ae-b039-348017066b6a" },
          { cells: ["Deccan plateau rock and its origin", "Basalt, from lava"], pyqExampleId: "749a504f-7e0c-458c-bf96-0ff4d0bc9062" },
          { cells: ["Bhabar is fit for crops", "False"], pyqExampleId: "195c002e-eaa0-42f5-958e-eb4cc0c2c0f6" },
          { cells: ["Water transport, coconut, fishing, tourism", "Coastal plains"], pyqExampleId: "b1293f46-6423-4d1e-a611-8886fd68f3e2" },
        ],
      },
      pyqExampleId: "195c002e-eaa0-42f5-958e-eb4cc0c2c0f6",
      selfCheckExample: {
        prompt: "Why do small streams disappear in the Bhabar?",
        steps: ["The Bhabar is a belt of pebbles and boulders.", "Water seeps straight down through it."],
        answer: "Its ground is so porous that the water sinks in.",
      },
      practiceSet: [
        { prompt: "Of what rock is the Deccan plateau made?", answer: "Basalt" },
        { prompt: "Which hills connect the Eastern and Western Ghats?", answer: "The Nilgiri hills" },
      ],
      traps: [
        {
          title: "Oldest, not youngest",
          body: "Statement (a) calls the Aravalli one of the youngest fold mountains. It is one of the **oldest**; the other three statements are true.",
        },
        {
          title: "The Bhabar grows trees, not crops",
          body: "Two of the three Bhabar statements are true. The one saying it is **suitable for crops** is false.",
        },
      ],
    },
  ],
};
