import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_AG_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Technological and Institutional Reforms",
  title: "Farm Reforms, Support Prices and the Buffer Stock",
  oneLineDefinition:
    "After Independence India reformed farming through land reform, the Green and White Revolutions, cheap credit and crop insurance, and it protects farmers and the poor with a minimum support price and a buffer stock of grain.",
  whyItMatters:
    "2 questions, both on the buffer stock: a 2024 short answer on why it is created, and a 2026 MCQ on who creates it. Learn who buys the grain, at what price, and the three uses of the stock.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxag-reform-path",
      name: "Reforms after Independence",
      intuition:
        "Most farmers still waited for the monsoon while the number of mouths kept growing. The government tried one step after another: share land fairly, then better seeds and more milk, then cheap loans, insurance and fair prices.",
      definition:
        "- Agriculture gives a living to **more than 60 per cent** of India's people, yet most farmers still depend on the **monsoon** and the natural fertility of the soil.\n" +
        "- **Institutional reforms** after Independence: collectivisation, **consolidation of holdings**, cooperation and the **abolition of zamindari**. **Land reform** was the main focus of the **First Five Year Plan**, but the laws were carried out weakly.\n" +
        "- **1960s and 1970s:** the **Green Revolution** (package technology) and the **White Revolution (Operation Flood)**. Their gains stayed in a few areas.\n" +
        "- **1980s and 1990s:** **crop insurance** against drought, flood, cyclone, fire and disease, and **Grameen banks**, cooperative societies and banks giving loans at lower interest.\n" +
        "- Other schemes: the **Kissan Credit Card (KCC)**, the **Personal Accident Insurance Scheme (PAIS)**, and weather bulletins and farm programmes on radio and television.\n" +
        "- The government announces a **minimum support price**, remunerative and procurement prices for important crops, to stop **speculators and middlemen** from exploiting farmers.",
      authoredExample: {
        prompt: "Write two steps the government took in the 1980s and 1990s to help farmers.",
        steps: [
          "Crop insurance was given against drought, flood, cyclone, fire and disease.",
          "Grameen banks, cooperative societies and banks were set up to lend to farmers at lower rates of interest.",
        ],
        answer: "Crop insurance, and cheap loans through Grameen banks and cooperative societies",
      },
      selfCheckExample: {
        prompt: "Why were the Green and White Revolutions followed by a wider land development programme?",
        steps: [
          "The two revolutions raised output, but the gains were concentrated in a few selected areas.",
          "A comprehensive programme with both institutional and technical reforms was needed to reach other farmers.",
        ],
        answer: "Their benefits stayed in a few areas, so a wider programme was needed",
      },
      practiceSet: [
        { prompt: "What is the other name of the White Revolution?", answer: "Operation Flood" },
        { prompt: "What does KCC stand for?", answer: "Kissan Credit Card" },
        { prompt: "What was the main focus of the First Five Year Plan for farming?", answer: "Land reform" },
      ],
      traps: [
        {
          title: "Green and White Revolutions swapped",
          body: "The Green Revolution raised crop output with package technology. The White Revolution, Operation Flood, raised milk output.",
        },
        {
          title: "Saying land reform worked well",
          body: "Land reform laws were made, but the book says their implementation was lacking or lukewarm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxag-buffer-stock",
      name: "The buffer stock and the Food Corporation of India",
      intuition:
        "A careful family keeps a sack of grain in the store for a bad month. The government does the same for the whole country, buying wheat and rice in good harvests and keeping them for years of drought or flood.",
      definition:
        "- A **buffer stock** is a stock of food grains, **wheat and rice**, bought by the government through the **Food Corporation of India (FCI)**.\n" +
        "- The FCI buys from farmers in states with surplus output, at a price announced before sowing: the **minimum support price (MSP)**. The grain is stored in granaries.\n" +
        "**Why it is created:**\n" +
        "- To give grain to **deficit areas** and to the **poor** at a price below the market price, through **ration shops** (the public distribution system).\n" +
        "- To meet **shortages** in years of drought, flood or other calamity.\n" +
        "- To keep **food prices steady**, while the farmer gets a fair price through the MSP.",
      formula: {
        label: "How the buffer stock works",
        latex: "\\text{FCI buys at MSP} \\rightarrow \\text{stored in granaries} \\rightarrow \\text{ration shops and bad years}",
      },
      authoredExample: {
        prompt: "Why is a buffer stock created? Give two reasons.",
        steps: [
          "Reason 1: to supply grain to the poor and to deficit areas at low prices through ration shops.",
          "Reason 2: to meet a shortage of food in a year of drought, flood or other calamity.",
        ],
        answer: "To feed the poor and deficit areas at low prices, and to meet shortages in bad years",
      },
      selfCheckExample: {
        prompt: "What price does the FCI pay farmers for the grain it buys, and what is that price called?",
        steps: [
          "The FCI pays a price that the government announces before the sowing season.",
          "This price is the minimum support price.",
        ],
        answer: "A price fixed in advance, called the minimum support price (MSP)",
      },
      practiceSet: [
        { prompt: "Which two grains make up India's buffer stock?", answer: "Wheat and rice" },
        { prompt: "Where is buffer stock grain stored?", answer: "In granaries" },
        { prompt: "Through which shops is buffer stock grain sold to the poor?", answer: "Ration shops (fair price shops of the public distribution system)" },
      ],
      pyqExampleId: "a069f54e-20b4-4b6d-ae98-0515708b2b81",
      traps: [
        {
          title: "NABARD or NITI Aayog for the buffer stock",
          body: "NABARD is a bank for rural credit and NITI Aayog is a planning body. The buffer stock is built by the Food Corporation of India.",
        },
        {
          title: "One reason for a two-mark answer",
          body: "Give at least two separate uses: grain for the poor through ration shops, and food for drought or flood years. Price stability can be a third.",
        },
        {
          title: "Buffer stock of all crops",
          body: "The buffer stock is of food grains, mainly wheat and rice. It is not a store of cotton, sugarcane or vegetables.",
        },
      ],
    },
  ],
};
