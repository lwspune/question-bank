import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Household Products",
  title: "Microbes in Household Products",
  oneLineDefinition:
    "Everyday foods are made by microbes: lactic acid bacteria set milk into curd, yeast raises bread dough, palm sap ferments into toddy, and bacteria and fungi ripen cheese.",
  whyItMatters:
    "4 questions, all short. The 2023 MCQ and the 2024 blank both asked the bacteria that turn milk into curd; the 2025 paper had a true or false (not all microbes are pathogenic); a 2024 written answer asked why Swiss cheese has big holes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-curd",
      name: "Useful microbes and lactic acid bacteria in curd",
      intuition:
        "Mothers add a spoon of yesterday's curd to warm milk at night. That spoon is a starter full of bacteria, and by morning they have multiplied and made enough acid to set the whole bowl.",
      definition:
        "- Microbes are found everywhere: in soil, water and air, and inside the bodies of animals and plants. Many cause disease, but **not all microbes are pathogenic**: a great many are **useful** to humans.\n" +
        "- **Curd**: micro-organisms such as **Lactobacillus** and others, commonly called **lactic acid bacteria (LAB)**, grow in milk and convert it to curd. They produce **acids** that **coagulate** and partially **digest the milk proteins**.\n" +
        "- A small amount of curd added to fresh milk acts as the **inoculum or starter**. It holds millions of LAB, which multiply at a suitable temperature and turn the milk to curd.\n" +
        "- LAB also **improve nutritional quality** by increasing **vitamin B12**. In our **stomach**, LAB play a useful role in **checking disease-causing microbes**.",
      table: {
        columns: ["Point", "Fact to write"],
        rows: [
          { cells: ["Microbe", "Lactobacillus (lactic acid bacteria)"] },
          { cells: ["What it makes", "Acids that coagulate and partly digest milk proteins"] },
          { cells: ["Starter", "A little curd added to fresh milk"] },
          { cells: ["Vitamin increased", "Vitamin B12"] },
          { cells: ["Role in the stomach", "Checks disease-causing microbes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cook adds a spoon of curd to milk at 40°C and another to milk kept in a refrigerator. Which sets into curd first, and why?",
        steps: [
          "The spoon of curd is a starter carrying millions of lactic acid bacteria.",
          "These bacteria multiply only at a suitable warm temperature; cold slows them down.",
        ],
        answer: "The warm milk, because the lactic acid bacteria multiply there and make the acid that sets it",
      },
      practiceSet: [
        { prompt: "Which vitamin do lactic acid bacteria increase in curd?", answer: "Vitamin B12" },
        { prompt: "What is the small amount of curd added to fresh milk called?", answer: "The inoculum or starter" },
        { prompt: "Name one useful role of lactic acid bacteria in our stomach.", answer: "They check disease-causing microbes" },
      ],
      pyqExampleId: "71543740-6f0f-40a6-91bc-6e3f9146a219",
      traps: [
        {
          title: "Lactobacillus, not yeast",
          body: "Saccharomyces cerevisiae is the yeast of bread and beer. Milk is turned into curd by Lactobacillus, a bacterium.",
        },
        {
          title: "Read the true or false carefully",
          body: "'All microbes are not pathogenic' means not every microbe causes disease, which is true. Write True and give a useful microbe as the reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmw-swisscheese",
      name: "Dough, toddy and cheese: yeast and the cheese makers",
      intuition:
        "Bubbles do the work in bread and in Swiss cheese. A microbe breathing out carbon dioxide inside a soft mass leaves pockets of gas, and the pockets stay behind as the puffiness of bread or the holes in cheese.",
      definition:
        "- **Dough** for **dosa and idli** is fermented by **bacteria**; its puffed-up look comes from the **carbon dioxide** they produce.\n" +
        "- Dough for **bread** is fermented with **baker's yeast, Saccharomyces cerevisiae**.\n" +
        "- **Toddy** is an old drink of south India, made by letting **palm sap ferment**.\n" +
        "- Microbes are also used to ferment fish, soyabean and bamboo shoots into foods.\n" +
        "- **Cheese** is one of the oldest foods made with microbes. Its **texture, flavour and taste** depend on the microbes used.\n" +
        "- **Swiss cheese** has **large holes** because of the **large amount of carbon dioxide** produced by the bacterium **Propionibacterium sharmanii**.\n" +
        "- **Roquefort cheese** is ripened by growing a **specific fungus** on it, which gives it its flavour.",
      table: {
        columns: ["Food", "Microbe", "What the microbe does"],
        rows: [
          { cells: ["Bread", "Saccharomyces cerevisiae (baker's yeast)", "Ferments dough, gives carbon dioxide"] },
          { cells: ["Idli and dosa batter", "Bacteria", "Ferment batter; carbon dioxide puffs it"] },
          { cells: ["Toddy", "Microbes in palm sap", "Ferment the sap"] },
          { cells: ["Swiss cheese", "Propionibacterium sharmanii", "Large amount of carbon dioxide makes big holes"] },
          { cells: ["Roquefort cheese", "A specific fungus", "Ripens it and gives flavour"] },
        ],
      },
      selfCheckExample: {
        prompt: "Idli batter left overnight rises and turns spongy. Which kind of microbe is at work, and which gas makes it spongy?",
        steps: [
          "Idli and dosa batter is fermented by bacteria.",
          "The bacteria give off carbon dioxide, and the trapped gas puffs the batter up.",
        ],
        answer: "Bacteria; carbon dioxide",
      },
      practiceSet: [
        { prompt: "Which fungus-ripened cheese gets its flavour from a specific fungus grown on it?", answer: "Roquefort cheese" },
        { prompt: "Name the yeast used to make bread.", answer: "Saccharomyces cerevisiae (baker's yeast)" },
        { prompt: "What is toddy made from?", answer: "Fermented sap from palms" },
      ],
      pyqExampleId: "2a50ed48-8ffc-43a6-8233-e8a66d66c1ce",
      traps: [
        {
          title: "A bacterium, not a fungus, makes the holes",
          body: "The holes in Swiss cheese come from carbon dioxide made by the bacterium Propionibacterium sharmanii. The fungus belongs to Roquefort cheese.",
        },
        {
          title: "Name the gas and the microbe",
          body: "'Because of gas' is half an answer. Write that a large amount of carbon dioxide is made by Propionibacterium sharmanii.",
        },
      ],
    },
  ],
};
