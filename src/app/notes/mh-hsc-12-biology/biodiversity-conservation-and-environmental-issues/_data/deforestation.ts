import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_DEFORESTATION_NOTE: SubtopicNote = {
  subtopicName: "Deforestation",
  title: "Deforestation, Reforestation and People's Participation",
  oneLineDefinition:
    "Conversion of forest into non-forest land, its causes and effects, reforestation, and the people who saved or regrew forests: the Bishnois, Saalumara Thimmakka and Moirangthem Loiya.",
  whyItMatters:
    "The exercise asks you to name two people who worked against deforestation and explain their work. The table of names, places and deeds is the answer; jhum cultivation and the effects of deforestation are the other likely questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-deforestation",
      name: "Deforestation and its control",
      intuition:
        "Trees hold carbon, soil and water in place. Cut them and the carbon goes into the air, the soil washes away, and the species that lived there lose their homes. Replanting, and people willing to defend forests, slowly reverses this.",
      definition:
        "- **Deforestation** is the conversion of forest area into non-forest area. About **40%** of tropical forests are lost against **1%** in temperate regions. India's forest cover fell from about **30%** to **19.4%** over the 20th century. The **National Forest Policy 1988** recommends **33%** cover for the plains and **67%** for the hills.\n" +
        "- Causes: clearing for farming, timber, firewood and cattle. **Jhum cultivation** (slash and burn) in north-east India: trees are cut and burnt, the ash fertilises the soil, and the land is farmed, then left to recover.\n" +
        "- Effects: more **CO₂** in the air (trees hold much carbon), **loss of biodiversity**, a disturbed **hydrological cycle**, **soil erosion**, and **desertification** in extreme cases.\n" +
        "- **Reforestation** restores a forest that once existed; planting speeds it up.\n" +
        "- In the 1980s the government began **Joint Forest Management (JFM)**: local communities protect forests and get forest products in return. **Mission Harit Maharashtra** (2016) aimed to plant 50 crore trees in four years.",
      table: {
        columns: ["Person", "Place", "Work"],
        rows: [
          { cells: ["Amrita Devi Bishnoi", "Jodhpur, Rajasthan (1731)", "Hugged trees and gave her life to stop the king's men felling the forest; hundreds of Bishnois died with her"] },
          { cells: ["Saalumara Thimmakka", "Karnataka", "Planted and tended 385 banyan trees along 4 km of highway, and about 8000 others; Padma Shri 2019"] },
          { cells: ["Moirangthem Loiya", "Manipur", "Spent 17 years restoring the 300-acre Punshilok forest, now with over 250 plant varieties"] },
          { cells: ["Chewang Norphel", "Ladakh", "Built 13 artificial glaciers (water, against global warming)"] },
        ],
      },
      pyqExampleId: "50a7da71-a25c-4214-a11b-1d8213d106ae",
      selfCheckExample: {
        prompt: "Why does deforestation raise the carbon dioxide in the air?",
        steps: [
          "Trees store a lot of carbon in their biomass.",
          "When they are cut and burnt or left to rot, that carbon goes into the air, and no tree remains to absorb CO₂.",
        ],
        answer: "The carbon held in tree biomass is released and the trees that absorbed CO₂ are lost.",
      },
      practiceSet: [
        { prompt: "What is jhum cultivation?", answer: "Slash and burn agriculture of north-east India: forest is cut and burnt, the ash fertilises the land, which is farmed and then left to recover" },
        { prompt: "What forest cover does the National Forest Policy 1988 recommend?", answer: "33% for the plains and 67% for the hills" },
        { prompt: "Give three effects of deforestation.", answer: "Any three of: more CO₂, loss of biodiversity, disturbed hydrological cycle, soil erosion, desertification" },
        { prompt: "What is Joint Forest Management?", answer: "A scheme in which local communities protect and manage forests and receive forest products in return" },
      ],
      traps: [
        {
          title: "Explain the work, not only the name",
          body: "\"Elaborate on the importance of their work\" needs what each person did and why it matters (trees planted, forest restored, lives given), not just two names.",
        },
      ],
    },
  ],
};
