import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIP_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Mountains, Plateaus and Plains of India",
  title: "Mountains, Plains and Coasts",
  oneLineDefinition:
    "The ranges of the Himalaya and the hills beyond them, the belts of the northern plains and the Thar, and the named stretches of India's two coastal plains.",
  whyItMatters:
    "Eleven questions in the bank, the largest page of the chapter: five on the Himalaya and the eastern hills, three on the northern plains and the desert, and three on which stretch of the west coast a place belongs to.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgiprl-himalaya",
      name: "The Himalayan ranges and the eastern hills",
      intuition:
        "Walk north from the Ganga plain and you climb three ranges in turn: the low Shiwalik, the middle Himachal and the snowy Himadri. Beyond the Himadri lie the Trans-Himalayan ranges of Ladakh. In the east the mountains swing south as a chain of hills along the Myanmar border.",
      definition:
        "- **Shiwalik (Outer Himalaya)**: the lowest and southernmost range, about 900 to 1,100 m. The flat valleys between it and the Himachal are called **duns** (Dehradun).\n" +
        "- **Himachal (Lesser Himalaya)**: about 3,700 to 4,500 m. Its ranges include the **Pir Panjal**, **Dhaula Dhar** and **Mahabharat**. It holds the **Kashmir, Kangra and Kullu valleys** and most hill stations.\n" +
        "- **Himadri (Great or Inner Himalaya)**: the highest range, average height about 6,000 m, snow all year, home of the tallest peaks.\n" +
        "- **Trans-Himalaya**: north of the Himadri, the **Karakoram, Ladakh and Zanskar** ranges. The Karakoram holds **K2** and the **Siachen Glacier**, about 76 km long, the longest in the Karakoram and the second longest outside the polar regions.\n" +
        "- The Himalaya is about **400 km** wide in Kashmir and about **150 km** in Arunachal Pradesh. The **altitudinal variations are greater in the eastern half**: the peaks rise steeply from the plains over a short distance.\n" +
        "- **Purvanchal (eastern hills)**: the Patkai, Naga, Manipur and **Mizo** hills run north to south along the Myanmar border and continue as the **Rakhine (Arakan)** hills in Myanmar. The **Garo, Khasi and Jaintia** hills of Meghalaya run almost east to west and meet this chain.",
      table: {
        columns: ["Range or zone", "Rough height", "What to remember"],
        rows: [
          { cells: ["Shiwalik", "900 to 1,100 m", "Duns such as Dehradun"] },
          { cells: ["Himachal (Lesser)", "3,700 to 4,500 m", "Kashmir, Kangra and Kullu valleys; Pir Panjal"], pyqExampleId: "e79ebb3b-30c5-4f8e-a377-31f4ff0d63f9" },
          { cells: ["Himadri (Great)", "About 6,000 m on average", "Highest peaks, snow all year"] },
          { cells: ["Trans-Himalaya", "High, dry ranges north of the Himadri", "Karakoram, Ladakh, Zanskar; K2 and Siachen"], pyqExampleId: "a72432b7-808e-445d-89df-4c8001be62bc" },
          { cells: ["Purvanchal", "Lower than the main Himalaya", "Mizo and Rakhine hills run north to south"], pyqExampleId: "e16af61f-0e3e-4775-85e3-f157fa428de9" },
        ],
      },
      pyqExampleId: "7f9ed3dc-47e3-4754-98cb-18f8082f59c5",
      selfCheckExample: {
        prompt: "A hill station sits in a valley between the Pir Panjal and the Dhaula Dhar. Which of the three Himalayan ranges is it in, and is that range higher or lower than the Shiwalik?",
        steps: [
          "The Pir Panjal and the Dhaula Dhar are ranges of the Himachal, the Lesser Himalaya.",
          "The Himachal, at about 3,700 to 4,500 m, stands well above the Shiwalik at about 900 to 1,100 m.",
        ],
        answer: "The Himachal (Lesser Himalaya), which is higher than the Shiwalik.",
      },
      practiceSet: [
        { prompt: "What are the flat valleys between the Shiwalik and the Lesser Himalaya called?", answer: "Duns" },
        { prompt: "Which Himalayan range holds the Kashmir, Kangra and Kullu valleys?", answer: "The Himachal, or Lesser Himalaya" },
        { prompt: "Name the three ranges of the Trans-Himalaya in India.", answer: "Karakoram, Ladakh and Zanskar" },
        { prompt: "In which range is the Siachen Glacier?", answer: "The Karakoram" },
        { prompt: "Which hills of Meghalaya run almost east to west?", answer: "The Garo, Khasi and Jaintia hills" },
        { prompt: "In which half of the Himalaya are the altitudinal variations greater?", answer: "The eastern half" },
      ],
      traps: [
        {
          title: "The valleys are in the Lesser Himalaya",
          body: "The Great Himalaya has the highest peaks, so students put the famous valleys there. The **Kashmir, Kangra and Kullu valleys** lie in the **Himachal (Lesser Himalaya)**.",
        },
        {
          title: "The Trans-Himalaya is not the Himalaya proper",
          body: "An option that lists \"Himalayas\" with other ranges is not the Trans-Himalaya. The Trans-Himalayan ranges are the **Karakoram, Ladakh and Zanskar**, north of the Great Himalaya.",
        },
        {
          title: "Narrower in the east, but steeper",
          body: "The Himalaya narrows from about 400 km in Kashmir to about 150 km in Arunachal Pradesh, yet the **eastern half** has the **greater altitudinal variation**, because the peaks rise sharply over a short distance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiprl-plains",
      name: "The northern plains and the Thar",
      intuition:
        "The northern plains are a thick floor of silt laid down by Himalayan rivers. Close to the mountains the rivers drop their heaviest stones first, so the ground changes in belts as you move south from the hills.",
      definition:
        "- The northern plains were built by the alluvium of three river systems: the **Indus, the Ganga and the Brahmaputra**, with their tributaries.\n" +
        "- **Bhabar**: a narrow belt, about 8 to 16 km wide, of pebbles and boulders at the foot of the Shiwalik. The ground is so porous that streams **sink underground**.\n" +
        "- **Terai**: south of the Bhabar, where that water **comes up again**. The land is wet and marshy, with thick forest and wildlife.\n" +
        "- **Bhangar**: the **older** alluvium, on terraces above the flood plains, often with lime nodules called **kankar**.\n" +
        "- **Khadar**: the **newer** alluvium of the flood plains, renewed almost every year and very fertile.\n" +
        "- A **doab** is the land between two rivers that meet.\n" +
        "- The **Thar Desert**, west of the Aravalli, is also called the **Great Indian Desert**. The **Luni** is its only large river.",
      table: {
        columns: ["Belt", "Ground", "Water"],
        rows: [
          { cells: ["Bhabar", "Pebbles and boulders, very porous", "Streams disappear underground"], pyqExampleId: "4a35b48e-5f08-4ce1-8d29-2a9dd150eee6" },
          { cells: ["Terai", "Fine soil, marshy", "Water comes back to the surface"] },
          { cells: ["Bhangar", "Older alluvium on raised terraces, kankar", "Above the reach of floods"] },
          { cells: ["Khadar", "Newer alluvium on the flood plains", "Flooded and renewed almost every year"] },
          { cells: ["Thar (Great Indian Desert)", "Sand and rock west of the Aravalli", "Little rain; the Luni is its main river"], pyqExampleId: "b684c6cf-1a5b-4da7-8cd2-1be5e081d81c" },
        ],
      },
      pyqExampleId: "c826f5ea-7dda-4b39-b0d9-213c37d2d011",
      selfCheckExample: {
        prompt: "A farmer's field lies on a raised terrace that floods never reach, and the soil has lime nodules in it. Is the field on bhangar or khadar, and is that the older or the newer alluvium?",
        steps: [
          "Raised terraces beyond the reach of floods, with kankar, describe bhangar.",
          "Bhangar is the older alluvium; khadar is the newer one on the flood plains.",
        ],
        answer: "Bhangar, the older alluvium.",
      },
      practiceSet: [
        { prompt: "Which three river systems built the northern plains of India?", answer: "The Indus, the Ganga and the Brahmaputra" },
        { prompt: "In which belt at the foot of the Shiwalik do streams sink underground?", answer: "The Bhabar" },
        { prompt: "Which belt of the northern plains is wet and marshy because the water comes back to the surface?", answer: "The Terai" },
        { prompt: "What is the newer alluvium of the flood plains called?", answer: "Khadar" },
        { prompt: "By what other name is the Thar Desert known?", answer: "The Great Indian Desert" },
      ],
      traps: [
        {
          title: "Bhabar and Terai differ in the ground, not the weather",
          body: "Both belts get the same rain. What changes is **how porous the ground is**: water sinks into the Bhabar's pebbles and comes up again in the Terai.",
        },
        {
          title: "Bhangar is old, khadar is new",
          body: "The pair is easy to swap. **Bhangar** is the older alluvium on raised terraces; **khadar** is the newer alluvium that floods renew.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiprl-coasts",
      name: "The two coastal plains",
      intuition:
        "India has a narrow coastal plain on the west, squeezed between the Western Ghats and the Arabian Sea, and a wider one on the east along the Bay of Bengal. Each coast is cut into named stretches, and questions ask you to place a city, a lagoon or a State on the right one.",
      definition:
        "- **West coast**, north to south: the **Kachchh and Kathiawar** coast (Gujarat), the **Konkan** coast (Mumbai to Goa), the **Kannad (Kanara)** plain (Goa to Mangalore, in Karnataka) and the **Malabar** coast (Kerala).\n" +
        "- The Malabar coast has **backwaters**, lagoons called **kayals** cut off from the sea by narrow strips of land. **Vembanad** is the largest lake of Kerala.\n" +
        "- **East coast**: the northern part is the **Northern Circars** (Odisha and Andhra Pradesh), the southern part the **Coromandel** coast (Tamil Nadu).\n" +
        "- The east coast is wider and carries the big **deltas** of the Mahanadi, Godavari, Krishna and Kaveri.\n" +
        "- **Sorting move**: first decide east or west. A Kerala or Goa clue rules out the Coromandel and Northern Circars at once.",
      table: {
        columns: ["Stretch", "Coast", "Where"],
        rows: [
          { cells: ["Kachchh and Kathiawar", "West", "Gujarat"] },
          { cells: ["Konkan", "West", "Mumbai to Goa"], pyqExampleId: "419a5b74-0b74-4866-a3d0-10574c70e8d5" },
          { cells: ["Kannad (Kanara)", "West", "Goa to Mangalore, Karnataka"] },
          { cells: ["Malabar", "West, southern end", "Kerala, with its backwaters"], pyqExampleId: "1f018f45-7a13-446a-abc7-f7993df22c83" },
          { cells: ["Northern Circars", "East, northern part", "Odisha and Andhra Pradesh"] },
          { cells: ["Coromandel", "East, southern part", "Tamil Nadu"] },
        ],
      },
      pyqExampleId: "81c59ae2-0795-4d64-a9c6-2920b5fc4892",
      selfCheckExample: {
        prompt: "A port city lies on the coast of Karnataka, south of Goa. On which stretch of which coastal plain is it?",
        steps: [
          "Karnataka faces the Arabian Sea, so it is the west coast.",
          "The stretch from Goa to Mangalore is the Kannad (Kanara) plain.",
        ],
        answer: "The Kannad (Kanara) plain of the western coastal plain.",
      },
      practiceSet: [
        { prompt: "Which stretch of the west coast runs from Mumbai to Goa?", answer: "The Konkan coast" },
        { prompt: "What is the southern stretch of the western coastal plain called?", answer: "The Malabar coast" },
        { prompt: "Which coast of India is the Coromandel coast part of?", answer: "The eastern coast, in Tamil Nadu" },
        { prompt: "What are the lagoons of the Kerala backwaters called?", answer: "Kayals" },
        { prompt: "Which is wider, the eastern or the western coastal plain?", answer: "The eastern coastal plain" },
      ],
      traps: [
        {
          title: "Coromandel is on the east",
          body: "Options for a west-coast question often include the **Coromandel** coast. It lies on the **east**, in Tamil Nadu, so cross it off first.",
        },
        {
          title: "Konkan stops at Goa",
          body: "The Konkan coast runs from **Mumbai to Goa**. South of Goa the Karnataka stretch is the Kannad plain, and Kerala's is the Malabar coast.",
        },
      ],
    },
  ],
};
