import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_NAXALISM_NOTE: SubtopicNote = {
  subtopicName: "Left Extremism (Naxalism)",
  title: "Left Extremism (Naxalism): From a Movement against Injustice to a Violent Struggle",
  oneLineDefinition:
    "Left extremism in India is Naxalism: it began as a movement to remove injustice against landless farmers and tribal people, but has become a violent struggle against the government and the police.",
  whyItMatters:
    "One question, from the 2026 board paper: explain the concept of left-extremism. The textbook asks the same concept, and the true or false on the importance of farmers' and tribals' problems in it is on the Terrorism and Left Extremism page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspcd-naxalism",
      name: "Naxalism: how it began and what it has become",
      intuition:
        "A movement can lose its way. Naxalism set out to fight injustice to the poorest people in villages and forests, but over time the gun became more important than the people it claimed to speak for.",
      definition:
        "**Left extremists, Naxalism:**\n" +
        "- **Naxalism is a major problem in India.**\n" +
        "- It **began as a movement to remove injustice** against **landless farmers and tribal people**.\n" +
        "- **Today Naxalism has become a violent struggle.**\n" +
        "- In the Naxalite movement, **the importance of the problems of farmers and tribal people has reduced**.\n" +
        "- Instead, Naxalite groups use **violent measures to oppose government policies**, **attack the police forces** and use other such tactics.\n\n" +
        "**To explain the concept**, write it in this order: what it is (left extremism, called Naxalism, a major problem), how it began, what it has become, and what its groups do now.",
      table: {
        columns: ["Stage", "What the book says"],
        rows: [
          { cells: ["What it is", "Left extremism, known as Naxalism; a major problem in India"] },
          { cells: ["How it began", "A movement to remove injustice against landless farmers and tribal people"] },
          { cells: ["What it has become", "A violent struggle"], pyqExampleId: "1d5ff5cd-b11d-46ab-87fc-2e4d1855b946", noteAmber: "Board 2026 asked to explain the concept of left-extremism." },
          { cells: ["Farmers' and tribals' problems", "Their importance in the movement has reduced"] },
          { cells: ["Methods today", "Violent measures against government policies; attacks on the police forces"] },
        ],
      },
      pyqExampleId: "1d5ff5cd-b11d-46ab-87fc-2e4d1855b946",
      selfCheckExample: {
        prompt: "Why is Naxalism a challenge to Indian democracy rather than a way to solve the problems of farmers and tribal people?",
        steps: [
          "Naxalism began to remove injustice against landless farmers and tribal people.",
          "Today it is a violent struggle, and the importance of those people's problems in it has reduced.",
          "It opposes government policies by violent measures and attacks the police forces instead of using democratic means.",
        ],
        answer: "Because it has turned into a violent struggle in which the problems of farmers and tribals have lost importance.",
      },
      practiceSet: [
        { prompt: "By what other name is left extremism known in India?", answer: "Naxalism" },
        { prompt: "Whom did Naxalism first claim to speak for?", answer: "Landless farmers and tribal people" },
        { prompt: "Whom do Naxalite groups attack, according to the book?", answer: "The police forces" },
      ],
      traps: [
        {
          title: "Write both halves of the story",
          body: "An explanation that says only \"Naxalism fights for tribals\" is half the concept. Add what it has **become**: a **violent struggle** in which the problems of farmers and tribals have **lost importance**.",
        },
        {
          title: "Naxalism is not terrorism from religious conflict",
          body: "The book keeps two headings apart: **communalism and terrorism** comes from **religious conflict**; **Naxalism** began from the **injustice to landless farmers and tribal people**.",
        },
      ],
    },
  ],
};
