import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Rivers and River Valley Projects of Bihar",
  title: "Rivers and River Valley Projects of Bihar",
  oneLineDefinition:
    "The Ganga splits Bihar in two: Himalayan rivers such as the Gandak, Kosi and Bagmati flow through north Bihar, while the Son, Punpun and Phalgu come from the south; river valley projects on them give irrigation, flood control and power.",
  whyItMatters:
    "5 questions, all MCQs, the biggest page of the chapter. The 2024 paper asked which river belongs to south Bihar and which is the Sorrow of Bihar; the 2025 paper where the Bagmati project is; the 2026 paper which state gains from the Gandak project and which project is not in north Bihar.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgb-river-groups",
      name: "Rivers of north Bihar and south Bihar",
      intuition:
        "Stand on the bank of the Ganga at Patna. Every big river that joins it from your right, the north bank, has come down from the snows of Nepal. The rivers joining from the left, the south bank, start in the plateau to the south and are smaller.",
      definition:
        "- The **Ganga** flows west to east across Bihar and divides it into **north Bihar** and **south Bihar**.\n" +
        "- **North Bihar rivers** rise in the **Himalayas**, many of them in Nepal: Ghaghra, **Gandak**, Burhi Gandak, **Bagmati**, **Kamla**, **Kosi** and Mahananda. They carry water all year and bring floods in the rains.\n" +
        "- **South Bihar rivers** come from the plateau in the south: the **Son** (from Amarkantak), Punpun, Phalgu, Karmanasa and Kiul.\n" +
        "- The **Kosi** carries a huge load of silt, keeps **changing its course** and causes destructive floods in north Bihar. It is called **the Sorrow of Bihar**.",
      table: {
        columns: ["River", "Side of the Ganga", "Where it comes from"],
        rows: [
          {
            cells: ["Kosi", "North Bihar", "The Himalayas in Nepal"],
            noteAmber: "Board 2024 asked which river is called the Sorrow of Bihar: the Kosi.",
          },
          { cells: ["Gandak", "North Bihar", "The Himalayas in Nepal"] },
          { cells: ["Bagmati and Kamla", "North Bihar", "The Himalayas in Nepal"] },
          {
            cells: ["Son", "South Bihar", "Amarkantak, in the plateau to the south"],
            noteAmber: "Board 2024 asked which river belongs to south Bihar: the Son. The Gandak, Kosi and Kamla are northern.",
          },
          { cells: ["Punpun and Phalgu", "South Bihar", "The plateau to the south"] },
        ],
      },
      practiceSet: [
        { prompt: "Which river divides Bihar into a northern and a southern part?", answer: "The Ganga" },
        { prompt: "Where does the Son river rise?", answer: "Amarkantak" },
        { prompt: "Name two rivers of north Bihar other than the Kosi.", answer: "Any two of the Gandak, Burhi Gandak, Bagmati, Kamla, Ghaghra and Mahananda" },
      ],
      pyqExampleId: "8e34be04-cb78-4390-8145-345989f32f57",
      traps: [
        {
          title: "The Son placed in north Bihar",
          body: "The Son joins the Ganga from the south. It is a south Bihar river, unlike the Gandak, Kosi and Kamla, which come from Nepal.",
        },
        {
          title: "Sorrow of Bihar given to the Gandak or the Son",
          body: "Only the Kosi carries the name, because it shifts its course and floods north Bihar again and again.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgb-valley-projects",
      name: "River valley projects of Bihar",
      intuition:
        "A river that floods in August and runs low in May can be tamed with a barrage and canals: the barrage holds the water, the canals take it to fields, and the falling water can turn turbines. Each big river of Bihar has such a project.",
      definition:
        "- A **river valley project** dams or bars a river to give **irrigation, flood control and hydroelectricity**.\n" +
        "- **Kosi project:** built with **Nepal**, with a barrage near the border, to check the Kosi's floods and irrigate north-east Bihar.\n" +
        "- **Gandak project:** a joint project of **India and Nepal**, with a barrage at **Valmikinagar**. Its canals irrigate north Bihar (Champaran, Saran, Muzaffarpur) and also eastern **Uttar Pradesh**, and it makes some electricity.\n" +
        "- **Bagmati project:** with its barrage at **Dheng** in **Sitamarhi** district.\n" +
        "- **Sone project:** the oldest of them, with canals from **Dehri** and the **Indrapuri** barrage. Since the Son flows in from the south, it serves **south Bihar**, such as Rohtas and Bhojpur.",
      table: {
        columns: ["Project", "Part of Bihar", "Key fact"],
        rows: [
          { cells: ["Kosi", "North Bihar", "With Nepal; flood control and irrigation"] },
          {
            cells: ["Gandak", "North Bihar", "Barrage at Valmikinagar; also irrigates eastern Uttar Pradesh"],
            noteAmber: "Board 2026 asked which state benefits from the Gandak project; as printed both Bihar and Uttar Pradesh gain, and the paper means Bihar.",
          },
          {
            cells: ["Bagmati", "North Bihar", "Barrage at Dheng, Sitamarhi district"],
            noteAmber: "Board 2025 asked where the Bagmati project is: Sitamarhi.",
          },
          { cells: ["Sone", "South Bihar", "The oldest; canals from Dehri and the Indrapuri barrage"] },
        ],
      },
      practiceSet: [
        { prompt: "At which place is the barrage of the Gandak project?", answer: "Valmikinagar" },
        { prompt: "With which neighbouring country did India build the Kosi and Gandak projects?", answer: "Nepal" },
        { prompt: "Give the three main uses of a river valley project.", answer: "Irrigation, flood control and hydroelectricity" },
      ],
      pyqExampleId: "dffd6c6c-5de0-41df-9b4d-e472ea7abd61",
      traps: [
        {
          title: "Sone project counted as north Bihar",
          body: "The Gandak, Kosi and Bagmati projects lie in north Bihar. The Sone project serves south Bihar, because the Son enters from the south.",
        },
        {
          title: "Gandak project serving Madhya Pradesh",
          body: "The Gandak project's canals reach north Bihar and eastern Uttar Pradesh. Madhya Pradesh gets nothing from it.",
        },
      ],
    },
  ],
};
