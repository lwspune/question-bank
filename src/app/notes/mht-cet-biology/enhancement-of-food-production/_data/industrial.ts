import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Role of Microbes in Industrial Production",
  title: "Microbes in Industry: Drinks, Dairy, Acids, Vitamins, Antibiotics and Enzymes",
  oneLineDefinition:
    "Which microbe makes which product in a fermenter: alcoholic drinks, yoghurt and cheese, organic acids, vitamins, antibiotics and enzymes.",
  whyItMatters:
    "14 questions: five from the two 2025 shifts of 9 April and nine from eight shifts of 2026, every one EASY. Nearly all pair a product with its microbe, often as a four-row match: an antibiotic and its Streptomyces, an enzyme and its fungus or yeast, an acid or vitamin and its source. The rest ask which drinks are distilled and what ripens cheese. Learn the three tables row by row.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-fermented-products",
      name: "Alcoholic drinks, yoghurt and cheese",
      intuition:
        "Yeast turns sugar into alcohol. Stop there and you have wine or beer; boil off and collect the alcohol and you have a stronger, distilled drink. Bacteria and moulds then do the same kind of work on milk, giving yoghurt and cheese their sourness, holes and flavour.",
      definition:
        "Industrial fermentation is done in large vessels called **fermenters**, which give the microbe a controlled environment. Many products are **secondary metabolites**, made in the idiophase and not needed for the microbe's own growth.\n" +
        "- **Brewer's yeast**, *Saccharomyces cerevisiae* var. *ellipsoidis*, ferments malted cereals and fruit juices into ethanol. A **tubular tower fermenter** is used for alcohol on a large scale.\n" +
        "- **Wine and beer** are made **without distillation**; **whisky, brandy and rum** are **distilled**.\n" +
        "- **Toddy** of coastal South India is fermented palm and coconut palm sap. **Fenny** of Goa is made from the fleshy **pedicels of cashew** fruits.\n" +
        "- **Yoghurt** is milk curdled by *Streptococcus thermophilus* and *Lactobacillus bulgaricus*.\n" +
        "- **Cheese** is milk coagulated by lactic acid bacteria; the whey is drained and the solid is ripened by a mould. **Roquefort** and **Camembert** are ripened by the moulds *Penicillium roquefortii* and *P. camembertii*. The large holes in **Swiss cheese** come from CO₂ made by the bacterium *Propionibacterium shermanii*.\n" +
        "- **Tannins**, a kind of phenolic compound, are what give wine its dry, puckering astringency.",
      table: {
        columns: ["Product", "Microbe", "Point the CET asks"],
        rows: [
          { cells: ["Wine, beer", "Brewer's yeast", "Not distilled"] },
          {
            cells: ["Whisky, brandy, rum", "Brewer's yeast", "Distilled"],
            noteAmber: "MHT-CET 2026 (21 April, Shift II): the distilled pair among the options was whisky and rum.",
            pyqExampleId: "13f7054d-e56b-4e0b-8a8b-d2069deb9014",
          },
          {
            cells: ["Fenny (Goa)", "Yeast", "Fleshy pedicels of cashew fruit"],
            noteAmber: "MHT-CET 2025 (9 April, Shift I) asked the fruit: cashew, not jack, fig or banana.",
            pyqExampleId: "4aedc57d-84f4-41e8-824e-c1fb9cdc083d",
          },
          { cells: ["Toddy", "Yeast", "Sap of palm and coconut palm"] },
          {
            cells: ["Yoghurt", "*Streptococcus thermophilus* and *Lactobacillus bulgaricus*", "Both are bacteria"],
            noteAmber: "MHT-CET 2026 (24 April, Shift II): the wrong pairs added *Propionibacterium*, *Penicillium* or *Acetobacter*.",
            pyqExampleId: "3655830a-106c-4c79-89c7-043be4a1b834",
          },
          { cells: ["Roquefort, Camembert cheese", "*Penicillium roquefortii*, *P. camembertii*", "Ripened by a mould (a fungus)"] },
          { cells: ["Swiss cheese", "*Propionibacterium shermanii*", "Its CO₂ leaves the large holes"] },
        ],
      },
      pyqExampleId: "b28de7d5-eab2-48d7-b568-37b8fbabfdee",
      selfCheckExample: {
        prompt: "One cheese maker wants a sharp, mould-ripened cheese like Roquefort; another wants big holes like Swiss cheese. Which microbe does each one need, and is it a fungus or a bacterium?",
        steps: [
          "Roquefort is ripened by the mould *Penicillium roquefortii*, a fungus.",
          "Swiss cheese gets its holes from CO₂ made by *Propionibacterium shermanii*, a bacterium.",
        ],
        answer: "Roquefort: *Penicillium roquefortii* (fungus). Swiss: *Propionibacterium shermanii* (bacterium).",
      },
      practiceSet: [
        { prompt: "Give the full name of brewer's yeast.", answer: "*Saccharomyces cerevisiae* var. *ellipsoidis*" },
        { prompt: "Which type of fermenter is used to make alcohol on a large scale?", answer: "The tubular tower fermenter" },
        { prompt: "Toddy is made by fermenting what?", answer: "The sap of palm and coconut palm" },
        { prompt: "What is the main job of a fermenter?", answer: "To give the microbe a controlled environment for growth, to obtain the desired product" },
      ],
      traps: [
        {
          title: "Only two of the five are undistilled",
          body: "Of wine, beer, whisky, rum and brandy, only **wine and beer** skip distillation. A student who counts brandy with wine (both from grapes) picks three. The answer is **two**.",
        },
        {
          title: "Blue-green mould is still a fungus",
          body: "The book says Roquefort and Camembert are ripened by \"blue-green moulds\". That word tempts **cyanobacteria**, but *Penicillium* is a **fungus**.",
        },
        {
          title: "Tannins is the named answer",
          body: "Tannins are themselves phenolic compounds. When an option list offers both \"phenolics\" and \"tannins\" for wine astringency, the expected answer is the specific one, **tannins**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-acids-vitamins",
      name: "Organic acids and vitamins from microbes",
      intuition:
        "One mould, *Aspergillus niger*, turns up again and again: citric acid, gluconic acid and vitamin C all come from it. Learn its many uses first, then the few acids and vitamins that come from other microbes.",
      definition:
        "Organic acids are made directly from glucose (gluconic acid) or as end products from pyruvate or ethanol.\n" +
        "- **Citric acid:** *Aspergillus niger*; used in confectionery.\n" +
        "- **Gluconic acid:** *Aspergillus niger*; used in medicine for the **solubility of Ca²⁺** (as calcium gluconate).\n" +
        "- **Fumaric acid:** *Rhizopus arrhizus*; used in resins as a wetting agent.\n" +
        "- **Acetic acid (vinegar):** *Acetobacter aceti*.\n\n" +
        "**Vitamins** are needed in small amounts and, except vitamin D, cannot be made by humans, so they come from the diet. Microbes make many of them commercially: thiamine, riboflavin, pyridoxine, folic acid, biotin, vitamin B12, ascorbic acid, beta-carotene and ergosterol.",
      table: {
        columns: ["Product", "Microbial source"],
        rows: [
          { cells: ["Citric acid", "*Aspergillus niger*"] },
          { cells: ["Gluconic acid", "*Aspergillus niger*"] },
          { cells: ["Fumaric acid", "*Rhizopus arrhizus*"] },
          { cells: ["Acetic acid (vinegar)", "*Acetobacter aceti*"] },
          {
            cells: ["Vitamin B2 (riboflavin)", "*Neurospora gossypii*, *Eremothecium ashbyi*"],
            noteAmber: "MHT-CET 2025 (9 April, Shift II) asked what *Eremothecium ashbyi* gives: vitamin B2, not B12.",
            pyqExampleId: "6094cc19-3cda-400f-8e58-40161ac3bdbf",
          },
          {
            cells: ["Vitamin B12", "*Pseudomonas denitrificans*"],
            noteAmber: "MHT-CET 2026 (22 April, Shift II) matched *A. niger* to citric acid, *P. denitrificans* to vitamin B12, *S. cerevisiae* to invertase and *S. venezuelae* to chloromycetin.",
            pyqExampleId: "757f388d-3b49-43ce-b599-60ca5c816768",
          },
          { cells: ["Vitamin C", "*Aspergillus niger*"] },
        ],
      },
      pyqExampleId: "09381dcd-9b2d-45d3-b151-63b15722e0c7",
      selfCheckExample: {
        prompt: "A vinegar maker and a sweet maker each buy an acid made by microbes. Name each acid and the microbe that makes it.",
        steps: [
          "Vinegar is acetic acid, made by *Acetobacter aceti*.",
          "Confectionery uses citric acid, made by *Aspergillus niger*.",
        ],
        answer: "Vinegar maker: acetic acid from *Acetobacter aceti*. Sweet maker: citric acid from *Aspergillus niger*.",
      },
      practiceSet: [
        { prompt: "Which fungus makes fumaric acid, and what is the acid used for?", answer: "*Rhizopus arrhizus*; in resins as a wetting agent" },
        { prompt: "Which microbe is used to make vitamin C?", answer: "*Aspergillus niger*" },
        { prompt: "Which is the one vitamin humans can make themselves?", answer: "Vitamin D" },
        { prompt: "Name the bacterium that makes vinegar.", answer: "*Acetobacter aceti*" },
      ],
      traps: [
        {
          title: "Gluconic acid is for calcium",
          body: "Gluconic acid is used in medicine for the solubility of **Ca²⁺**. The options K⁺, Na⁺ and Fe²⁺ are there to catch a guess.",
        },
        {
          title: "Eremothecium is B2, Pseudomonas is B12",
          body: "*Eremothecium ashbyi* and *Neurospora gossypii* give **vitamin B2**; *Pseudomonas denitrificans* gives **vitamin B12**. The option \"vitamin B12\" sits next to B2 to catch a hurried reader.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-antibiotics-enzymes",
      name: "Antibiotics and enzymes, with their microbes",
      intuition:
        "Most antibiotics in the book come from one genus, *Streptomyces*, so the species name is what the question tests. Enzymes come mostly from fungi and yeasts. Pair each product with its microbe the way you would pair a word with its meaning.",
      definition:
        "**Antibiotics** are chemicals made in small amounts by certain microbes (bacteria, fungi and a few algae) that inhibit the growth of other, disease-causing microbes. Most are secondary metabolites. They have helped treat plague, whooping cough, diphtheria and leprosy.\n\n" +
        "**Enzymes** are biocatalysts. Many microbes pour large amounts of them into the medium, so amylase, cellulase, protease, lipase, pectinase and streptokinase are made commercially.\n" +
        "- Lipases go into detergents because they remove oil stains.\n" +
        "- **Streptokinase**, from *Streptococcus*, dissolves fibrin and is used as a **clot buster** in heart patients.\n" +
        "- **Statins** from the yeast *Monascus purpureus* lower blood cholesterol.\n" +
        "- **Gibberellin** was first isolated by Yabuta and Sumiki (1938) from rice infected by the fungus *Gibberella fujikuroi*.",
      table: {
        columns: ["Product", "Kind", "Microbial source"],
        rows: [
          { cells: ["Chloromycetin", "Antibiotic", "*Streptomyces venezuelae*"] },
          { cells: ["Erythromycin", "Antibiotic", "*Streptomyces erythreus*"] },
          { cells: ["Penicillin", "Antibiotic", "*Penicillium chrysogenum*"] },
          { cells: ["Streptomycin", "Antibiotic", "*Streptomyces griseus*"] },
          { cells: ["Griseofulvin", "Antibiotic", "*Penicillium griseofulvum*"] },
          { cells: ["Bacitracin", "Antibiotic", "*Bacillus licheniformis*"] },
          { cells: ["Terramycin (oxytetracycline)", "Antibiotic", "*Streptomyces rimosus*; Balbharati prints *S. aureofaciens*"] },
          { cells: ["Invertase", "Enzyme", "*Saccharomyces cerevisiae*"] },
          { cells: ["Pectinase", "Enzyme", "*Sclerotinia libertina*, *Aspergillus niger*"] },
          {
            cells: ["Lipase", "Enzyme", "*Candida lipolytica*"],
            noteAmber: "MHT-CET 2025 (9 April, Shift II) matched invertase, pectinase, lipase and cellulase to their four sources.",
            pyqExampleId: "93c9aff2-82eb-4f27-bc0b-8b6cd51527ab",
          },
          { cells: ["Cellulase", "Enzyme", "*Trichoderma koningii*"] },
        ],
      },
      pyqExampleId: "f2057f48-fbf0-4dc4-8b37-b35e03720928",
      selfCheckExample: {
        prompt: "A detergent company wants an enzyme that lifts oil stains from clothes. Name the enzyme and the microbe the book gives as its source.",
        steps: [
          "Oil and fat are broken down by lipase, which is why lipase goes into detergents.",
          "The book's source for lipase is the yeast *Candida lipolytica*.",
        ],
        answer: "Lipase, from *Candida lipolytica*.",
      },
      practiceSet: [
        { prompt: "Which bacterium gives the antibiotic bacitracin?", answer: "*Bacillus licheniformis*" },
        { prompt: "Name the source of streptomycin.", answer: "*Streptomyces griseus*" },
        { prompt: "Why is streptokinase called a clot buster?", answer: "It dissolves fibrin, so it clears blood clots in the vessels of heart patients" },
        { prompt: "Which yeast makes statins?", answer: "*Monascus purpureus*" },
      ],
      traps: [
        {
          title: "Griseus is not griseofulvin",
          body: "*Streptomyces griseus* gives **streptomycin**. **Griseofulvin** comes from the fungus *Penicillium griseofulvum*. The similar names are the trap.",
        },
        {
          title: "Terramycin has appeared with two sources",
          body: "The true source of terramycin is *S. rimosus*; the Balbharati table prints *S. aureofaciens*. One 2026 paper offered *S. rimosus*, another paired terramycin with *S. aureofaciens*. Pick whichever of the two the options carry.",
        },
        {
          title: "Invertase comes from yeast",
          body: "*Aspergillus niger* makes so many products that students pick it for invertase. Invertase comes from the yeast *Saccharomyces cerevisiae*.",
        },
      ],
    },
  ],
};
