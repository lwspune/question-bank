import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_RD_PANCHAYAT_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation and Panchayat Raj",
  title: "Decentralisation of Power and Panchayat Raj",
  oneLineDefinition:
    "Decentralisation means passing power and resources from the central and state governments down to local bodies elected by the people. In villages these bodies are the Panchayat Raj institutions: Grama Panchayat, Taluk Panchayat and Zilla Panchayat.",
  whyItMatters:
    "2 questions, both written answers. A 1-mark answer in 2025 asked why decentralisation of power is needed, and a 3-mark answer in 2026 asked how Panchayat Raj institutions help rural development.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxrd-decentralise",
      name: "Decentralisation of power",
      intuition:
        "Officers in a far-away capital cannot know which village well has dried up or which school roof leaks. The people of that village know. Give them the power and the money, and they can fix it themselves.",
      definition:
        "- **Meaning.** Decentralisation is the transfer of power and resources from the central and state governments to local governments elected by the people.\n" +
        "- **Why it is needed:**\n" +
        "- Local people know local problems best, so they can plan and solve them better.\n" +
        "- People take part directly in administration and in their own development.\n" +
        "- It strengthens democracy at the grassroots.\n" +
        "- Decisions are quicker, and the burden on higher governments is reduced.\n" +
        "- **The 73rd Constitutional Amendment (1992)**, in force from 1993, gave Panchayat Raj institutions a place in the Constitution: regular elections every five years, seats reserved for Scheduled Castes and Scheduled Tribes, and at least one-third of seats reserved for women.",
      authoredExample: {
        prompt: "How does decentralisation help the people of a village? (2 marks)",
        steps: [
          "Point 1: the villagers themselves decide what the village needs, such as a road or a well, because they know the problem best.",
          "Point 2: they take part in running their own development, which makes democracy strong at the grassroots.",
        ],
        answer: "It lets villagers plan and solve their own problems and take part in governing themselves",
      },
      selfCheckExample: {
        prompt: "Which amendment to the Constitution gave Panchayat Raj institutions constitutional status, and what share of seats does it reserve for women?",
        steps: [
          "The 73rd Constitutional Amendment of 1992 gave them constitutional status.",
          "It reserves at least one-third of the seats for women.",
        ],
        answer: "The 73rd Amendment (1992); at least one-third of the seats",
      },
      practiceSet: [
        { prompt: "Define decentralisation of power.", answer: "Transfer of power and resources from the central and state governments to local governments elected by the people" },
        { prompt: "After how many years are Panchayat elections held?", answer: "Every five years" },
        { prompt: "Name one group, besides women, for whom seats are reserved in Panchayats.", answer: "Scheduled Castes (also Scheduled Tribes)" },
      ],
      pyqExampleId: "3a7746c6-9f92-4dfb-a0a6-ba02c23e214b",
      traps: [
        {
          title: "Decentralisation as power going up",
          body: "Decentralisation moves power down, from the centre and the state to the village, taluk and district bodies. Moving power up to one centre is centralisation.",
        },
        {
          title: "Only one-third reserved, no more",
          body: "The Constitution says at least one-third of seats for women. Write \"not less than one-third\", not \"exactly one-third\".",
        },
        {
          title: "A 1-mark answer without the reason",
          body: "\"Why is it needed?\" wants the reason in one sentence: so that local people take part in planning and running their own development, which strengthens grassroots democracy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxrd-three-tiers",
      name: "The three tiers of Panchayat Raj",
      intuition:
        "Think of three steps on a ladder. The village body handles the village, the taluk body joins the villages of a taluk, and the district body plans for the whole district.",
      definition:
        "- **Panchayat Raj** is the system of rural local self-government. In Karnataka it has **three tiers**: **Grama Panchayat** (village), **Taluk Panchayat** (taluk) and **Zilla Panchayat** (district).\n" +
        "- The **Grama Sabha** is the meeting of all the voters of a village. It discusses the village's needs and the choice of people who should get help from schemes.\n" +
        "- The **Balwantrai Mehta Committee (1957)** first recommended a three-tier Panchayat Raj system.\n" +
        "- **Role in rural development:**\n" +
        "- They provide basic facilities: drinking water, roads, street lights, sanitation and health care.\n" +
        "- They carry out rural development and poverty-removal programmes, and help farming, cottage industries and employment.\n" +
        "- Through reservation, women and the weaker sections get a share in decision-making, so democracy grows at the grassroots.",
      table: {
        columns: ["Tier", "Area it serves", "Typical work"],
        rows: [
          { cells: ["Grama Panchayat", "A village or a group of villages", "Drinking water, street lights, village roads, sanitation"] },
          { cells: ["Taluk Panchayat", "A taluk", "Links the Grama Panchayats and runs taluk-level programmes"] },
          { cells: ["Zilla Panchayat", "A district", "Plans and oversees development for the whole district"] },
        ],
        caption: "Board 2026 asked how Panchayat Raj institutions help rural development (3 marks).",
      },
      selfCheckExample: {
        prompt: "Arrange the three tiers of Panchayat Raj from the smallest area to the largest, and name the meeting of all voters of a village.",
        steps: [
          "Smallest: Grama Panchayat (village), then Taluk Panchayat (taluk), then Zilla Panchayat (district).",
          "The meeting of all voters of a village is the Grama Sabha.",
        ],
        answer: "Grama Panchayat, Taluk Panchayat, Zilla Panchayat; the Grama Sabha",
      },
      practiceSet: [
        { prompt: "Which committee first recommended a three-tier Panchayat Raj system?", answer: "The Balwantrai Mehta Committee (1957)" },
        { prompt: "Name the Panchayat Raj body at the district level in Karnataka.", answer: "Zilla Panchayat" },
        { prompt: "What is the Grama Sabha?", answer: "The meeting of all the voters of a village" },
      ],
      pyqExampleId: "9f3bb242-0449-4373-aaf0-3e7947e43c55",
      traps: [
        {
          title: "Grama Sabha and Grama Panchayat as the same",
          body: "The Grama Sabha is all the voters of the village. The Grama Panchayat is the elected body that does the work.",
        },
        {
          title: "Naming the tiers without the role",
          body: "\"Illustrate the role\" wants what the bodies do: basic facilities, development programmes and a share in decisions for women and weaker sections. Listing only the three names loses most of the marks.",
        },
        {
          title: "Taluk and Zilla swapped",
          body: "The taluk is smaller than the district. The order is Grama Panchayat, then Taluk Panchayat, then Zilla Panchayat at the top.",
        },
      ],
    },
  ],
};
