import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_TERRORISM_NOTE: SubtopicNote = {
  subtopicName: "Terrorism and Left Extremism",
  title: "Terrorism and Left Extremism: Religious Hostility and the True or False on Naxalism",
  oneLineDefinition:
    "Religious conflict and the terrorism it produces hamper social stability and reduce people's participation in democracy; in the left extremist movement, the problems of farmers and tribals have lost importance.",
  whyItMatters:
    "Four questions, two of them from board papers: the true or false \"importance of the problems of farmers and tribals has increased in the left extremist movement\" (2020 and 2025). It is False. The textbook asks the same statement and the concept of left-extremism, which is taught in full on the Left Extremism (Naxalism) page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "sspcd-terrorism",
      name: "Communalism and terrorism",
      intuition:
        "When people of different religions start seeing each other as enemies, a society loses its calm. When violence follows, people grow afraid to step out and take part in democracy.",
      definition:
        "**Communalism and terrorism:**\n" +
        "- **Religious conflict and the resultant terrorism** is one of the **major challenges** before Indian democracy.\n" +
        "- **Social stability** gets hampered because of **increasing religious hostility**.\n" +
        "- **People's participation** in the democratic process **reduces to a great extent** because of terrorism.",
      authoredExample: {
        prompt: "Explain why communalism and terrorism are a challenge to Indian democracy.",
        steps: [
          "Religious conflict and the terrorism that results from it are a major challenge before Indian democracy.",
          "Increasing religious hostility hampers social stability.",
          "Terrorism reduces people's participation in the democratic process to a great extent.",
        ],
        answer: "They hamper social stability through religious hostility and greatly reduce people's participation in the democratic process.",
      },
      practiceSet: [
        { prompt: "What hampers social stability, according to the book?", answer: "Increasing religious hostility" },
        { prompt: "How does terrorism affect people's participation in the democratic process?", answer: "It reduces it to a great extent" },
      ],
      traps: [
        {
          title: "Name the effect on democracy",
          body: "Saying terrorism is \"bad\" earns nothing. Write the two effects the book names: religious hostility hampers **social stability**, and terrorism reduces **people's participation** in the democratic process.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspcd-left-extremism-tf",
      name: "Left extremism on a true or false",
      intuition:
        "Naxalism started by speaking for landless farmers and tribal people, so it is tempting to think their problems are still at its centre. The book says the opposite has happened: violence has taken their place.",
      definition:
        "**The statement the board asks:** \"Importance of the problems of farmers and tribals has increased in the left extremist movement.\" It is **False**.\n\n" +
        "**Reason, in the book's words:**\n" +
        "- Naxalism **began as a movement to remove injustice** against landless farmers and tribal people.\n" +
        "- **Today Naxalism has become a violent struggle.**\n" +
        "- In the Naxalite movement, **the importance of the problems of farmers and tribal people has reduced**.\n" +
        "- Instead, Naxalite groups use **violent measures to oppose government policies**, **attack the police forces** and use other such tactics.\n\n" +
        "The full concept of Naxalism is on the Left Extremism (Naxalism) page.",
      table: {
        columns: ["Statement", "True or false", "Reason from the book"],
        rows: [
          { cells: ["The problems of farmers and tribals have gained importance in the left extremist movement", "False", "Their importance has reduced; Naxalism is now a violent struggle"], pyqExampleId: "4e64c9e5-4dee-4df4-93b9-5a674c68a556", noteAmber: "Board 2020 and 2025 asked this statement." },
          { cells: ["Naxalism began as a movement for landless farmers and tribal people", "True", "It began to remove injustice against them"] },
          { cells: ["Naxalite groups today use violent measures", "True", "They oppose government policies and attack the police forces"] },
        ],
      },
      pyqExampleId: "4e64c9e5-4dee-4df4-93b9-5a674c68a556",
      selfCheckExample: {
        prompt: "True or false, with a reason: Naxalism today is a peaceful struggle for the rights of tribal people.",
        steps: [
          "Naxalism began as a movement against injustice to landless farmers and tribal people.",
          "But today it has become a violent struggle that attacks the police forces and opposes government policies by violent measures.",
        ],
        answer: "False. Naxalism has become a violent struggle, and the problems of tribal people have lost importance in it.",
      },
      practiceSet: [
        { prompt: "Against whom was the injustice that Naxalism first set out to remove?", answer: "Landless farmers and tribal people" },
        { prompt: "Name two tactics that Naxalite groups use today.", answer: "Violent measures to oppose government policies and attacking the police forces" },
      ],
      traps: [
        {
          title: "Reduced, not increased",
          body: "The key word is **reduced**. The movement began for farmers and tribals, but in today's Naxalite movement **the importance of their problems has reduced**. A True answer here loses the mark.",
        },
      ],
    },
  ],
};
