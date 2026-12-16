import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GE_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Rivers, Mountains and Soil",
  title: "Rivers, Mountains and Soil",
  oneLineDefinition:
    "India's rivers carry big dams and old cities on their banks, its mountains run in long ranges, and its soils differ from place to place.",
  whyItMatters:
    "Nine questions are here: five EASY and four MODERATE. Four ask about rivers (the longest river of south India, the river of the Bhakra Nangal dam, and the rivers at Kolkata and Ayodhya) and five about mountains and soil (the Sahyadris, Nanda Devi, a mountain range, walking on mountain paths, and black soil).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6geri-rivers",
      name: "Rivers, dams and river cities",
      intuition:
        "Long ago people built towns beside rivers for water, farming and travel. So many famous cities sit on a river bank, and big dams are built across rivers to store water and make electricity.",
      definition:
        "- The **Ganga** is the longest river of India. The **Godavari** is the longest river of south India, so it is called the **Dakshin Ganga**.\n" +
        "- The **Bhakra Nangal** dam is built on the **Sutlej**. The **Hirakud** dam is on the Mahanadi.\n" +
        "- **Kolkata** stands on the **Hooghly**, a branch of the Ganga in West Bengal.\n" +
        "- **Ayodhya** stands on the **Saryu** (Sarayu) in Uttar Pradesh.",
      table: {
        columns: ["City", "River"],
        rows: [
          { cells: ["Kolkata", "Hooghly"] },
          { cells: ["Ayodhya", "Saryu"] },
          { cells: ["Varanasi", "Ganga"] },
          { cells: ["Patna", "Ganga"] },
          { cells: ["Delhi", "Yamuna"] },
          { cells: ["Agra", "Yamuna"] },
          { cells: ["Ahmedabad", "Sabarmati"] },
          { cells: ["Lucknow", "Gomti"] },
        ],
      },
      selfCheckExample: {
        prompt: "On which river does Kolkata stand?",
        steps: ["Kolkata lies on the Hooghly, a branch of the Ganga."],
        answer: "The Hooghly",
      },
      practiceSet: [
        { prompt: "Which river is called the Dakshin Ganga?", answer: "The Godavari" },
        { prompt: "On which river is the Bhakra Nangal dam built?", answer: "The Sutlej" },
        { prompt: "On which river does Agra stand?", answer: "The Yamuna" },
        { prompt: "Which is the longest river of India?", answer: "The Ganga" },
      ],
      pyqExampleId: "d050bd9c-2758-44cf-87c8-1e03570f0570",
      traps: [
        {
          title: "Kolkata is on the Hooghly",
          body: "The Hooghly is a branch of the Ganga, and Kolkata stands on the Hooghly. Pick the Hooghly when both are options.",
        },
        {
          title: "Longest in India and longest in the south",
          body: "The Ganga is the longest river of India. The Godavari is the longest river of south India.",
        },
        {
          title: "Bhakra Nangal and Hirakud",
          body: "Bhakra Nangal is on the Sutlej in the north. Hirakud is on the Mahanadi in Odisha.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6geri-mountains",
      name: "Mountains, hills and soils",
      intuition:
        "Mountains rarely stand alone; they come in long lines called ranges. Paths on them are steep and rocky. Down on the ground, the colour and kind of soil change from region to region.",
      definition:
        "- Mountains arranged in a line make a **range**, like the Himalayan range.\n" +
        "- The **Western Ghats** run along India's west coast and are also called the **Sahyadris**. The Eastern Ghats run along the east coast.\n" +
        "- **Nanda Devi**, one of India's highest peaks, is in the Himalayas in **Uttarakhand**.\n" +
        "- Mountain paths are **steep, rocky and uneven**, so people from the flat plains find them hard to walk on.\n" +
        "- **Black soil** is also called **regur** soil or black cotton soil; it is good for growing cotton.",
      table: {
        columns: ["Soil", "Other name or feature", "Good for"],
        rows: [
          { cells: ["Black soil", "regur, black cotton soil", "cotton"] },
          { cells: ["Alluvial soil", "brought by rivers; the most fertile", "wheat, rice, sugarcane"] },
          { cells: ["Red soil", "red because of iron", "millets, pulses"] },
          { cells: ["Laterite soil", "found in hot, rainy places", "tea, coffee, cashew"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is another name for the Western Ghats?",
        steps: ["The hills along India's west coast are called the Sahyadris."],
        answer: "The Sahyadris",
      },
      practiceSet: [
        { prompt: "What is a line of mountains called?", answer: "A range" },
        { prompt: "In which state is the peak Nanda Devi?", answer: "Uttarakhand" },
        { prompt: "What is black soil also called?", answer: "Regur soil" },
        { prompt: "Which crop grows best in black soil?", answer: "Cotton" },
      ],
      pyqExampleId: "8d503eec-fd1a-4556-9c89-f0f516ff2537",
      traps: [
        {
          title: "Western and Eastern Ghats",
          body: "The Sahyadris are the Western Ghats, on the west coast. The Eastern Ghats are a different line of hills.",
        },
        {
          title: "Range and peak",
          body: "A range is a line of mountains. A peak is the top of one mountain.",
        },
        {
          title: "Black soil is not laterite",
          body: "Black soil is regur soil, good for cotton. Laterite soil is a different soil of hot, rainy places.",
        },
      ],
    },
  ],
};
