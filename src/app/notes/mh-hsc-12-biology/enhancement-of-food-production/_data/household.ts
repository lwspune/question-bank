import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Human Welfare",
  title: "Microbes in Food: Idli, Curd, Yoghurt and Cheese",
  oneLineDefinition:
    "Microbes used in preparing food at home: fermenting bacteria in idli, dosa and dhokla, lactic acid bacteria in curd, yoghurt and buttermilk, moulds and bacteria in cheese, and mushrooms as food.",
  whyItMatters:
    "Four exercise questions: what makes idlis puffy, the benefits of lactic acid bacteria, household microbes with examples, and a food made with microbes (bread). The food and microbe table answers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-food-microbes",
      name: "Fermenting microbes in food",
      intuition:
        "Leave a batter or warm milk with the right microbes and they eat its sugars. In idli batter they breathe out carbon dioxide that puffs it up; in milk they make lactic acid that sets it into curd.",
      definition:
        "Biotechnology began as **traditional** biotechnology (up to 1970), based on fermentation by bacteria, and became **modern** biotechnology after 1970.\n\n" +
        "Foods made with microbes:\n" +
        "- **Idli, dosa and dhokla:** a batter of rice and black gram is fermented by air-borne *Leuconostoc* and *Streptococcus* bacteria. The **CO₂** produced **puffs up the dough**.\n" +
        "- **Lactic acid bacteria (LAB)** such as *Lactobacillus* ferment the **lactose** of milk into **lactic acid**, which **coagulates** milk and **partly digests** its protein **casein**. The starter (inoculum) contains millions of LAB.\n" +
        "- **Curd:** milk inoculated with *Lactobacillus acidophilus*; it also **checks the growth of disease-causing microbes**.\n" +
        "- **Yoghurt:** milk curdled by *Streptococcus thermophilus* and *Lactobacillus bulgaricus*.\n" +
        "- **Buttermilk:** the acidulated liquid left after churning butter from curd.\n" +
        "- **Cheese:** milk coagulated by LAB, whey filtered off, and the solid ripened by moulds. **Roquefort** and **Camembert** cheese are ripened by *Penicillium roquefortii* and *P. camembertii*; the large **holes in Swiss cheese** come from CO₂ made by *Propionibacterium shermanii*.\n" +
        "- **Bread:** baker's yeast ferments the dough and its CO₂ makes the bread rise.\n" +
        "- **Mushrooms and truffles** (higher fungi) are eaten directly: their fruiting bodies are sugar free and fat free but rich in protein, vitamins and minerals.",
      table: {
        columns: ["Food", "Microbe"],
        rows: [
          {
            cells: ["Idli, dosa, dhokla", "Leuconostoc and Streptococcus"],
            pyqExampleId: "dcc15750-7e56-441b-a08a-21f42d414410",
          },
          { cells: ["Curd", "Lactobacillus acidophilus"] },
          { cells: ["Yoghurt", "Streptococcus thermophilus, Lactobacillus bulgaricus"] },
          { cells: ["Roquefort, Camembert cheese", "Penicillium roquefortii, P. camembertii"] },
          { cells: ["Swiss cheese (holes)", "Propionibacterium shermanii"] },
          {
            cells: ["Bread", "Baker's yeast (Saccharomyces cerevisiae)"],
            pyqExampleId: "1097f97f-f891-430e-a314-dca15491f450",
          },
        ],
      },
      pyqExampleId: "6b146740-260d-44b6-821c-23791032490d",
      selfCheckExample: {
        prompt: "Give two benefits of lactic acid bacteria other than coagulating milk.",
        steps: [
          "The lactic acid they make also acts on the milk protein.",
          "In curd they keep harmful microbes from growing.",
        ],
        answer: "They partly digest the milk protein casein, and they check the growth of disease-causing microbes.",
      },
      practiceSet: [
        { prompt: "What makes idlis puffy?", answer: "Carbon dioxide produced during fermentation by Leuconostoc and Streptococcus bacteria" },
        { prompt: "Which bacterium is used to prepare Indian curd?", answer: "Lactobacillus acidophilus" },
        { prompt: "What causes the large holes in Swiss cheese?", answer: "CO₂ produced by the bacterium Propionibacterium shermanii" },
        { prompt: "Which sugar of milk do LAB ferment?", answer: "Lactose, into lactic acid" },
      ],
      traps: [
        {
          title: "Idli is bacteria, bread is yeast",
          body: "Idli, dosa and dhokla batter is fermented by **bacteria** (*Leuconostoc*, *Streptococcus*); bread dough by **yeast**. Both rise because of CO₂.",
        },
      ],
    },
  ],
};
