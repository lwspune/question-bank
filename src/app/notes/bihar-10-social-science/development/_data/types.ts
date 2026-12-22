import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DV_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Economy",
  title: "Types of Economy",
  oneLineDefinition:
    "By who owns the means of production, an economy is capitalist (private owners, profit), socialist (the state, public welfare) or mixed (both, as in India).",
  whyItMatters:
    "1 question. The 2026 paper asked, as an MCQ, which economy has public welfare as its objective. Learn each type with its owner and its aim.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdv-economy-types",
      name: "Capitalist, socialist and mixed economies",
      intuition:
        "Ask two questions: who owns the factories and land, and what are they run for? Private owners chasing profit make a capitalist economy. The state running them for everyone's good makes a socialist one. A mix of both is a mixed economy.",
      definition:
        "- **Capitalist (market) economy:** the means of production are privately owned and run for **profit**; prices are set by demand and supply in the market.\n" +
        "- **Socialist economy:** the **state** owns the main means of production and runs them for **public welfare**, not private profit; the government plans production.\n" +
        "- **Mixed economy:** a public sector and a private sector work side by side. India chose a mixed economy after Independence.",
      table: {
        columns: ["Type", "Who owns production", "Main aim"],
        rows: [
          { cells: ["Capitalist (market)", "Private individuals and firms", "Profit"] },
          {
            cells: ["Socialist", "The state", "Public welfare"],
            noteAmber: "Board 2026 asked which economy aims at public welfare: socialist.",
          },
          { cells: ["Mixed", "Both the state and private owners", "Growth with welfare (India)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is India called a mixed economy?",
        steps: [
          "India has a public sector, owned by the government (railways, many banks).",
          "It also has a private sector, owned by individuals and companies.",
          "The two work side by side.",
        ],
        answer: "Because a government-owned public sector and a privately owned sector work together in it.",
      },
      practiceSet: [
        { prompt: "In which economy are prices set mainly by demand and supply?", answer: "A capitalist (market) economy" },
        { prompt: "What is the main aim of a capitalist economy?", answer: "Profit" },
      ],
      pyqExampleId: "e983aca9-91fb-46dc-ac92-ef5be4352c6c",
      traps: [
        {
          title: "Market economy as different from capitalist",
          body: "A market economy is another name for a capitalist economy. Both aim at profit, so neither is the answer for public welfare.",
        },
        {
          title: "Calling India socialist in this sense",
          body: "India has both a public and a private sector, so as a type of economy it is mixed, not fully socialist.",
        },
      ],
    },
  ],
};
