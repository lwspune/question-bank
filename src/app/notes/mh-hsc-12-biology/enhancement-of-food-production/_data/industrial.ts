import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Role of Microbes in Industrial Production",
  title: "Microbes in Industry: Beverages, Acids, Vitamins, Antibiotics and Enzymes",
  oneLineDefinition:
    "Industrial fermentation in fermenters: alcoholic beverages from yeast, organic acids, vitamins, antibiotics and enzymes with their microbial sources, and gibberellin from a fungus.",
  whyItMatters:
    "Ten questions, nearly all of them product and source pairs. The board asked the source of chloromycetin (2024) and the yeast behind wine and whisky (2026). Learn the source tables cold.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-beverages-acids",
      name: "Beverages, organic acids and vitamins",
      intuition:
        "Give a yeast sugar without air and it makes alcohol; give a mould sugar and it makes acids or vitamins. Industry grows them in huge tanks, the fermenters, and harvests what they make.",
      definition:
        "- Fermentation products (beverages, acids, vitamins, hormones, enzymes, antibiotics) are mostly **secondary metabolites**, made in the **idiophase** and not needed for the microbe's growth.\n" +
        "- Industrial production uses large vessels, **fermenters**, which give a controlled environment for growth.\n\n" +
        "Alcoholic beverages:\n" +
        "- The yeast *Saccharomyces cerevisiae* var. *ellipsoidis* (**brewer's yeast**) ferments **malted cereals and fruit juices** to **ethanol**, giving wine, beer, whisky, brandy and rum. **Barley** malt is the usual substrate for beer.\n" +
        "- **Wine and beer** are made **without distillation**; **whisky, brandy and rum** are **distilled**. Large-scale ethanol uses the **tubular tower fermenter**.\n" +
        "- Goa's **fenny** is made by fermenting the fleshy pedicels of cashew fruit.\n\n" +
        "Organic acids: **citric acid** and **gluconic acid** from *Aspergillus niger*; **fumaric acid** from *Rhizopus arrhizus*; **acetic acid (vinegar)** from *Acetobacter aceti*. Citric acid is used in confectionery and gluconic acid in medicine (for calcium solubility).\n\n" +
        "Vitamins: **B2** from *Neurospora gossypii* and *Eremothecium ashbyi*; **B12** from *Pseudomonas denitrificans*; **vitamin C** from *Aspergillus niger*.",
      table: {
        columns: ["Product", "Microbe"],
        rows: [
          {
            cells: ["Ethanol, wine, beer, whisky", "Saccharomyces cerevisiae (brewer's yeast)"],
            pyqExampleId: "13274d7e-28cc-4d6c-8fa1-39a4fbb77260",
          },
          { cells: ["Citric acid, gluconic acid", "Aspergillus niger"] },
          { cells: ["Fumaric acid", "Rhizopus arrhizus"] },
          {
            cells: ["Acetic acid (vinegar)", "Acetobacter aceti"],
            pyqExampleId: "ab0f15bf-29a3-413f-b6b0-dc1879c81b1a",
          },
          {
            cells: ["Vitamin B12", "Pseudomonas denitrificans"],
            pyqExampleId: "03de1e2d-1290-43f0-ba84-e8a7255329e9",
          },
          { cells: ["Vitamin B2", "Neurospora gossypii, Eremothecium ashbyi"] },
        ],
      },
      pyqExampleId: "09596445-099b-44a8-84fa-66b7d353b2b5",
      selfCheckExample: {
        prompt: "Which beverages are made without distillation?",
        steps: ["Distillation raises the alcohol content; the low-alcohol drinks skip it."],
        answer: "Wine and beer.",
      },
      practiceSet: [
        { prompt: "Which microbe is used to produce beverages like wine and whisky?", answer: "Saccharomyces cerevisiae (brewer's yeast)" },
        { prompt: "What is the most common substrate for beer?", answer: "Barley (malted)" },
        { prompt: "Which bacterium produces vinegar?", answer: "Acetobacter aceti" },
        { prompt: "What is the microbial source of vitamin B12?", answer: "Pseudomonas denitrificans" },
      ],
      traps: [
        {
          title: "Aspergillus niger is a fungus",
          body: "*Aspergillus niger* (citric acid) is a **fungus**, and *Saccharomyces* is a **yeast**. In \"fill the table\" questions the type of microbe carries its own mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-antibiotics-enzymes",
      name: "Antibiotics, enzymes and gibberellin",
      intuition:
        "Some microbes make chemicals that stop other microbes growing; we bottle these as antibiotics. Others pour enzymes into their surroundings to digest food, and we harvest those enzymes for industry and medicine.",
      definition:
        "- **Antibiotics** are secondary metabolites made in small amounts by bacteria, fungi and a few algae that **inhibit other microbial pathogens**. They treat diseases such as plague, whooping cough, diphtheria and leprosy.\n" +
        "- **Enzymes** are protein biocatalysts; many microbes excrete them in quantity. They are used in textiles, paper, food (bread, wine, beer), and detergents.\n" +
        "- **Streptokinase**, from *Streptococcus*, has a **fibrinolytic** effect and is used as a **clot buster** to clear blood clots in the vessels of patients that may cause a heart attack.\n" +
        "- **Statins** from the yeast *Monascus purpureus* **lower blood cholesterol** by competitively inhibiting the enzyme that makes it.\n" +
        "- **Gibberellin** was first isolated by **Yabuta and Sumiki (1938)** from rice seedlings infected with the fungus *Gibberella fujikuroi*. It induces parthenocarpy in apple and pear, breaks seed dormancy, induces flowering in long day plants and enlarges grapes.",
      table: {
        columns: ["Product", "Microbial source"],
        rows: [
          {
            cells: ["Chloromycetin", "Streptomyces venezuelae"],
            pyqExampleId: "16c29044-8389-432e-88a1-728113ba5818",
          },
          { cells: ["Erythromycin", "Streptomyces erythreus"] },
          { cells: ["Penicillin", "Penicillium chrysogenum"] },
          { cells: ["Streptomycin", "Streptomyces griseus"] },
          { cells: ["Griseofulvin", "Penicillium griseofulvum"] },
          { cells: ["Bacitracin", "Bacillus licheniformis"] },
          { cells: ["Terramycin (oxytetracycline)", "Streptomyces aureofaciens"] },
          {
            cells: ["Invertase", "Saccharomyces cerevisiae"],
            pyqExampleId: "6ae56b6f-6cbd-4f16-bd1f-b63192dcf48f",
          },
          { cells: ["Pectinase", "Sclerotinia libertiana, Aspergillus niger"] },
          { cells: ["Lipase", "Candida lipolytica"] },
          { cells: ["Cellulase", "Trichoderma konigii"] },
          {
            cells: ["Streptokinase", "Streptococcus"],
            pyqExampleId: "8b44e685-1bf7-49e0-b796-0c4dfd62c17b",
          },
        ],
      },
      pyqExampleId: "ef9cccfe-706b-4697-a0f3-03280226b46b",
      selfCheckExample: {
        prompt: "Why is streptokinase called a clot buster?",
        steps: ["It is fibrinolytic: it dissolves the fibrin that holds a blood clot together."],
        answer: "Because its fibrinolytic action dissolves blood clots in vessels, which could otherwise cause a heart attack.",
      },
      practiceSet: [
        { prompt: "What is the microbial source of chloromycetin?", answer: "Streptomyces venezuelae" },
        { prompt: "Name the microbial source of invertase.", answer: "Saccharomyces cerevisiae" },
        { prompt: "Which yeast produces statins?", answer: "Monascus purpureus" },
        { prompt: "Name two antibiotics with their sources.", answer: "Penicillin from Penicillium chrysogenum; streptomycin from Streptomyces griseus (or any two from the table)" },
        { prompt: "From which fungus was gibberellin first isolated?", answer: "Gibberella fujikuroi" },
      ],
      traps: [
        {
          title: "Match the Streptomyces species to its drug",
          body: "Four antibiotics come from *Streptomyces*: **venezuelae** chloromycetin, **erythreus** erythromycin, **griseus** streptomycin, **aureofaciens** terramycin. MCQs offer the wrong species of the right genus.",
        },
      ],
    },
  ],
};
