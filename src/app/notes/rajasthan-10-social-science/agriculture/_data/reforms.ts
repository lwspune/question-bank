import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AG_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Technological and Institutional Reforms",
  title: "Technological and Institutional Reforms",
  oneLineDefinition:
    "After Independence India reformed farming in stages: land reforms first, then the Green and White Revolutions, then insurance, cheap credit and price support for farmers.",
  whyItMatters:
    "3 questions. The same 3-mark question, describe the technological and institutional reforms in Indian agriculture, came in 2024 and again in 2026. The 2025 paper asked, as a blank, who started the Bhoodan movement.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxag-reform-stages",
      name: "Reforms in three stages",
      intuition:
        "Farming feeds more than 60 per cent of India's people, but most farmers still waited for the monsoon. So the government fixed things in steps: first who owns the land, then better seeds and milk, then money and safety nets for the farmer.",
      definition:
        "- Agriculture gives a livelihood to **more than 60 per cent** of India's population, so it needs technical and institutional reforms.\n" +
        "**Stage 1, after Independence (institutional):**\n" +
        "- Collectivisation, consolidation of holdings, cooperation and abolition of zamindari. The **First Five Year Plan** put **land reform** at its centre. Laws came, but they were carried out half-heartedly.\n" +
        "**Stage 2, the 1960s and 1970s (technological):**\n" +
        "- The **Green Revolution**, built on a package of technology, and the **White Revolution (Operation Flood)**. Their gains stayed in a few areas.\n" +
        "**Stage 3, the 1980s and 1990s (both):**\n" +
        "- One wide land development programme joined both kinds of reform. Farmers were insured for crops lost to drought, flood, cyclone, fire or disease, and Grameen banks, cooperative societies and banks lent to them cheaply.\n" +
        "- The Government of India added two schemes: the **Kissan Credit Card (KCC)** and the **Personal Accident Insurance Scheme (PAIS)**.\n" +
        "- Radio and television began special weather news and programmes for farmers.\n" +
        "- The government announces a **minimum support price**, and remunerative and procurement prices, for important crops, so that speculators and middlemen cannot cheat farmers.",
      formula: {
        label: "Order of the reforms",
        latex: "\\text{land reforms} \\rightarrow \\text{Green and White Revolutions} \\rightarrow \\text{insurance, credit, price support}",
      },
      authoredExample: {
        prompt: "What is the purpose of a minimum support price?",
        steps: [
          "Speculators and middlemen can buy a crop from farmers at a very low price.",
          "A minimum support price fixes the lowest price the government will pay.",
          "So the farmer is protected from being exploited.",
        ],
        answer: "It shields farmers from speculators and middlemen who would pay them too little.",
      },
      selfCheckExample: {
        prompt: "What did the land reforms after Independence include?",
        steps: [
          "Collectivisation and cooperation.",
          "Consolidation of small, scattered holdings.",
          "Abolition of zamindari.",
        ],
        answer: "Collectivisation, consolidation of holdings, cooperation and abolition of zamindari.",
      },
      practiceSet: [
        { prompt: "What was the main focus of India's First Five Year Plan in agriculture?", answer: "Land reform" },
        { prompt: "What is the White Revolution also called?", answer: "Operation Flood" },
        { prompt: "Name two farmer schemes of the Government of India named in the book.", answer: "Kissan Credit Card (KCC) and the Personal Accident Insurance Scheme (PAIS)" },
      ],
      pyqExampleId: "ba47f411-6cdf-4bd1-b3cf-7e9e11c0e592",
      traps: [
        {
          title: "Mixing up the two kinds of reform",
          body: "Institutional reforms change ownership and organisation (land reforms, cooperatives, Grameen banks). Technological reforms change methods (HYV seeds, fertilisers, irrigation). A 3-mark answer gives both.",
        },
        {
          title: "Green Revolution as land reform",
          body: "Land reform came first, after Independence. The Green and White Revolutions came in the 1960s and 1970s.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxag-bhoodan",
      name: "The Bhoodan-Gramdan movement",
      intuition:
        "Some landowners gave part of their land, and some zamindars whole villages, to the landless, without any fight. That is why this movement is called the bloodless revolution.",
      definition:
        "- Mahatma Gandhi called **Vinoba Bhave** his spiritual heir. After Gandhiji's death Vinoba Bhave walked across India (padyatra) to spread his message of gram swarajya.\n" +
        "- At **Pochampalli in Andhra Pradesh**, landless villagers asked him for land. **Shri Ram Chandra Reddy** rose and gave **80 acres**, to be divided among 80 villagers who had no land. This was **Bhoodan** (gift of land).\n" +
        "- Some zamindars gave whole villages to the landless: **Gramdan** (gift of a village).\n" +
        "- Many landowners gave land partly out of fear of the land ceiling act.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Started by", "Vinoba Bhave"],
            noteAmber: "Board 2025 asked this as a blank: Vinoba Bhave.",
          },
          { cells: ["Where it began", "Pochampalli, Andhra Pradesh"] },
          { cells: ["First gift", "80 acres from Shri Ram Chandra Reddy"] },
          { cells: ["Bhoodan and Gramdan", "Gift of land; gift of whole villages"] },
          { cells: ["Also known as", "The Bloodless Revolution"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the difference between Bhoodan and Gramdan?",
        steps: ["Bhoodan was a gift of land by owners to the landless.", "Gramdan was a gift of whole villages by zamindars."],
        answer: "Bhoodan gave land; Gramdan gave whole villages.",
      },
      practiceSet: [
        { prompt: "Why is the Bhoodan-Gramdan movement called the Bloodless Revolution?", answer: "Land passed to the landless by gift, without force or violence." },
        { prompt: "What fear made many landowners give part of their land to the poor?", answer: "The fear of the land ceiling act" },
        { prompt: "In which state is Pochampalli?", answer: "Andhra Pradesh" },
      ],
      pyqExampleId: "f105ce06-53be-4de2-a1cf-08900a62cb51",
      traps: [
        {
          title: "Gandhiji started Bhoodan",
          body: "The movement was started by Vinoba Bhave after Gandhiji's death, to carry Gandhiji's message.",
        },
        {
          title: "Gramdan as a gift of a field",
          body: "Gramdan was the gift of a whole village by a zamindar. Bhoodan was the gift of land.",
        },
      ],
    },
  ],
};
