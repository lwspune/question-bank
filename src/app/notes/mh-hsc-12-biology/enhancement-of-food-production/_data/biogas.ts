import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_BIOGAS_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Energy Generation",
  title: "Microbes in Energy Generation: Biogas",
  oneLineDefinition:
    "Biogas, a renewable fuel made by anaerobic microbes from cattle dung and other wastes: its composition, the biogas plant, the three stages of anaerobic digestion, and its benefits.",
  whyItMatters:
    "The 2026 board paper asked the composition and benefits of biogas; the exercise asks what biogas is and how it is produced. Remember the percentages and the three stages in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-biogas",
      name: "Biogas composition and production",
      intuition:
        "Cow dung is full of plant cellulose. Sealed away from air, one team of bacteria breaks it into sugars, a second turns those into acids, and a third turns the acids into methane, a gas that burns cleanly.",
      definition:
        "**Biogas** is a non-conventional, renewable fuel obtained by microbial fermentation. **Composition:** **methane CH₄ (50 to 60%)**, **CO₂ (30 to 40%)**, **H₂S (0 to 3%)**, and traces of CO, N₂ and H₂. It is highly inflammable.\n\n" +
        "Biogas plant:\n" +
        "- Common models: **KVIC** and **IARI**. **Cattle dung**, rich in cellulose, is the usual substrate; plant, domestic, farm and municipal wastes also work.\n" +
        "- A partly buried **digester** of brick and cement or steel, a **charge pit** to feed the slurry, and a **gas holder** above to collect the gas.\n\n" +
        "Three stages of anaerobic digestion:\n" +
        "- **Hydrolysis (solubilisation):** dung mixed with water 1:1 as slurry; hydrolytic bacteria (*Clostridium*, *Pseudomonas*) break carbohydrates into sugars, proteins into amino acids and lipids into fatty acids.\n" +
        "- **Acidogenesis:** acidogenic bacteria convert these into **formic and acetic acid**, H₂ and CO₂.\n" +
        "- **Methanogenesis:** **methanogens** such as *Methanobacterium* and *Methanococcus* convert acetate, H₂ and CO₂ into **methane**, CO₂ and water.\n\n" +
        "Benefits:\n" +
        "- Cheap, safe, renewable; easily generated, stored and transported.\n" +
        "- Used for cooking, domestic and street lighting, and small industries.\n" +
        "- Burns with a **blue flame without smoke**.\n" +
        "- Improves sanitation; eco-friendly.\n" +
        "- The leftover **sludge is a fertilizer**.",
      table: {
        columns: ["Stage", "Microbes", "Product"],
        rows: [
          { cells: ["Hydrolysis", "Clostridium, Pseudomonas", "Sugars, amino acids, fatty acids"] },
          { cells: ["Acidogenesis", "Acidogenic bacteria", "Formic and acetic acid, H₂, CO₂"] },
          {
            cells: ["Methanogenesis", "Methanobacterium, Methanococcus", "Methane, CO₂, water"],
            pyqExampleId: "abb37591-187d-41be-b7ee-6594ee03a2a8",
          },
        ],
      },
      pyqExampleId: "1ef7cae1-1305-4a09-b422-d3c9b178ee95",
      selfCheckExample: {
        prompt: "Which gas makes up most of biogas, and what share?",
        steps: ["Methane is the fuel gas; CO₂ is the next largest share."],
        answer: "Methane, 50 to 60%.",
      },
      practiceSet: [
        { prompt: "Give the composition of biogas.", answer: "Methane 50 to 60%, CO₂ 30 to 40%, H₂S 0 to 3%, with traces of CO, N₂ and H₂" },
        { prompt: "Name two methanogenic bacteria.", answer: "Methanobacterium and Methanococcus" },
        { prompt: "Name two common models of biogas plant.", answer: "KVIC and IARI" },
        { prompt: "Give three benefits of biogas.", answer: "Any three of: cheap and renewable, smokeless blue flame, used for cooking and lighting, improves sanitation, sludge used as fertilizer" },
      ],
      traps: [
        {
          title: "Methanogenesis is the last stage",
          body: "The order is **hydrolysis, acidogenesis, methanogenesis**. Methane appears only in the last stage, made by methanogens.",
        },
      ],
    },
  ],
};
