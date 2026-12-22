import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_DV_FACILITIES_NOTE: SubtopicNote = {
  subtopicName: "Public Facilities",
  title: "Public Facilities: What Money in Your Pocket Cannot Buy",
  oneLineDefinition:
    "Many important goods and services, such as schools, health care, security and a ration system, are best and most cheaply provided for everyone together by the government, because money alone cannot buy them.",
  whyItMatters:
    "1 question: the 2025 paper asked which public facilities the government provides, with two described (2 marks). Name each facility and say what it gives the people.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxdv-public-facilities",
      name: "Public facilities and why they are given collectively",
      intuition:
        "One family cannot hire its own police force, run its own school or keep a whole town free of disease. Done together for everyone, these things cost far less and reach every home. That is why the government provides them.",
      definition:
        "- **Money cannot buy everything.** Usually it cannot buy a **pollution-free environment**, make sure you get **medicines that are not adulterated**, or protect you from **infectious diseases** unless the whole community takes care.\n" +
        "- For many important things, the **best and cheapest way** is to provide them **collectively**: security for a whole locality costs less than a guard for every house.\n" +
        "- You can study because the government opens **schools** for all children. Where these are missing, many children, especially **girls**, cannot reach high school.\n" +
        "- **Kerala** has a low infant mortality rate because it has enough **basic health and educational facilities**.\n" +
        "- Where the **Public Distribution System (PDS)** works well, people's **health and nutrition** are likely to be better.",
      table: {
        columns: ["Public facility", "What it gives the people"],
        rows: [
          {
            cells: ["Government schools", "Free or low-cost education for every child, girls included"],
            noteAmber: "Board 2025 asked for two public facilities described (2 marks): health and education are the safest pair.",
          },
          { cells: ["Government hospitals and health centres", "Treatment at low cost, which keeps infant deaths down"] },
          { cells: ["Public Distribution System (ration shops)", "Food grains at fair prices, so people eat better"] },
          { cells: ["Collective security", "Safety for the whole locality at a lower cost than private guards"] },
          { cells: ["Clean water and a clean environment", "Protection from infectious diseases for the whole community"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is it cheaper to provide security for a whole locality than for each house separately?",
        steps: [
          "If every house hires its own guard, each family pays the full cost alone.",
          "One security service shared by the locality protects every house, and its cost is shared by all.",
        ],
        answer: "Because a shared service spreads one cost over everybody, so each family pays far less",
      },
      practiceSet: [
        { prompt: "Why does Kerala have a low infant mortality rate?", answer: "It has enough basic health and educational facilities" },
        { prompt: "In a study, 90 per cent of rural people in Tamil Nadu used a ration shop, but only 35 per cent in West Bengal. Where are rural people likely to be better off?", answer: "In Tamil Nadu, because more of them get food through the PDS" },
        { prompt: "Name one thing that money usually cannot buy for you alone.", answer: "A pollution-free environment (or medicines that are surely not adulterated)" },
      ],
      pyqExampleId: "39cca4b1-c05a-458d-a07f-b2d4aa49e57c",
      traps: [
        {
          title: "Only naming the facility",
          body: "\"Describe two facilities\" needs each facility AND what it does for the people. \"Schools, hospitals\" alone gets half the marks.",
        },
        {
          title: "Money buys everything",
          body: "The book's point is the opposite: income alone cannot buy clean air, safe medicines or protection from disease. Write that in a reason answer.",
        },
      ],
    },
  ],
};
