import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MW_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Household Products",
  title: "Microbes in Household Products",
  oneLineDefinition:
    "Lactic acid bacteria turn milk into curd, bacteria and yeast leaven dough with carbon dioxide, and particular microbes give each cheese its texture, flavour and taste.",
  whyItMatters:
    "15 questions, 11 of them from board papers: two in 2022, one in 2023, three in 2024, two in 2025 and three in 2026. The board asks why curd is better than milk, which microbe sets curd or leavens bread, and which microbe makes the holes in Swiss cheese.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmw-curd",
      name: "Curd, dough and bread",
      intuition:
        "In each kitchen use, a microbe feeds on the food and changes it: lactic acid bacteria sour and thicken milk, and fermenting microbes give off carbon dioxide that puffs up dough.",
      definition:
        "- **Lactobacillus** and others, called **lactic acid bacteria (LAB)**, grow in milk and convert it to **curd**. While growing they produce **acids** that **coagulate and partially digest the milk proteins**.\n" +
        "- A small amount of curd added to fresh milk as **inoculum or starter** contains millions of LAB, which multiply at suitable temperatures.\n" +
        "- Curd has better nutritional quality than milk, because LAB **increase vitamin B₁₂**. In our **stomach** too, LAB **check disease-causing microbes**.\n" +
        "- The dough for **dosa and idli** is fermented by **bacteria**; its puffed-up look is due to the **carbon dioxide** produced.\n" +
        "- Dough for **bread** is fermented by **baker's yeast, Saccharomyces cerevisiae**.\n" +
        "- Microbes release gases during metabolism: CO₂ puffs up dough, makes the holes in Swiss cheese and comes off in brewing.",
      table: {
        columns: ["Food", "Microbe", "What happens"],
        rows: [
          {
            cells: ["Curd", "Lactobacillus and other LAB", "Acids coagulate and partially digest milk proteins"],
            pyqExampleId: "63f0dd3b-8dcb-4a95-be8a-73ba4ca402b2",
            noteAmber: "Board 2024: the kind of bacterium Lactobacillus is.",
          },
          { cells: ["Idli and dosa batter", "Bacteria", "CO2 puffs up the dough"] },
          {
            cells: ["Bread", "Baker's yeast (Saccharomyces cerevisiae)", "Dough is fermented"],
            pyqExampleId: "8c68a420-02a6-4e32-87c0-8bd2d821893e",
            noteAmber: "Board 2026: microbes commonly used in the kitchen.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A spoonful of yesterday's curd is stirred into warm milk, and by morning it has set. What did the spoonful supply, and what did those organisms do to the milk proteins?",
        steps: [
          "The old curd acts as an inoculum or starter: it carries millions of lactic acid bacteria.",
          "In warm milk the LAB multiply and produce acids, which coagulate and partially digest the milk proteins.",
        ],
        answer: "Lactic acid bacteria (the starter); their acids coagulated and partially digested the milk proteins",
      },
      practiceSet: [
        { prompt: "Which vitamin rises when milk turns to curd?", answer: "Vitamin B12" },
        { prompt: "Which gas makes idli batter puff up?", answer: "Carbon dioxide" },
        { prompt: "Name the yeast used to make bread.", answer: "Saccharomyces cerevisiae (baker's yeast)" },
      ],
      pyqExampleId: "d1894fb3-3b1b-4013-8f50-0d8054ad07b7",
      traps: [
        {
          title: "Two separate benefits of LAB",
          body: "LAB raise vitamin B12 in curd, and LAB in the stomach check disease-causing microbes. Both are true, but one does not explain the other.",
        },
        {
          title: "Bacteria for idli, yeast for bread",
          body: "NCERT says the dough for dosa and idli is fermented by bacteria, while bread dough uses baker's yeast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-cheese",
      name: "Cheese and other fermented foods",
      intuition:
        "A cheese is named by its texture, flavour and taste, and each of these comes from the microbe used.",
      definition:
        "- **Cheese** is one of the oldest foods made with microbes. Varieties are known by their **texture, flavour and taste**, the specificity coming from the **microbes used**.\n" +
        "- The large **holes in Swiss cheese** are due to a large amount of **CO₂** produced by the bacterium **Propionibacterium sharmanii**.\n" +
        "- **Roquefort cheese** is **ripened by growing a specific fungus** on it, which gives it a particular flavour.\n" +
        "- **Toddy**, a traditional drink of parts of southern India, is made by **fermenting sap from palms**.\n" +
        "- Microbes also ferment **fish, soyabean and bamboo-shoots** to make foods.",
      table: {
        columns: ["Food", "How microbes make it"],
        rows: [
          {
            cells: ["Roquefort cheese", "Ripened by growing a specific fungus on it"],
            pyqExampleId: "5c11e233-83a1-4154-aaea-5c5fcf8586ab",
            noteAmber: "Board 2024: the microbe behind each cheese.",
          },
          { cells: ["Toddy", "Fermenting the sap of palms"] },
          { cells: ["Fish, soyabean, bamboo-shoots", "Fermented into foods"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two cheeses differ only in taste and flavour, though made from the same milk. What explains the difference?",
        steps: [
          "Each variety of cheese is known by its texture, flavour and taste.",
          "That specificity comes from the microbe used to make or ripen it.",
        ],
        answer: "Different microbes were used; the microbe gives each cheese its flavour and taste",
      },
      practiceSet: [
        { prompt: "What is toddy made from?", answer: "Fermented sap from palms" },
        { prompt: "What kind of microbe ripens Roquefort cheese?", answer: "A fungus" },
      ],
      pyqExampleId: "15d3866a-d2c7-4d5e-8e04-05b5a6db09a4",
      traps: [
        {
          title: "Swiss holes are bacterial",
          body: "The holes in Swiss cheese come from CO2 made by a bacterium. Ripening with a fungus belongs to Roquefort cheese.",
        },
        {
          title: "Spelling in the paper",
          body: "NCERT prints Propionibacterium sharmanii; some papers print shermanii. Both mean the same bacterium.",
        },
      ],
    },
  ],
};
