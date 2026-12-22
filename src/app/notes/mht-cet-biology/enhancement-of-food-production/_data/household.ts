import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Human Welfare",
  title: "Microbes in Human Welfare: Fermented Foods at Home",
  oneLineDefinition:
    "How bacteria turn rice and black gram batter into dosa, idli and dhokla, and milk into curd and buttermilk, with the name of each microbe.",
  whyItMatters:
    "1 question, from 2026 (24 April, Shift I): which two bacteria ferment the batter of dosa, dhokla and idli. The wrong options were other real pairs of microbes, so learn the exact names. Yoghurt and cheese, which the papers set as industrial products, are on the industrial production page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-household-foods",
      name: "Fermented foods: dosa, idli, dhokla, curd and buttermilk",
      intuition:
        "Leave a batter of soaked rice and black gram overnight and it rises and turns a little sour. Bacteria from the air did that work. Each home food has its own named microbe, and the CET asks the name.",
      definition:
        "Biotechnology grew in two phases: **traditional** (up to 1970), based on fermentation by bacteria and used for many indigenous foods, and **modern** (after 1970).\n" +
        "- **Dosa, idli and dhokla:** a batter of **rice and black gram** is fermented by airborne bacteria, **Leuconostoc** and **Streptococcus** species. The **CO₂** they release puffs up the dough.\n" +
        "- **Lactic acid bacteria (LAB)** such as *Lactobacillus* ferment the milk sugar **lactose** into **lactic acid**, which coagulates and partly digests the milk protein **casein**. The starter (inoculum) holds millions of LAB.\n" +
        "- **Curd:** Indian curd is made by adding *Lactobacillus acidophilus* to milk. It also checks the growth of disease-causing microbes.\n" +
        "- **Buttermilk:** the sour liquid left after butter is churned out of curd.",
      table: {
        columns: ["Food", "Microbe", "What it does"],
        rows: [
          { cells: ["Dosa, idli, dhokla", "*Leuconostoc* and *Streptococcus* (bacteria from the air)", "Ferment rice and black gram batter; CO₂ puffs it up"] },
          { cells: ["Curd", "*Lactobacillus acidophilus*", "Lactic acid coagulates casein; checks harmful microbes"] },
          { cells: ["Buttermilk", "Comes from curd", "Sour liquid left after churning out butter"] },
        ],
      },
      pyqExampleId: "ed1b0972-e0cb-45ec-91a7-430677595b27",
      selfCheckExample: {
        prompt: "A spoon of curd stirred into warm milk sets the whole bowl by morning. Which bacterium does the book name for Indian curd, what does it make from the milk sugar, and what does that do to casein?",
        steps: [
          "Indian curd is made with *Lactobacillus acidophilus*.",
          "It ferments lactose into lactic acid.",
          "Lactic acid coagulates and partly digests casein, so the milk sets.",
        ],
        answer: "*Lactobacillus acidophilus*; it makes lactic acid, which coagulates casein.",
      },
      practiceSet: [
        { prompt: "Which gas makes idli batter puff up?", answer: "Carbon dioxide (CO₂)" },
        { prompt: "What does the starter (inoculum) used for curd carry?", answer: "Millions of lactic acid bacteria" },
        { prompt: "What is buttermilk?", answer: "The sour liquid left after butter is churned out of curd" },
        { prompt: "Up to which year does the book count the traditional phase of biotechnology?", answer: "1970" },
      ],
      traps: [
        {
          title: "Leuconostoc, not Lactobacillus, for dosa",
          body: "*Lactobacillus* is the curd bacterium, so the option \"Lactobacillus and Streptococcus\" looks right. The book names **Leuconostoc and Streptococcus** for dosa, idli and dhokla.",
        },
        {
          title: "Curd and yoghurt use different bacteria",
          body: "Curd: *Lactobacillus acidophilus*. Yoghurt: *Streptococcus thermophilus* with *Lactobacillus bulgaricus*. Keep the two pairs apart.",
        },
      ],
    },
  ],
};
