import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_SDGS_NOTE: SubtopicNote = {
  subtopicName: "Development and environment: MDGs and SDGs",
  title: "Development and environment: MDGs and SDGs",
  oneLineDefinition:
    "The eight Millennium Development Goals of 2000 to 2015 and the seventeen Sustainable Development Goals that replaced them, with the number of each goal.",
  whyItMatters:
    "4 questions, one each from four shifts. Every one of them turns on goal numbers: match four goals to their numbers, put five themes in order of their goal number, or name the theme of SDG 7. Learn the seventeen numbers by heart and these are free marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdsd-goals",
      name: "The seventeen goals and their numbers",
      intuition:
        "The list moves outward: from the person (poverty, hunger, health, education, gender), to the economy and cities, to the planet (climate, sea, land), and ends with the institutions and partnerships that hold it together.",
      definition:
        "- The **Millennium Development Goals (MDGs)** were eight goals for 2000 to 2015: end extreme poverty and hunger, universal primary education, gender equality, lower child mortality, better maternal health, fight HIV/AIDS, malaria and other diseases, environmental sustainability, and a global partnership for development.\n" +
        "- The **Sustainable Development Goals (SDGs)** replaced them. The UN adopted them in September 2015 as the **2030 Agenda for Sustainable Development**: **17 goals** with **169 targets**, to be met by 2030.\n" +
        "- Unlike the MDGs, which were aimed mainly at developing countries, the SDGs apply to every country.\n" +
        "- Group the numbers to remember them: goals 1 to 6 are basic needs, 7 to 11 the economy and cities, 12 to 15 the planet, 16 and 17 institutions and partnership.",
      table: {
        columns: ["Goal", "Theme"],
        rows: [
          { cells: ["SDG 1", "No Poverty"] },
          {
            cells: ["SDG 2", "Zero Hunger"],
            pyqExampleId: "cd1c6de1-7e60-45ae-b341-c31f0a972341",
            noteAmber: "22 August 2024, Shift 2: Zero Hunger is SDG 2, Sustainable Cities SDG 11, Clean Energy SDG 7, Climate Action SDG 13.",
          },
          { cells: ["SDG 3", "Good Health and Well-being"] },
          {
            cells: ["SDG 4", "Quality Education"],
            pyqExampleId: "c7434022-aeb3-41c7-bcd6-d10f9b1d3b99",
            noteAmber: "22 August 2024, Shift 1: Zero Hunger (2), Quality Education (4), Gender Equality (5), Climate Action (13), Peace and Justice (16).",
          },
          { cells: ["SDG 5", "Gender Equality"] },
          { cells: ["SDG 6", "Clean Water and Sanitation"] },
          { cells: ["SDG 7", "Affordable and Clean Energy"] },
          { cells: ["SDG 8", "Decent Work and Economic Growth"] },
          { cells: ["SDG 9", "Industry, Innovation and Infrastructure"] },
          { cells: ["SDG 10", "Reduced Inequalities"] },
          { cells: ["SDG 11", "Sustainable Cities and Communities"] },
          {
            cells: ["SDG 12", "Responsible Consumption and Production"],
            pyqExampleId: "d574c8af-ac4a-4ade-b496-d7877d10b24d",
            noteAmber: "30 August 2024, Shift 1: goals 12 to 15 come in this order: consumption, climate, water, land.",
          },
          { cells: ["SDG 13", "Climate Action"] },
          { cells: ["SDG 14", "Life Below Water"] },
          { cells: ["SDG 15", "Life on Land"] },
          { cells: ["SDG 16", "Peace, Justice and Strong Institutions"] },
          { cells: ["SDG 17", "Partnerships for the Goals"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these goals in increasing order of their number: Life on Land, Clean Water and Sanitation, Reduced Inequalities, No Poverty, Partnerships for the Goals.",
        steps: [
          "No Poverty is SDG 1 and Clean Water and Sanitation is SDG 6.",
          "Reduced Inequalities is SDG 10 and Life on Land is SDG 15.",
          "Partnerships for the Goals closes the list as SDG 17.",
        ],
        answer: "No Poverty (1), Clean Water (6), Reduced Inequalities (10), Life on Land (15), Partnerships (17)",
      },
      practiceSet: [
        { prompt: "Which SDG is Good Health and Well-being?", answer: "SDG 3" },
        { prompt: "What is the theme of SDG 9?", answer: "Industry, Innovation and Infrastructure" },
        { prompt: "How many Millennium Development Goals were there, and for which years?", answer: "Eight, for 2000 to 2015" },
        { prompt: "How many targets sit under the seventeen SDGs?", answer: "169" },
      ],
      pyqExampleId: "95e5e0da-9ad3-463c-8689-d53473c25696",
      traps: [
        {
          title: "Water comes before land",
          body: "Life Below Water is SDG 14 and Life on Land is SDG 15. Climate Action sits just before them at 13, and Responsible Consumption and Production at 12.",
        },
        {
          title: "Energy is 7, not 13",
          body: "Affordable and Clean Energy is SDG 7, with the economic goals. Climate Action is SDG 13, with the planet goals. An option that swaps them is the usual distractor.",
        },
      ],
    },
  ],
};
