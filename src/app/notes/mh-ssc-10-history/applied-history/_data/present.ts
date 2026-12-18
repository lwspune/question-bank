import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_AH_PRESENT_NOTE: SubtopicNote = {
  subtopicName: "Applied History and Our Present",
  title: "Applied History and Our Present: Heritage, Identity and the Future",
  oneLineDefinition:
    "Relics of the past live on in the present as our heritage; applied history preserves it, makes it accessible and uses history to find the right direction for the future.",
  whyItMatters:
    "Four questions, three of them from the board papers of 2022, 2024 and 2026, and every one is the same long answer: how can we correlate applied history with our present? Learn the book's chain of points in order and this answer is safe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshah-heritage-identity",
      name: "Relics, heritage and identity",
      intuition:
        "An old fort, a festival song, a grandmother's recipe: these pieces of the past are still around us. We feel drawn to them because they carry the ideas of our ancestors, and they tell us who we are.",
      definition:
        "People often ask about the **practical value of history**. The nature of applied history answers this question.\n" +
        "- The **visible and invisible relics** of the past exist in the present. We feel curiosity and attraction towards them.\n" +
        "- We wish to know their history because they represent the **creative thoughts and traditions of our ancestors**.\n" +
        "- They are our **heritage**. Heritage helps in **building our identity**, and the history of our heritage **links us with our origin**.\n" +
        "- Hence it becomes necessary to **preserve and conserve** it for our benefit and for the benefit of future generations.\n" +
        "- Applied history is concerned with this preservation and conservation and with making heritage **accessible to people**.\n" +
        "- **Heritage management creates opportunities of employment.**",
      table: {
        columns: ["Step", "Point in the answer"],
        rows: [
          { cells: ["1", "Visible and invisible relics of the past exist in the present"] },
          { cells: ["2", "They carry the creative thoughts and traditions of our ancestors"] },
          { cells: ["3", "They are our heritage; heritage builds identity and links us to our origin"] },
          { cells: ["4", "So heritage must be preserved and conserved for us and for future generations"] },
          { cells: ["5", "Applied history preserves it and makes it accessible to people"] },
          { cells: ["6", "Heritage management creates employment"] },
        ],
      },
      pyqExampleId: "72da9b9f-dc44-449b-b298-8b3e47038d5c",
      selfCheckExample: {
        prompt: "Why do we feel curious about the relics of the past, and what do they help us build?",
        steps: [
          "The relics represent the creative thoughts and traditions of our ancestors.",
          "So they are our heritage, and we wish to know their history.",
          "Heritage links us with our origin and so builds our identity.",
        ],
        answer: "Because they carry the creative thoughts and traditions of our ancestors; as our heritage they help build our identity.",
      },
      practiceSet: [
        { prompt: "What kind of relics of the past exist in the present, according to the book?", answer: "Visible and invisible relics" },
        { prompt: "What links us with our origin?", answer: "The history of our heritage" },
        { prompt: "What does heritage management create?", answer: "Opportunities of employment" },
      ],
      traps: [
        {
          title: "Follow the book's chain, not a list of careers",
          body: "A 4-mark answer on correlating applied history with the present is built as a chain: **relics, heritage, identity, preservation, accessibility, employment**. A list of jobs or of modern problems misses the book's points.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-present-and-future",
      name: "Understanding the present, planning the future",
      intuition:
        "History is not only about yesterday. If we know how a problem grew, we can plan better for tomorrow, and that is what applied history sets out to do.",
      definition:
        "**In brief, applied history is understanding our present with the help of history and finding the right direction for the benefit of our future.**\n" +
        "- Knowledge of history gives guidance in finding solutions to **contemporary social issues** and in **social planning**.\n" +
        "- People join applied history projects **along with experts**, as tourists at museums and ancient sites and as volunteers in conservation projects of their own town or village.\n" +
        "- Heritage is preserved **for future generations** as well as for ourselves.",
      table: {
        columns: ["Time", "Role of applied history"],
        rows: [
          { cells: ["Past", "Relics and traditions of our ancestors form our heritage"] },
          { cells: ["Present", "Understanding our present and solving contemporary social issues"] },
          { cells: ["Future", "Finding the right direction for the benefit of our future; heritage kept for coming generations"] },
        ],
      },
      pyqExampleId: "2c41664f-cecc-4efa-a9fb-e4d95d9c2909",
      selfCheckExample: {
        prompt: "In one sentence, how does the book sum up applied history?",
        steps: [
          "Applied history uses the past to understand the present.",
          "It then helps us decide which way to go for the future.",
        ],
        answer: "Applied history is understanding our present with the help of history and finding the right direction for the benefit of our future.",
      },
      practiceSet: [
        { prompt: "For whose benefit is heritage preserved, according to the book?", answer: "For our own benefit and for the benefit of future generations" },
        { prompt: "Name two ways in which people can take part in applied history projects.", answer: "As tourists visiting museums and ancient sites, and as volunteers in conservation projects" },
        { prompt: "In what kind of planning can knowledge of history guide us?", answer: "Social planning" },
      ],
      traps: [
        {
          title: "End with the summing-up line",
          body: "Close the long answer with the book's summary: applied history is **understanding our present with the help of history and finding the right direction for our future**. Without it, the link to the present is left unstated.",
        },
      ],
    },
  ],
};
