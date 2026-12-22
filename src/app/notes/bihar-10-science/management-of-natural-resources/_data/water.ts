import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MA_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water for All",
  title: "Water for All: Big Dams and Water Harvesting",
  oneLineDefinition:
    "Big dams store river water for electricity, irrigation and drinking but bring social, economic and environmental problems, while water harvesting catches rain where it falls and stores it in ponds, tanks and the ground, as India's traditional systems have done for centuries.",
  whyItMatters:
    "5 questions, from every year. 2024 asked the benefits of rainwater harvesting in a written answer. 2025 set two MCQs: the odd one out among ancient water-harvesting systems and the purpose of the Tehri Dam. 2026 asked what water harvesting is, and an MCQ on the state whose system is the katta.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsma-dams",
      name: "Big dams: uses and problems",
      intuition:
        "A dam is a huge wall across a river that turns it into a lake. The stored water can spin turbines, flow down canals to fields and reach city taps, but the lake also drowns the villages and forests that stood there.",
      definition:
        "- A big dam stores river water in a reservoir. Most big dams are **multipurpose projects**: they **generate electricity** (hydropower), **irrigate fields** through canals and **supply drinking water** to towns.\n" +
        "- **Examples:** the **Tehri Dam** on the **Bhagirathi** (the Ganga) in Uttarakhand, the **Sardar Sarovar Dam** on the **Narmada** and the **Bhakra Nangal Dam** on the **Sutlej**.\n" +
        "- **Problems of big dams**, in three groups:\n" +
        "- **Social:** large numbers of people, mostly poor farmers and tribal people, lose their homes and land, often without fair compensation.\n" +
        "- **Economic:** they cost huge amounts of public money, and the benefits are not always worth the cost.\n" +
        "- **Environmental:** forests are drowned and cut, and many plants and animals lose their homes (loss of biodiversity).\n" +
        "- People protested against these problems, for example in the movement against raising the height of the Sardar Sarovar Dam.",
      table: {
        columns: ["Dam", "River"],
        rows: [
          { cells: ["Tehri Dam", "Bhagirathi (Ganga)"] },
          { cells: ["Sardar Sarovar Dam", "Narmada"] },
          { cells: ["Bhakra Nangal Dam", "Sutlej"] },
        ],
      },
      practiceSet: [
        { prompt: "On which river is the Sardar Sarovar Dam built?", answer: "The Narmada" },
        { prompt: "Write one social problem caused by building a big dam.", answer: "Many people, mostly farmers and tribal people, are moved from their homes and land without fair compensation" },
        { prompt: "Why are big dams called multipurpose projects?", answer: "One dam serves several uses: electricity, irrigation and drinking water" },
      ],
      pyqExampleId: "eced0bb4-fd5c-481e-9e45-556eb5e5c21f",
      traps: [
        {
          title: "One use picked when the dam has many",
          body: "A big dam is built for several jobs at once. If the options list electricity, irrigation and water supply, and also \"All of these\", the answer is All of these.",
        },
        {
          title: "Problems written as one point",
          body: "\"Dams are harmful\" earns little. Write the problems in their three groups: social, economic and environmental, each with one clear example.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsma-harvesting",
      name: "Water harvesting and its traditional systems",
      intuition:
        "Catch the rain on the spot instead of letting it run off to the sea. A small pond in every village, or a pit in every yard, can store more water in total than one big dam far away.",
      definition:
        "- **Water harvesting** is collecting and storing rainwater where it falls, so that it can be used later and can soak into the ground to **recharge groundwater**.\n" +
        "- **Today's methods:** collecting rain from rooftops into tanks or pits, digging small ponds, and building small earthen check dams across streams.\n" +
        "- **India has old, local water-harvesting systems** that people built and ran themselves. The board asks which system belongs to which state.\n" +
        "- **Bihar's own systems** are the **ahars and pynes**: ahars are ponds that hold water, and pynes are channels that bring it.\n" +
        "- A **dug well** draws out water that is already underground. It is not one of the traditional rain-harvesting systems listed below.",
      table: {
        columns: ["Traditional system", "State"],
        rows: [
          { cells: ["Khadins, tanks and nadis", "Rajasthan"] },
          { cells: ["Bandharas and tals", "Maharashtra"] },
          { cells: ["Bundhis", "Madhya Pradesh and Uttar Pradesh"] },
          { cells: ["Ahars and pynes", "Bihar"] },
          { cells: ["Kulhs", "Himachal Pradesh"] },
          { cells: ["Eris (tanks)", "Tamil Nadu"], pyqExampleId: "30f0679f-8a89-488f-91c7-d783ff51141e", noteAmber: "Board 2025 asked: MCQ, which is NOT an ancient method (the paper printed eri as \"Irish\")" },
          { cells: ["Surangams", "Kerala"] },
          { cells: ["Kattas", "Karnataka"], pyqExampleId: "c6bf2b40-5206-4b75-a50a-f6dca9d79c78", noteAmber: "Board 2026 asked: MCQ, katta is the system of which state" },
        ],
      },
      practiceSet: [
        { prompt: "Name the traditional water-harvesting system of Bihar.", answer: "Ahars and pynes" },
        { prompt: "Kulhs are the traditional water channels of which state?", answer: "Himachal Pradesh" },
        { prompt: "Khadins are found in which state?", answer: "Rajasthan" },
      ],
      pyqExampleId: "8f839714-880c-4e8f-991e-96b69291cd79",
      traps: [
        {
          title: "Katta placed in Kerala",
          body: "Kattas belong to Karnataka. Kerala's system is the surangam, and Tamil Nadu's is the eri. The names sound alike, so learn them in pairs with their states.",
        },
        {
          title: "Water harvesting defined as storing water in a dam",
          body: "Water harvesting catches rain where it falls, in small local ponds, pits and tanks. A big dam stores river water far away and is not water harvesting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsma-groundwater",
      name: "Benefits of rainwater harvesting",
      intuition:
        "A pot of water left in the sun dries up and grows mosquito larvae. The same water hidden under the ground stays cool and clean, and seeps out to every well nearby.",
      definition:
        "- Rainwater harvesting **recharges groundwater** and raises the **water table**, so wells and hand pumps do not dry up.\n" +
        "- It gives water in the **dry months** and reduces water shortage.\n" +
        "- **Water stored in the ground has extra benefits** over water in an open tank:\n" +
        "- It does **not evaporate**.\n" +
        "- It does **not breed mosquitoes**.\n" +
        "- It is **protected from dirt and waste** of people and animals.\n" +
        "- It **spreads out** to fill many wells and keeps the soil moist for plants over a wide area.\n" +
        "- It **cuts runoff**, so there is less flooding and less soil erosion.\n" +
        "- It is **cheap** and can be built and run by the village itself, so people depend less on big dams.\n" +
        "- **A written answer** on the benefits scores best as four or more separate points, each a short sentence.",
      table: {
        columns: ["Point", "Water in an open pond", "Water in the ground"],
        rows: [
          { cells: ["Loss by evaporation", "Large", "Almost none"] },
          { cells: ["Mosquitoes", "Can breed in it", "Cannot breed in it"] },
          { cells: ["Dirt and waste", "Can get in easily", "Protected"] },
          { cells: ["Reach", "Only the pond itself", "Spreads to many wells and fields"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the water table?", answer: "The level below the ground up to which the soil and rock are filled with water" },
        { prompt: "Why does water stored under the ground not dry up in summer?", answer: "It is hidden from the sun and air, so it does not evaporate" },
        { prompt: "How does rainwater harvesting reduce soil erosion?", answer: "Rain soaks into the ground instead of running off, so less soil is washed away" },
      ],
      pyqExampleId: "3f49d8f3-c230-49e1-9f5c-277763ab1751",
      traps: [
        {
          title: "Benefits run into one long sentence",
          body: "A \"describe the benefits\" answer is marked point by point. Write each benefit on its own line, such as recharge, no evaporation, no mosquitoes, less flooding.",
        },
        {
          title: "Rainwater harvesting confused with building a big dam",
          body: "A big dam holds river water on the surface for canals and power. Rainwater harvesting is small and local: it lets rain soak into the ground through pits, ponds and check dams to refill the groundwater.",
        },
      ],
    },
  ],
};
