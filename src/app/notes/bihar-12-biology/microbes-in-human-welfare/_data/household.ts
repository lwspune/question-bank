import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MW_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Household Products",
  title: "Microbes in Household Products",
  oneLineDefinition:
    "Lactic acid bacteria sour and set milk into curd and raise its vitamin B12, bacteria leaven idli and dosa batter, baker's yeast raises bread, and chosen microbes give each cheese its character.",
  whyItMatters:
    "2 questions on this page, both one-mark MCQs: the 2024 and 2026 papers each asked which vitamin goes up when milk becomes curd. The board repeats this fact, so learn what lactic acid bacteria do to milk and keep the dough and cheese examples ready for the other options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmw-lab",
      name: "Lactic acid bacteria, dough and cheese",
      intuition:
        "Milk is food for Lactobacillus. As the bacteria feed and multiply they give out acid, and the acid makes the milk proteins clump: that clumping is the firm curd in your bowl. Raised bread and holey cheese follow the same idea, a microbe changing a food while it feeds on it.",
      definition:
        "- **Lactobacillus** and related microbes, together called **lactic acid bacteria (LAB)**, turn milk into **curd**.\n" +
        "- As they grow, LAB make **acids**, which **coagulate** the milk proteins and **partially digest** them.\n" +
        "- A spoon of old curd works as the **inoculum (starter)**: it carries millions of LAB, which multiply when the temperature suits them.\n" +
        "- Curd is more nutritious than milk because LAB **increase its vitamin B₁₂**. LAB living in our **stomach** also keep **disease-causing microbes** in check.\n" +
        "- **Bacteria** ferment the batter of **idli and dosa**, and the **CO₂** they release makes it puff up. Bread dough is fermented by **baker's yeast, Saccharomyces cerevisiae**.\n" +
        "- **Toddy**, a drink of parts of southern India, is fermented **palm sap**. Microbes also ferment **fish, soyabean and bamboo shoots** into foods.\n" +
        "- Each **cheese** owes its texture, flavour and taste to its microbe: **Propionibacterium sharmanii** makes the CO₂ that leaves large holes in **Swiss cheese**, and a **fungus** grown on **Roquefort cheese** ripens it.",
      table: {
        columns: ["Food", "Microbe", "Its job"],
        rows: [
          {
            cells: [
              "Curd",
              "Lactic acid bacteria such as Lactobacillus",
              "Acids set and partly digest milk proteins; vitamin B₁₂ rises",
            ],
          },
          { cells: ["Idli and dosa batter", "Bacteria", "CO₂ puffs up the batter"] },
          { cells: ["Bread", "Baker's yeast (Saccharomyces cerevisiae)", "Ferments the dough"] },
          { cells: ["Swiss cheese", "Propionibacterium sharmanii", "Much CO₂ leaves large holes"] },
          { cells: ["Roquefort cheese", "A specific fungus", "Ripens it and gives its flavour"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Fresh milk is sweet and runny, but the curd made from it is sour and firm. Explain both changes in terms of the bacteria.",
        steps: [
          "Lactic acid bacteria grow in the milk and release acids, so the curd tastes sour.",
          "The acids coagulate the milk proteins and partly digest them, so the liquid sets firm.",
        ],
        answer: "The acids made by LAB make it sour, and they coagulate the milk proteins, which sets it",
      },
      practiceSet: [
        {
          prompt: "Which bacterium makes the CO₂ that leaves large holes in Swiss cheese?",
          answer: "Propionibacterium sharmanii",
        },
        {
          prompt: "What is the starter added to milk to make curd, and what does it carry?",
          answer: "A little old curd; it carries millions of lactic acid bacteria",
        },
        { prompt: "Which microbe ferments the dough for bread?", answer: "Baker's yeast, Saccharomyces cerevisiae" },
        { prompt: "Which traditional drink is made by fermenting the sap of palms?", answer: "Toddy" },
      ],
      pyqExampleId: "1330b1bf-af10-4b3e-895a-41fc5ffd241b",
      traps: [
        {
          title: "Bacteria for idli, yeast for bread",
          body: "The book says idli and dosa batter is fermented by bacteria. Only bread dough is named with baker's yeast, so do not write yeast for idli.",
        },
        {
          title: "Swiss cheese holes come from a bacterium",
          body: "The holes are CO₂ made by Propionibacterium sharmanii. The fungus belongs to Roquefort cheese, where it ripens the cheese.",
        },
        {
          title: "The starter must be alive",
          body: "Old curd sets new milk only because it carries living LAB. Boiled curd, with its bacteria killed, would not set the milk.",
        },
      ],
    },
  ],
};
