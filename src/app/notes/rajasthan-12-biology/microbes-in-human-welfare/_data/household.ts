import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Household Products",
  title: "Microbes in Household Products",
  oneLineDefinition:
    "In the kitchen, lactic acid bacteria set milk into curd and add vitamin B₁₂, bacteria raise idli and dosa batter, and the yeast Saccharomyces cerevisiae raises bread dough with carbon dioxide.",
  whyItMatters:
    "3 Rajasthan Board questions, one each in 2023, 2025 and 2026. The board asked for the name of brewer's yeast with one use, the vitamin that makes curd richer than milk, and a blank naming the yeast that ferments bread dough.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-curd",
      name: "Lactic acid bacteria and curd",
      intuition:
        "Curd is milk that bacteria have worked on. They feed, multiply and give out acid, and the acid makes the milk protein clump into a soft solid.",
      definition:
        "- Bacteria such as **Lactobacillus**, together called **lactic acid bacteria (LAB)**, grow in milk and change it into **curd**.\n" +
        "- As they grow, LAB make **acids**. The acids **coagulate** the milk proteins and **partly digest** them.\n" +
        "- The spoon of old curd added to fresh milk is the **inoculum** or **starter**. It carries millions of LAB, which multiply when the temperature is suitable.\n" +
        "- Curd is **more nutritious** than milk: LAB **raise its vitamin B₁₂**.\n" +
        "- Inside our **stomach**, LAB also help by **keeping disease-causing microbes in check**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Starter added", "A little curd brings millions of LAB into fresh milk"] },
          { cells: ["LAB multiply", "Growth is fast only at a suitable, warm temperature"] },
          { cells: ["Acid made", "Milk proteins coagulate and are partly digested"] },
          { cells: ["Curd formed", "Vitamin B12 content goes up"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two bowls of milk each get a spoon of curd. One is kept in a warm kitchen, the other in a fridge. The warm bowl sets by morning; the cold one is still liquid. Explain.",
        steps: [
          "The spoon of curd is a starter carrying lactic acid bacteria.",
          "LAB multiply only at a suitable warm temperature, so in the fridge they hardly grow.",
          "In the warm bowl they multiply and make acid, which coagulates the milk proteins into curd.",
        ],
        answer: "The bacteria in the starter multiply and make acid only when warm; in the cold bowl too little acid formed to set the milk",
      },
      practiceSet: [
        { prompt: "Name the group of bacteria that turns milk into curd, with one genus.", answer: "Lactic acid bacteria (LAB), for example Lactobacillus" },
        { prompt: "What do the acids made by LAB do to milk proteins?", answer: "They coagulate the proteins and partly digest them" },
        { prompt: "What is the small amount of curd added to fresh milk called?", answer: "The inoculum or starter" },
        { prompt: "How do lactic acid bacteria help us in the stomach?", answer: "They keep disease-causing microbes in check" },
      ],
      pyqExampleId: "2d7c6d3f-41c0-47c0-90bd-4d9247e41c29",
      traps: [
        {
          title: "Two different benefits",
          body: "LAB raise vitamin B12 in curd, and LAB in the stomach check harmful microbes. Write each as its own point; one does not cause the other.",
        },
        {
          title: "Acid, not gas, sets curd",
          body: "Curd sets because acid coagulates milk protein. Gas (carbon dioxide) is what puffs up dough, not what thickens milk.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-yeast",
      name: "Baker's yeast, brewer's yeast and fermented dough",
      intuition:
        "Yeast and some bacteria ferment the sugar in dough and give off carbon dioxide. The gas is trapped as bubbles, and the dough swells.",
      definition:
        "- The batter for **idli and dosa** is fermented by **bacteria**. It looks puffed up because of the **carbon dioxide** they produce.\n" +
        "- Dough for **bread** is fermented by **baker's yeast, Saccharomyces cerevisiae**.\n" +
        "- The very same species is called **brewer's yeast** when it ferments **malted cereals and fruit juices** into **ethanol**, for wine, beer, whisky, brandy and rum. Wine and beer are not distilled; whisky, brandy and rum are distilled.\n" +
        "- **Toddy**, a drink of parts of southern India, comes from fermented **palm sap**. Microbes also ferment fish, soyabean and bamboo shoots into foods.\n" +
        "- Write a scientific name with the genus capitalised and the species in small letters, and underline it when you write by hand.",
      table: {
        columns: ["Food or drink", "Fermented by", "Result"],
        rows: [
          { cells: ["Idli and dosa batter", "Bacteria", "Carbon dioxide puffs up the batter"] },
          { cells: ["Bread dough", "Saccharomyces cerevisiae (baker's yeast)", "Dough rises with carbon dioxide"] },
          { cells: ["Malted cereals, fruit juice", "Saccharomyces cerevisiae (brewer's yeast)", "Ethanol for alcoholic drinks"] },
          { cells: ["Toddy", "Microbes in palm sap", "A traditional fermented drink"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bread dough is mixed with yeast and kept in a warm place. After two hours it is twice its size and full of small holes. What made the holes, and which organism made it?",
        steps: [
          "The yeast in bread dough is Saccharomyces cerevisiae.",
          "It ferments the sugar in the dough and gives off carbon dioxide.",
          "The gas is trapped as bubbles, which leave holes and make the dough rise.",
        ],
        answer: "Carbon dioxide, given off by the yeast Saccharomyces cerevisiae as it fermented the dough",
      },
      practiceSet: [
        { prompt: "Which kind of microbe ferments idli and dosa batter?", answer: "Bacteria" },
        { prompt: "Name two alcoholic drinks made without distillation.", answer: "Wine and beer" },
        { prompt: "What is toddy made from?", answer: "The fermented sap of palms" },
      ],
      pyqExampleId: "57a40c35-7401-4e70-a589-af3d70db4341",
      traps: [
        {
          title: "Bacteria for idli, yeast for bread",
          body: "Idli and dosa batter is fermented by bacteria. Only the bread dough uses baker's yeast.",
        },
        {
          title: "One yeast, two names",
          body: "Baker's yeast and brewer's yeast are both Saccharomyces cerevisiae. Do not write two different species.",
        },
        {
          title: "Spell the name in full",
          body: "Write Saccharomyces cerevisiae with a capital S only on the genus. A wrongly spelt name, or a bare \"yeast\" where the blank wants the species, can lose the mark.",
        },
      ],
    },
  ],
};
