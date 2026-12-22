import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_GLOBALISATION_NOTE: SubtopicNote = {
  subtopicName: "Globalisation and Its Effects",
  title: "Globalisation and Its Effects",
  oneLineDefinition:
    "What globalisation means, which forces push an economy towards it and which hold it back, and what it changed in India after 1991.",
  whyItMatters:
    "Eight questions in the bank, one from the shifts of May 2026 and seven from June. Three ask what globalisation means, two ask which factor does NOT help it, and three ask what it did to India. Seven are EASY, because the decoys describe a closed economy; the NOT questions are where students slip, so read the word NOT before the options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxnigl-meaning",
      name: "What globalisation means",
      intuition:
        "Think of a phone bought in Pune: designed in one country, its parts made in three others, assembled in India and paid for with a foreign app. Globalisation is economies being knitted together like this.",
      definition:
        "Globalisation:\n" +
        "- is the **integration** of a country's economy with the **world economy**;\n" +
        "- works through **trade**, **investment**, **technology** and the movement of **people and ideas**;\n" +
        "- builds **networks across national, social and geographic boundaries**.\n\n" +
        "In India it was the **G of the 1991 LPG reforms**, and its aim was to link the Indian economy with **global markets**. India was a founder member of the **World Trade Organization**, set up on **1 January 1995**.",
      table: {
        columns: ["Asked as", "Answer"],
        rows: [
          { cells: ["Meaning of globalisation", "Integrating a country's economy with the world economy"], pyqExampleId: "1fb0ba57-c24b-4575-b284-f4f55049b12e" },
          { cells: ["A key feature", "Networks across economic, social and geographic boundaries"], pyqExampleId: "cf8c8826-50aa-4dcd-801e-bd52fb5aa450" },
          { cells: ["Main aim in India", "Integrate the Indian economy with global markets"], pyqExampleId: "d7853933-6ef6-4102-afea-caf37aab9ccb" },
          { cells: ["World Trade Organization set up", "1 January 1995"] },
        ],
      },
      pyqExampleId: "1fb0ba57-c24b-4575-b284-f4f55049b12e",
      selfCheckExample: {
        prompt: "Which of these is closest to globalisation: a country that buys only from its own factories, or a country whose firms sell abroad and take in foreign investment?",
        steps: [
          "Buying only at home keeps the economy apart from the world.",
          "Selling abroad and taking foreign money ties the economy to the world, which is integration.",
        ],
        answer: "The country whose firms sell abroad and take in foreign investment.",
      },
      practiceSet: [
        { prompt: "Which letter of LPG stands for globalisation?", answer: "G" },
        { prompt: "When was the World Trade Organization set up?", answer: "1 January 1995" },
        { prompt: "Name two channels through which economies are integrated.", answer: "Trade and investment (also technology and the movement of people)" },
      ],
      traps: [
        {
          title: "Integration, not isolation",
          body: "Every definition of globalisation is about **joining** the world economy. Options about isolation, less trade or more state ownership describe the **opposite**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnigl-drivers",
      name: "What pushes it and what holds it back",
      intuition:
        "Anything that lowers a wall between a country and the world speeds globalisation. Anything that shields home producers from the world slows it.",
      definition:
        "Forces that **promote** globalisation:\n" +
        "- **Removal of trade barriers** (lower tariffs, fewer quotas).\n" +
        "- **Foreign direct investment (FDI)** and the arrival of **multinational companies**.\n" +
        "- **Privatisation** of state-owned firms.\n" +
        "- **Technology**: the internet, **e-commerce** and cheap transport.\n\n" +
        "Forces that **work against** it:\n" +
        "- **Protectionism**: high tariffs and import bans.\n" +
        "- **Subsidies** to home producers, such as **farm subsidies**, which support farmers at home but do not open the economy.",
      table: {
        columns: ["Factor", "Effect on globalisation"],
        rows: [
          { cells: ["Removal of trade barriers", "Promotes"] },
          { cells: ["FDI and multinational companies", "Promotes"] },
          { cells: ["E-commerce", "Promotes"] },
          { cells: ["Subsidies and protectionism", "Works against"], pyqExampleId: "c27b83ae-616c-4606-944c-15bf8219bf8c" },
          { cells: ["Farm subsidies", "Does not aid"], pyqExampleId: "c42cf5f2-de03-4204-b3aa-6e392978593d" },
        ],
      },
      pyqExampleId: "c42cf5f2-de03-4204-b3aa-6e392978593d",
      selfCheckExample: {
        prompt: "A country raises import duty on cars to 150% to protect its own car makers. Does this speed up or slow down globalisation?",
        steps: [
          "A high import duty is a trade barrier that shields home producers.",
          "Barriers keep the economy apart from the world, so this is protectionism.",
        ],
        answer: "It slows globalisation down.",
      },
      practiceSet: [
        { prompt: "Does privatisation of state-owned firms promote or hinder globalisation?", answer: "It promotes globalisation" },
        { prompt: "What is the name for shielding home producers with high tariffs?", answer: "Protectionism" },
        { prompt: "Does the arrival of multinational companies promote or hinder globalisation?", answer: "It promotes globalisation" },
      ],
      traps: [
        {
          title: "A subsidy helps at home, not abroad",
          body: "A subsidy can be good policy, but it supports **home** producers. It does not link the economy with the world, so in a NOT question on globalisation it is the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnigl-effects",
      name: "What it did to India",
      intuition:
        "After 1991 Indians could buy foreign brands, banks multiplied and software firms began serving clients across the world. The sectors that gained most were services, not farms or mines.",
      definition:
        "Effects usually credited to globalisation in India:\n" +
        "- **More consumer choice**: more products and brands.\n" +
        "- **Foreign technology** and investment came in.\n" +
        "- India became **integrated** with the world economy.\n" +
        "- The biggest gainer was **IT and services**: software exports, IT-enabled services and outsourcing.\n" +
        "- **Banking** opened to new **private banks**, and **information technology** grew fast.\n\n" +
        "Sectors that stayed largely with the government: **railways, defence, space and atomic energy**.",
      table: {
        columns: ["Asked as", "Answer"],
        rows: [
          { cells: ["Sector that grew most", "IT and services"], pyqExampleId: "c0759277-e30e-49db-9f4c-ff8a6b81e0e8" },
          { cells: ["New industries after 1991", "Banking and information technology"], pyqExampleId: "3fd128af-74ae-4a67-9235-7d977a379bd2" },
          { cells: ["Results credited", "Consumer choice, technology, global integration"] },
          { cells: ["Stayed largely with the state", "Railways, defence, space, atomic energy"] },
        ],
      },
      pyqExampleId: "c0759277-e30e-49db-9f4c-ff8a6b81e0e8",
      selfCheckExample: {
        prompt: "After 1991, which grew faster in India: software exports or the handicrafts trade?",
        steps: [
          "Globalisation gave the biggest boost to services that could be sold to foreign clients.",
          "Software exports are such a service; handicrafts were not the big gainer.",
        ],
        answer: "Software exports.",
      },
      practiceSet: [
        { prompt: "Name one sector that stayed largely with the government after 1991.", answer: "Railways (also defence, space or atomic energy)" },
        { prompt: "Which kind of banks were newly allowed after the 1991 reforms?", answer: "Private banks" },
        { prompt: "Did consumer choice in India widen or narrow after globalisation?", answer: "It widened" },
      ],
      traps: [
        {
          title: "Services, not mining, gained most",
          body: "Mining, handicrafts and education did not lead the growth after 1991. The clear winner was **IT and services**.",
        },
      ],
    },
  ],
};
