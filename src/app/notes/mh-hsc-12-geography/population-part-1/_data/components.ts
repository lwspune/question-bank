import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components of Population Change",
  title: "Components of Population Change and World Population Growth",
  oneLineDefinition:
    "Population change as the balance of births, deaths and migration, and how the world's population has grown over the last thousand years.",
  whyItMatters:
    "Eleven questions, six from board papers: a true or false on migration and a passage on world population growth (both 2026), and a choice on the components of change (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-change-components",
      name: "Births, deaths and migration",
      intuition:
        "Think of a balance. Births add people on one side and deaths remove them on the other; migration moves people in or out.",
      definition:
        "**Population growth** or **population change** is the change in the number of inhabitants of a territory during a specific period. It may be **positive (growth)** or **negative (decline)**, in absolute numbers or as a percentage.\n\n" +
        "There are **three components** of population change: **births, deaths and migration**.\n\n" +
        "Population change is an indicator of **economic development** and of **social upliftment**.",
      table: {
        columns: ["Situation", "Effect on population"],
        rows: [
          { cells: ["Births more than deaths", "Increases (positive change)"] },
          { cells: ["Deaths more than births", "Decreases (negative change)"] },
          { cells: ["Births equal to deaths", "Stays the same, growth is nil"] },
          { cells: ["Migration in or out", "Adds or removes people"], pyqExampleId: "047c7254-2370-4a72-be11-848c6895c5b5", noteAmber: "Board 2026: 'Migration is not a component' is False." },
        ],
      },
      pyqExampleId: "7d784fa9-1665-4f54-be73-57589019473e",
      selfCheckExample: {
        prompt: "A region has a falling death rate and a steady birth rate, and no migration. What happens to its population?",
        steps: ["Births stay the same while deaths fall.", "So births now exceed deaths by more than before."],
        answer: "It grows faster.",
      },
      practiceSet: [
        { prompt: "Name the three components of population change.", answer: "Births, deaths and migration" },
        { prompt: "Is literacy a component of population change?", answer: "No; it describes the composition of a population" },
      ],
      traps: [
        {
          title: "Composition is not change",
          body: "Literacy, sex ratio and age composition describe **what a population is made of**. Only births, deaths and migration **change its size**.",
        },
        {
          title: "Population does change",
          body: "In the assertion 'population of a region does not change', A is **false**: births, deaths and migration (R) keep changing it. So **only R is correct**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-world-growth",
      name: "Growth of world population",
      intuition:
        "For centuries the world's population grew slowly. In the last two hundred years it shot up, from under a billion to seven billion.",
      definition:
        "- The world's population took about **six centuries (1000 to 1600 A.D.)** to double, from 254 million to 550 million.\n" +
        "- It reached about **1.55 billion by 1900**, then grew very fast: about **7 billion by 2010** and about **7.7 billion by 2019**.\n" +
        "- **Asia** supports the largest share of the world's population.\n" +
        "- A fast-growing population uses more food and resources, so it puts pressure on the earth's resources.\n\n" +
        "Passage questions on world population growth ask you to **pick the answer from the passage**: give the fact in the passage's own words.",
      table: {
        columns: ["Year (A.D.)", "World population (approx.)"],
        rows: [
          { cells: ["1000", "254 million"] },
          { cells: ["1600", "550 million"] },
          { cells: ["1900", "1,550 million"] },
          { cells: ["1960", "3,100 million"] },
          { cells: ["2010", "7,000 million"] },
        ],
        caption: "From the book's timeline of world population.",
      },
      pyqExampleId: "0c672ef7-cf9f-4beb-b3b2-5ae24d1b0098",
      selfCheckExample: {
        prompt: "How long did the world's population take to double from 1900 to 1960, using the book's timeline?",
        steps: ["1900: 1,550 million; 1960: 3,100 million.", "3,100 is twice 1,550."],
        answer: "Sixty years, against six centuries for the first doubling.",
      },
      practiceSet: [
        { prompt: "Which continent supports the largest share of the world's population?", answer: "Asia" },
        { prompt: "About how many people were there in the world in 2010?", answer: "About 7,000 million (7 billion)" },
      ],
      traps: [
        {
          title: "Answer a passage from the passage",
          body: "In a passage question, the examiner wants the passage's own fact (a century, a figure). Do not replace it with a figure from memory.",
        },
      ],
    },
  ],
};
