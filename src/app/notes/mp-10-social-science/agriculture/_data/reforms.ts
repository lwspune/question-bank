import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AG_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Technological and Institutional Reforms",
  title: "Technological and Institutional Reforms in Agriculture",
  oneLineDefinition:
    "After Independence India reformed farming in steps: land reforms first, then the Green and White Revolutions, then credit, insurance and price support for farmers, while Vinoba Bhave's Bhoodan and Gramdan movement gave land to the landless.",
  whyItMatters:
    "1 question so far: a 1-mark fill in the blank in 2026 on the other name of the Bhoodan-Gramdan movement. The reforms list below is what a 2-mark question on this part of the chapter would ask.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxag-reform-steps",
      name: "Reforms after Independence, step by step",
      intuition:
        "Most farmers still waited for the monsoon and worked tired soil, while the population kept growing. The government tried one fix after another: first sharing out land fairly, then better seeds and more milk, then cheap loans, insurance and fair prices.",
      definition:
        "- **Why reforms:** most farmers still depended on the monsoon and natural soil fertility, and agriculture gave a living to more than 60 per cent of the people.\n" +
        "- **Institutional reforms after Independence:** collectivisation, **consolidation of holdings**, cooperation and the **abolition of zamindari**. **Land reform** was the main focus of the **First Five Year Plan**. The laws were made, but they were carried out weakly.\n" +
        "- **1960s and 1970s:** the **Green Revolution** (package technology) and the **White Revolution (Operation Flood)**. These helped only a few selected areas.\n" +
        "- **1980s and 1990s:** a comprehensive land development programme: **crop insurance** against drought, flood, cyclone, fire and disease, **Grameen banks**, cooperative societies and banks giving loans at lower interest.\n" +
        "- **Other schemes:** the **Kissan Credit Card (KCC)** and the **Personal Accident Insurance Scheme (PAIS)**; weather bulletins and farm programmes on radio and television.\n" +
        "- **Minimum support price**, remunerative and procurement prices protect farmers from speculators and middlemen.",
      authoredExample: {
        prompt: "Name two steps taken in the 1980s and 1990s to help farmers.",
        steps: [
          "Crop insurance against drought, flood, cyclone, fire and disease.",
          "Grameen banks, cooperative societies and banks giving loans to farmers at lower interest.",
        ],
        answer: "Crop insurance, and cheap loans through Grameen banks and cooperative societies",
      },
      selfCheckExample: {
        prompt: "Why does the government announce a minimum support price for important crops?",
        steps: [
          "Without a fixed price, speculators and middlemen can buy the crop cheaply from farmers.",
          "A minimum support price stops this exploitation.",
        ],
        answer: "To protect farmers from exploitation by speculators and middlemen",
      },
      practiceSet: [
        { prompt: "What was the main focus of the First Five Year Plan in agriculture?", answer: "Land reform" },
        { prompt: "What is the other name of the White Revolution?", answer: "Operation Flood" },
        { prompt: "What does KCC stand for?", answer: "Kissan Credit Card" },
      ],
      traps: [
        {
          title: "Green and White mixed up",
          body: "The Green Revolution raised crop output with package technology. The White Revolution, Operation Flood, was about milk.",
        },
        {
          title: "Reforms said to have worked everywhere",
          body: "The book says the Green and White Revolutions concentrated development in a few selected areas, which is why a wider programme followed in the 1980s and 1990s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxag-bhoodan",
      name: "Bhoodan and Gramdan",
      intuition:
        "A crowd of landless villagers asked for land, and a landowner in the audience simply gave it. Vinoba Bhave turned that one gift into a movement across India that shared land without a fight.",
      definition:
        "- **Vinoba Bhave** was declared by **Mahatma Gandhi** as his spiritual heir. He believed in Gandhiji's idea of **gram swarajya** and walked across the country (padyatra) to spread Gandhiji's message.\n" +
        "- **Bhoodan:** at **Pochampalli in Andhra Pradesh**, landless villagers asked for land. **Shri Ram Chandra Reddy** offered 80 acres to be shared among 80 landless villagers. This gift of land was called **Bhoodan**.\n" +
        "- **Gramdan:** some zamindars who owned many villages offered whole villages to be shared among the landless.\n" +
        "- Some landowners gave land because they feared the **land ceiling act**.\n" +
        "- The **Bhoodan-Gramdan movement** started by Vinoba Bhave is also called the **Blood-less Revolution**.",
      authoredExample: {
        prompt: "Distinguish between Bhoodan and Gramdan.",
        steps: [
          "Bhoodan: a landowner gave part of his land to be shared among landless people.",
          "Gramdan: a zamindar who owned many villages gave whole villages to be shared among the landless.",
        ],
        answer: "Bhoodan is a gift of land; Gramdan is a gift of whole villages",
      },
      selfCheckExample: {
        prompt: "Where did the Bhoodan movement begin, and who made the first gift of land?",
        steps: [
          "It began at Pochampalli in Andhra Pradesh, during a lecture by Vinoba Bhave.",
          "Shri Ram Chandra Reddy offered land to be shared among the landless villagers.",
        ],
        answer: "Pochampalli, Andhra Pradesh; Shri Ram Chandra Reddy",
      },
      practiceSet: [
        { prompt: "Whom did Mahatma Gandhi declare as his spiritual heir?", answer: "Vinoba Bhave" },
        { prompt: "Which Gandhian idea did Vinoba Bhave support?", answer: "Gram swarajya" },
        { prompt: "Which law made some landowners give land to the poor out of fear?", answer: "The land ceiling act" },
      ],
      pyqExampleId: "5a95cea0-b5ab-419b-997b-040d8ae8b921",
      traps: [
        {
          title: "Green Revolution in the blank",
          body: "The Blood-less Revolution is the Bhoodan-Gramdan movement. The Green Revolution was about seeds and fertilisers, not giving land.",
        },
        {
          title: "Gandhiji as the founder",
          body: "Gandhiji named Vinoba Bhave his spiritual heir, but it was Vinoba Bhave who started the Bhoodan-Gramdan movement, after Gandhiji's death.",
        },
      ],
    },
  ],
};
