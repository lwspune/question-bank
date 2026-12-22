import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_ABSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Absorption, Assimilation and Egestion",
  title: "Absorption, assimilation and egestion",
  oneLineDefinition:
    "The four ways digested food crosses the gut lining and what goes by each, what the stomach absorbs, how fats travel as chylomicrons through the lacteals, and what assimilation and egestion mean.",
  whyItMatters:
    "7 questions, one from the 2025 papers and six from 2026. Four ask which substance goes by which mode: sodium by active transport, fructose by facilitated transport, a little glucose by simple diffusion, water by osmosis, and aspirin through the stomach. The other three ask where fats and the water-soluble vitamins enter the villus, and the name assimilation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhnab-modes",
      name: "How digested food is absorbed",
      intuition:
        "Absorption is the passage of digested food from the gut into the blood or lymph. Some substances simply flow down their concentration gradient; some need a carrier to help them across; some are pumped in against the gradient, which costs energy. Learn which molecule takes which road and the matching questions are easy.",
      definition:
        "The four modes:\n" +
        "- **Simple diffusion:** down the concentration gradient, no energy, no carrier. Small amounts of **glucose**, amino acids and chloride ions.\n" +
        "- **Facilitated transport:** down the gradient with the help of a carrier, no energy. **Fructose** and some amino acids, helped by **carrier ions like Na⁺**.\n" +
        "- **Active transport:** against the concentration gradient, **uses energy**. **Sodium ions**, and most of the glucose and amino acids.\n" +
        "- **Osmosis:** **water** moves along the osmotic gradient.\n\n" +
        "Where food is absorbed:\n" +
        "- **Mouth:** some drugs, through the thin lining under the tongue.\n" +
        "- **Stomach:** water, simple sugars, **alcohol** and drugs such as **aspirin**.\n" +
        "- **Small intestine:** the main site, for almost all the end products of digestion.\n" +
        "- **Large intestine:** water, some minerals and some drugs.",
      table: {
        columns: ["Mode", "Energy used?", "Examples"],
        rows: [
          {
            cells: ["Simple diffusion", "No", "Small amounts of glucose, amino acids, Cl⁻ ions"],
            pyqExampleId: "48b6d763-23ae-4ef4-a961-a75eb90862af",
            noteAmber: "21 April 2026, Shift II: glucose by simple diffusion, fructose by facilitated transport, sodium by active transport.",
          },
          {
            cells: ["Facilitated transport", "No (needs a carrier)", "Fructose, some amino acids, with carrier ions like Na⁺"],
            pyqExampleId: "48e87776-39c1-4fff-a3f2-c087de7aff65",
          },
          { cells: ["Active transport", "Yes", "Na⁺ ions, most glucose and amino acids"] },
          { cells: ["Osmosis", "No", "Water"] },
        ],
      },
      pyqExampleId: "463640c4-ed79-4d39-af40-06da34e2574f",
      selfCheckExample: {
        prompt: "A drug blocks the energy supply of the intestinal lining cells. Which of these would still be absorbed in full: water, fructose, the bulk of the amino acids?",
        steps: [
          "Water moves by osmosis, which needs no energy.",
          "Fructose moves by facilitated transport, which needs a carrier but no energy.",
          "Most amino acids are taken in by active transport, which needs energy, so that part stops.",
        ],
        answer: "Water and fructose still go in; most of the amino acids do not.",
      },
      practiceSet: [
        { prompt: "By which process is water absorbed in the intestine?", answer: "Osmosis" },
        { prompt: "Which mode of absorption moves a substance against its concentration gradient?", answer: "Active transport" },
        { prompt: "Which part of the canal absorbs alcohol before food reaches the intestine?", answer: "The stomach" },
        { prompt: "Which monosaccharide is absorbed by facilitated transport?", answer: "Fructose" },
      ],
      traps: [
        {
          title: "Facilitated transport needs no energy",
          body: "Facilitated transport uses a **carrier** but **no energy**; it still runs down the gradient. Only **active transport** uses energy. A statement that facilitated transport needs energy is false.",
        },
        {
          title: "Water goes by osmosis",
          body: "Water is not absorbed by facilitated or active transport. It follows the **osmotic gradient** set up by the absorbed solutes.",
        },
        {
          title: "Not every ion goes against the gradient",
          body: "Chloride ions can move by simple diffusion. A statement that **all** ions are absorbed against the gradient is false; sodium is the one the papers pair with active transport.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhnab-fats-assimilation",
      name: "Fat absorption, assimilation and egestion",
      intuition:
        "Fatty acids and glycerol do not dissolve in water, so they cannot simply enter the blood. Bile salts pack them into tiny droplets, the cells of the villus rebuild them into fat and wrap them in protein, and these chylomicrons go into the lacteal, the lymph vessel of the villus. Everything that dissolves in water goes straight into the blood capillaries.",
      definition:
        "Fats:\n" +
        "- Fatty acids and glycerol are insoluble, so with bile salts they form tiny droplets called **micelles**, which move into the lining cells.\n" +
        "- Inside the cells they are made into fats again and coated with protein: these protein-coated fat droplets are **chylomicrons**.\n" +
        "- Chylomicrons go into the **lacteals** of the villi, then the lymph, and finally the blood.\n" +
        "- **Fat-soluble vitamins** (A, D, E, K) travel with the fats into the lacteals.\n\n" +
        "Water-soluble products:\n" +
        "- Monosaccharides, amino acids, **water-soluble vitamins** (B and C) and minerals enter the **blood capillaries** of the villi, and go by the hepatic portal vein to the liver.\n\n" +
        "Assimilation and egestion:\n" +
        "- **Assimilation:** the absorbed food is carried by the blood to the cells and used for energy, growth, repair and the **synthesis of protoplasm**.\n" +
        "- **Egestion:** the undigested remains become **faeces**, stored in the rectum and passed out through the anus. Defaecation is a **voluntary** act.",
      table: {
        columns: ["Substance", "Enters the villus by"],
        rows: [
          {
            cells: ["Fatty acids and glycerol (as chylomicrons)", "Lacteals, into the lymph"],
            pyqExampleId: "268bdb85-7a3f-4977-9c40-13dd4c1d0868",
            noteAmber: "9 April 2025, Shift II: a statement that glycerol and fatty acids go into the blood capillaries is the incorrect one.",
          },
          { cells: ["Fat-soluble vitamins A, D, E, K", "Lacteals, with the fats"] },
          { cells: ["Water-soluble vitamins B and C", "Blood capillaries"] },
          { cells: ["Monosaccharides and amino acids", "Blood capillaries"] },
        ],
      },
      pyqExampleId: "0c1c6f47-e391-40a1-ae3f-4d8b9b67159d",
      selfCheckExample: {
        prompt: "A villus has its lacteal blocked. Which of these would fail to be absorbed: glucose, vitamin A, amino acids?",
        steps: [
          "Glucose and amino acids are water soluble and go into the blood capillaries.",
          "Vitamin A is fat soluble and goes with the fats into the lacteal.",
          "So only vitamin A is held back.",
        ],
        answer: "Vitamin A.",
      },
      practiceSet: [
        { prompt: "What are protein-coated fat droplets formed in the intestinal cells called?", answer: "Chylomicrons" },
        { prompt: "Name the four fat-soluble vitamins.", answer: "A, D, E and K" },
        { prompt: "Is defaecation a voluntary or an involuntary act?", answer: "Voluntary" },
        { prompt: "By which vein do absorbed sugars and amino acids reach the liver?", answer: "The hepatic portal vein" },
      ],
      traps: [
        {
          title: "Fats go to the lacteals, sugars to the capillaries",
          body: "**Fatty acids and glycerol** enter the **lacteals**; **monosaccharides** enter the **blood capillaries**. A statement that puts all three into the capillaries is the incorrect one.",
        },
        {
          title: "Assimilation is not absorption",
          body: "**Absorption** is entry into the blood or lymph. **Assimilation** is the use of that food by the cells to build protoplasm. Anabolism is a wider word for all building reactions, so it is not the name asked for.",
        },
      ],
    },
  ],
};
