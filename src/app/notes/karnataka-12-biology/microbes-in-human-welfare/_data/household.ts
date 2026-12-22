import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MW_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Household Products",
  title: "Microbes in Household Products",
  oneLineDefinition:
    "In the kitchen, lactic acid bacteria set milk into curd, bacteria and yeast ferment dough with the carbon dioxide they give off, and a chosen microbe gives each cheese its own character.",
  whyItMatters:
    "1 question so far, a fill in the blank in the 2026 Exam 1 paper: the word for the bit of curd added to fresh milk. Part A blanks are built from NCERT sentences, so learn this section's key words exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmw-starter",
      name: "Curd starter, dough and cheese",
      intuition:
        "Every one of these foods is the work of a microbe eating part of the food and leaving behind an acid or a gas. Curd is the clearest case: a little old curd seeds fresh milk with bacteria, and their acid sets it.",
      definition:
        "- **Lactobacillus** and related bacteria, together called **lactic acid bacteria (LAB)**, grow in milk and turn it into **curd**.\n" +
        "- As they grow, LAB make **acids**, which **coagulate** the milk proteins and **partly digest** them.\n" +
        "- The little curd mixed into fresh milk is the **inoculum** (also called the **starter**). It holds millions of LAB, which multiply at a suitable temperature.\n" +
        "- Curd is more nutritious than milk because LAB **raise its vitamin B₁₂**. LAB in our **stomach** also keep disease-causing microbes in check.\n" +
        "- **Dosa and idli** batter is fermented by **bacteria**; **bread** dough by **baker's yeast, Saccharomyces cerevisiae**. In both, **CO₂** gas puffs up the dough.\n" +
        "- Each **cheese** gets its texture, flavour and taste from the microbe used: **Propionibacterium sharmanii** makes the CO₂ behind the big holes of **Swiss cheese**, and a **fungus** grown on **Roquefort cheese** ripens it.\n" +
        "- **Toddy** comes from fermenting **palm sap**; fish, soyabean and bamboo-shoots are fermented into foods too.",
      table: {
        columns: ["Food", "Microbe", "What the microbe does"],
        rows: [
          {
            cells: ["Curd", "Lactic acid bacteria (Lactobacillus)", "Acid coagulates and partly digests milk proteins; vitamin B12 rises"],
            pyqExampleId: "d128e593-76dd-4422-813b-c4c11107c668",
            noteAmber: "Board 2026 (Exam 1) asked for the word: inoculum.",
          },
          { cells: ["Dosa and idli batter", "Bacteria", "CO2 makes the batter rise"] },
          { cells: ["Bread", "Saccharomyces cerevisiae (baker's yeast)", "Ferments the dough"] },
          { cells: ["Swiss cheese", "Propionibacterium sharmanii", "Much CO2 leaves large holes"] },
          { cells: ["Roquefort cheese", "A fungus grown on it", "Ripens it and gives its flavour"] },
          { cells: ["Toddy", "Microbes in palm sap", "Ferment the sap into a drink"] },
        ],
      },
      selfCheckExample: {
        prompt: "Rani makes curd with milk that was boiled and then cooled, but she forgets to add any old curd. By the next day the milk has not set. Why not?",
        steps: [
          "Milk turns into curd only when lactic acid bacteria grow in it and make acid.",
          "Boiling killed the microbes in the milk, and no starter (inoculum) was added to bring in new LAB.",
          "With no LAB, no acid was made, so the milk proteins never coagulated.",
        ],
        answer: "No starter was added, so there were no lactic acid bacteria to make the acid that sets milk into curd",
      },
      practiceSet: [
        { prompt: "Name the genus of lactic acid bacteria NCERT gives as the curd maker.", answer: "Lactobacillus" },
        { prompt: "Which vitamin makes curd more nutritious than the milk it came from?", answer: "Vitamin B12" },
        { prompt: "What fermented food does Saccharomyces cerevisiae help make in a bakery?", answer: "Bread (it ferments the dough)" },
        { prompt: "Which bacterium is behind the large holes in Swiss cheese?", answer: "Propionibacterium sharmanii" },
      ],
      pyqExampleId: "d128e593-76dd-4422-813b-c4c11107c668",
      traps: [
        {
          title: "Inoculum, not colostrum",
          body: "A Part A blank gives a word list. Colostrum is the first milk a mother secretes after birth, and macrophages are immune cells. The curd added to fresh milk is the inoculum, or starter.",
        },
        {
          title: "The acid does the setting",
          body: "Milk sets because the acid made by LAB coagulates its proteins. 'Bacteria turn milk into curd' alone is too thin for a 2-mark answer: name the acid and what it does to the proteins.",
        },
        {
          title: "Idli by bacteria, bread by yeast",
          body: "NCERT says dosa and idli dough is fermented by bacteria. Baker's yeast belongs to bread dough.",
        },
      ],
    },
  ],
};
