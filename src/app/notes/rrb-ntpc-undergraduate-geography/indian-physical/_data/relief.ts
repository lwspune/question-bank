import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIP_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Mountains, Plateaus and Plains of India",
  title: "Mountains, Plateaus and Plains of India",
  oneLineDefinition:
    "The three Himalayan ranges and the valleys between them, the belts of the northern plains, the Thar desert and the old hills and ghats of the peninsula.",
  whyItMatters:
    "Thirteen questions in the bank, the largest page of the chapter: eleven from the June shifts and two from the May shifts, with seven EASY, five MODERATE and one HARD. RRB likes the in-between places here: the valley between two ranges, the belt between two others, the gap between two plateaus. Learn each feature with its two neighbours.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugipre-himalaya",
      name: "The Himalayan ranges, duns and passes",
      intuition:
        "Think of the Himalaya as three walls standing one behind another. The tallest wall is at the back, a middle wall stands in front of it, and a low wall of loose rock sits at the very front, facing the plains. " +
        "Flat valleys lie between the front two walls, and the passes and tunnels cut through the middle one.",
      definition:
        "From north to south:\n" +
        "- **Greater Himalaya (Himadri)**: the highest, snow-covered range, with peaks such as **Kanchenjunga** (India's highest, about 8,586 m).\n" +
        "- **Lesser Himalaya (Himachal)**: the middle range. Its ranges include the **Pir Panjal**, the **Dhauladhar** and the **Mahabharat**. The **Kangra** and **Kullu** valleys and hill towns such as Shimla lie here.\n" +
        "- **Shiwaliks (Outer Himalaya)**: the lowest, made of loose sediment brought down by rivers.\n" +
        "- **Duns**: the flat **longitudinal valleys** between the Lesser Himalaya and the Shiwaliks. **Dehra Dun** is the best known; Kotli Dun and Patli Dun are others.\n" +
        "- **Rohtang Pass** is in the **Pir Panjal**. The **Atal Tunnel** (opened in 2020, about 9 km) runs under it, linking Manali with Lahaul and Spiti.\n" +
        "- **Purvanchal**: the hills of the north-east, such as the **Patkai**, Naga and Mizo hills, where the Himalaya bend south.\n" +
        "- **Karakoram**: a range north of the Greater Himalaya (Trans-Himalaya), home of **K2**.",
      table: {
        columns: ["Feature", "Where it is"],
        rows: [
          { cells: ["Dehra Dun", "Between the Lesser Himalaya and the Shiwaliks"], pyqExampleId: "97f66a5f-9588-4c60-8707-9f7247c16370" },
          { cells: ["Rohtang Pass and the Atal Tunnel", "Pir Panjal Range, Himachal Pradesh"], pyqExampleId: "a1590733-26cd-4e14-a14c-24c0fa4dcc24" },
          { cells: ["Kullu and Kangra valleys", "Lesser Himalaya, Himachal Pradesh"] },
          { cells: ["Patkai hills", "Purvanchal, the north-eastern hills"] },
          { cells: ["K2", "Karakoram Range"] },
        ],
      },
      pyqExampleId: "97f66a5f-9588-4c60-8707-9f7247c16370",
      selfCheckExample: {
        prompt: "Between which two Himalayan ranges do the duns lie, and which is the lower of the two?",
        steps: [
          "Duns are the flat valleys at the foot of the middle range.",
          "They lie between the Lesser Himalaya (Himachal) and the Shiwaliks, and the Shiwaliks are the lower, outer range.",
        ],
        answer: "Between the Lesser Himalaya and the Shiwaliks; the Shiwaliks are lower.",
      },
      practiceSet: [
        { prompt: "In which Himalayan range is the Rohtang Pass?", answer: "The Pir Panjal Range" },
        { prompt: "What is the Greater Himalaya also called?", answer: "Himadri" },
        { prompt: "Which Himalayan range is made of loose river sediment and lies nearest the plains?", answer: "The Shiwaliks" },
        { prompt: "Which tunnel, opened in 2020, runs under the Rohtang Pass?", answer: "The Atal Tunnel" },
        { prompt: "What name is given to the hills of the north-east such as the Patkai and Mizo hills?", answer: "Purvanchal" },
      ],
      traps: [
        {
          title: "A dun is not any Himalayan valley",
          body: "Only the long valleys between the **Lesser Himalaya and the Shiwaliks** are duns. **Kullu** and **Kangra** are valleys too, but they lie inside the Lesser Himalaya.",
        },
        {
          title: "The Atal Tunnel is Pir Panjal, not Dhauladhar",
          body: "Both ranges are in Himachal Pradesh, but the tunnel runs under the **Rohtang Pass**, which is in the **Pir Panjal**. The Dhauladhar is the range above Dharamshala.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipre-plains",
      name: "The belts and parts of the northern plains",
      intuition:
        "Rivers leaving the mountains drop their heaviest load first. At the foot of the hills they leave pebbles and boulders, so the water sinks out of sight. " +
        "A little further south the same water comes back up and makes the land soggy. Beyond that the rivers spread fine silt across a flat plain as wide as a country.",
      definition:
        "The northern plains were built by the **alluvium** of the **Indus, Ganga and Brahmaputra** systems. From the hills southward:\n" +
        "- **Bhabar**: a narrow belt of **pebbles and boulders** at the foot of the Shiwaliks. It is so **porous** that streams **disappear underground**.\n" +
        "- **Terai**: south of the Bhabar, where the streams **come back up**. A **marshy, swampy** belt with a high water table, thick forest and wildlife.\n" +
        "- **Bhangar**: the **older alluvium**, on higher ground above the flood level, with lime nodules called **kankar**.\n" +
        "- **Khadar**: the **newer alluvium** of the flood plains, renewed every year, very fertile.\n" +
        "The Ganga plain itself has three parts:\n" +
        "- **Upper**: from the Yamuna to about Prayagraj, mostly **western and central Uttar Pradesh**.\n" +
        "- **Middle**: **eastern Uttar Pradesh and Bihar**.\n" +
        "- **Lower**: **West Bengal**.\n" +
        "- The **Malda Gap** is the low ground between the **Rajmahal Hills** and the **Garo Hills**; the Rajmahal Hills mark it off from the Ganga plain to the west.",
      table: {
        columns: ["Belt or part", "What marks it"],
        rows: [
          { cells: ["Bhabar", "Pebbles, porous ground, streams sink"], pyqExampleId: "ee539ad2-13a1-4afc-ab8d-61d9fbe1aafb" },
          { cells: ["Terai", "Marshy, high water table, thick forest"], pyqExampleId: "03f384b3-2642-4a77-bf64-cdf72a83d346" },
          { cells: ["Bhangar", "Older alluvium with kankar"] },
          { cells: ["Khadar", "Newer alluvium of the flood plains"] },
          { cells: ["Upper Ganga plain", "Mostly Uttar Pradesh"], pyqExampleId: "ab077aa1-3488-486b-aee2-bba74ef19182" },
          { cells: ["Malda Gap", "Between the Rajmahal and Garo hills"], pyqExampleId: "f70eb1d2-7e2e-4df1-aec2-dcdf0604fdc7" },
        ],
      },
      pyqExampleId: "ee539ad2-13a1-4afc-ab8d-61d9fbe1aafb",
      selfCheckExample: {
        prompt: "A farmer's field lies on old, raised alluvium that floods never reach, and the soil has lime nodules in it. What is this land called, and what are the nodules called?",
        steps: [
          "Raised land of older alluvium above the flood level is the Bhangar.",
          "The lime nodules found in it are called kankar.",
        ],
        answer: "Bhangar; the nodules are kankar.",
      },
      practiceSet: [
        { prompt: "Which belt of the northern plains lies just south of the Bhabar?", answer: "The Terai" },
        { prompt: "What is the newer alluvium of the flood plains called?", answer: "Khadar" },
        { prompt: "Which state holds most of the Middle Ganga plain along with eastern Uttar Pradesh?", answer: "Bihar" },
        { prompt: "Which three river systems built the northern plains?", answer: "The Indus, the Ganga and the Brahmaputra" },
        { prompt: "Between which two hill groups does the Malda Gap lie?", answer: "The Rajmahal Hills and the Garo Hills" },
      ],
      traps: [
        {
          title: "Bhabar swallows the stream, Terai gives it back",
          body: "Streams **vanish** in the porous **Bhabar** and **reappear** in the marshy **Terai**. A question about water seeping underground wants Bhabar; one about swamps and thick forest wants Terai.",
        },
        {
          title: "Kankar belongs to Bhangar",
          body: "The lime nodules called **kankar** mark the **older** alluvium, the **Bhangar**. **Khadar** is the young, flood-renewed silt.",
        },
        {
          title: "Upper Ganga plain is Uttar Pradesh, not Bihar",
          body: "The **Upper** Ganga plain is mostly western and central **Uttar Pradesh**. Bihar is in the **Middle** plain and West Bengal in the **Lower** plain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipre-desert",
      name: "The Thar, the Great Indian Desert",
      intuition:
        "The Thar was not always dry. Long ago, in the age of the dinosaurs, a sea covered it, and the rocks still hold sea deposits and the fossils of trees. " +
        "Today it lies on the dry side of the Aravalli hills, where the rain-bearing winds pass by without dropping much water.",
      definition:
        "The facts RRB checks:\n" +
        "- It lies to the **north-west of the Aravalli** hills, mostly in western Rajasthan.\n" +
        "- It gets **very low rainfall, below 150 mm (15 cm) a year**, with an **arid** climate, great heat by day and little vegetation.\n" +
        "- It was **under the sea in the Mesozoic era**. The proof is **marine deposits and wood fossils**, as at the **Akal Wood Fossil Park** near Jaisalmer.\n" +
        "- Its sand dunes include crescent-shaped **barchans**, and its shallow salt lakes are called **playas**.\n" +
        "- The **Luni** is its one big river; it ends in the Rann of Kachchh.",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Position", "North-west of the Aravalli"] },
          { cells: ["Yearly rainfall", "Below 150 mm (15 cm)"], pyqExampleId: "4e265092-56d9-4db4-8769-93fdbc0f44a9" },
          { cells: ["Era under the sea", "Mesozoic"] },
          { cells: ["Evidence of the sea", "Marine deposits and wood fossils"], pyqExampleId: "6aa4208a-42af-4ebe-b357-0dabe2525795" },
          { cells: ["Main river", "Luni, ending in the Rann of Kachchh"] },
        ],
      },
      pyqExampleId: "6aa4208a-42af-4ebe-b357-0dabe2525795",
      selfCheckExample: {
        prompt: "On which side of the Aravalli does the Thar lie, and in which river does most of its drainage end?",
        steps: [
          "The Thar lies to the north-west of the Aravalli hills.",
          "Its only large river is the Luni, which ends in the Rann of Kachchh.",
        ],
        answer: "North-west of the Aravalli; the Luni, which ends in the Rann of Kachchh.",
      },
      practiceSet: [
        { prompt: "In which geological era was the Thar under the sea?", answer: "The Mesozoic era" },
        { prompt: "Which fossil park near Jaisalmer shows that the Thar was once a sea and forest?", answer: "The Akal Wood Fossil Park" },
        { prompt: "What is the yearly rainfall of the Thar desert, roughly?", answer: "Below 150 mm (15 cm)" },
        { prompt: "What are the crescent-shaped sand dunes of the Thar called?", answer: "Barchans" },
      ],
      traps: [
        {
          title: "150 mm, not 15 mm",
          body: "The Thar gets **below 150 mm** of rain a year, which is 15 cm. A statement that says **15 mm** has slipped a zero and is the wrong one.",
        },
        {
          title: "Fossils of the sea, not volcanic ash",
          body: "The Thar's past as a sea is shown by **marine deposits and wood fossils**. Volcanic ash, black soil and glacial deposits belong to other places.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipre-peninsula",
      name: "The old hills and the Ghats of the peninsula",
      intuition:
        "The peninsula is the oldest land in India, a hard block worn down over a very long time. " +
        "Its oldest hills, the Aravalli, are now low stumps. Two ranges face each other across the Narmada valley, and the long Western Ghats rise higher as you go south.",
      definition:
        "The ranges RRB asks about:\n" +
        "- **Aravalli**: one of the **oldest fold mountains** in the world, now worn low. Highest point **Guru Shikhar** on Mount Abu. The Himalaya and Karakoram, by contrast, are **young** fold mountains.\n" +
        "- **Vindhya and Satpura**: the **Narmada** flows west in a **rift valley** between them, with the **Vindhya to the north** and the **Satpura to the south**.\n" +
        "- **Western Ghats**: a long, unbroken wall along the west coast. Local names: **Sahyadri** in Maharashtra, **Nilgiri hills** in Karnataka and Tamil Nadu, **Anaimalai and Cardamom hills** in Kerala.\n" +
        "- Their height **rises from north to south**. The highest peak, **Anamudi** (about 2,695 m), is in the Anaimalai hills of **Kerala**; it is the highest peak of peninsular India. **Doddabetta** in the Nilgiris is a little lower.\n" +
        "- **Eastern Ghats**: low and broken, cut through by the rivers flowing east. The two Ghats meet in the **Nilgiris**.",
      table: {
        columns: ["Range", "Mark it by"],
        rows: [
          { cells: ["Aravalli", "Among the oldest fold mountains"], pyqExampleId: "d4817e5d-0a74-46d4-b7e0-17eb734236a9" },
          { cells: ["Satpura", "South of the Narmada, facing the Vindhya"], pyqExampleId: "a35d0e50-f552-4d2f-b11a-5cb38e1b9e71" },
          { cells: ["Sahyadri", "Western Ghats in Maharashtra"], pyqExampleId: "48ebadc9-3c43-4dab-9f39-54e7894b93f3" },
          { cells: ["Anaimalai hills", "Western Ghats in Kerala, with Anamudi"], pyqExampleId: "ff42db39-431b-439f-96dc-ce4d616227a1" },
          { cells: ["Eastern Ghats", "Low, broken by east-flowing rivers"] },
        ],
      },
      pyqExampleId: "d4817e5d-0a74-46d4-b7e0-17eb734236a9",
      selfCheckExample: {
        prompt: "What are the Western Ghats called in Maharashtra, and in which state is their highest peak?",
        steps: [
          "In Maharashtra the Western Ghats are the Sahyadri.",
          "Their height rises towards the south, and the highest peak, Anamudi, is in Kerala.",
        ],
        answer: "Sahyadri; the highest peak, Anamudi, is in Kerala.",
      },
      practiceSet: [
        { prompt: "Which range lies to the north of the Narmada valley?", answer: "The Vindhya Range" },
        { prompt: "What is the highest point of the Aravalli called?", answer: "Guru Shikhar" },
        { prompt: "What is the highest peak of peninsular India?", answer: "Anamudi" },
        { prompt: "In which hills do the Eastern and Western Ghats meet?", answer: "The Nilgiri hills" },
        { prompt: "Are the Aravalli young or old fold mountains?", answer: "Among the oldest fold mountains in the world" },
      ],
      traps: [
        {
          title: "Young Himalaya, old Aravalli",
          body: "The **Himalaya** and **Karakoram** are **young** fold mountains. The question about the oldest fold mountains wants the **Aravalli**, which were folded long before the Himalaya rose.",
        },
        {
          title: "Satpura is south of the Narmada",
          body: "The **Vindhya** stand **north** of the Narmada and the **Satpura south** of it. The Aravalli lie far to the north-west.",
        },
        {
          title: "The Ghats grow taller southward",
          body: "The Western Ghats are **lowest in the north** and **highest in Kerala**, where Anamudi stands. Goa and Karnataka are decoys from the lower stretches.",
        },
      ],
    },
  ],
};
