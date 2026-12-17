import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Elections",
  title: "Types of Elections: General, Midterm and By-elections",
  oneLineDefinition:
    "General elections come every five years, midterm elections come early when a government loses its majority and no other can be formed, and a by-election fills one vacant seat.",
  whyItMatters:
    "One question, from the textbook exercise: explain the concept of midterm elections. The 2024 board paper asked the same thing as a short answer (on the Conduct of Elections page), so learn all three types and their conditions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-election-types",
      name: "General, midterm and by-elections",
      intuition:
        "Elections normally come on a fixed clock. Two things can break the clock: the whole government falls early, or one seat falls empty.",
      definition:
        "**General elections:** Lok Sabha elections held **after every five years**.\n\n" +
        "**Midterm elections:** held **before the completion of the term** when all of these happen:\n" +
        "- the elected government **loses its majority** before completing its term in the Parliament, **or** the parties of a **coalition government withdraw their support**, so it loses majority support;\n" +
        "- **and no alternative government is possible**.\n\n" +
        "**By-elections:** if an elected representative in the **Lok Sabha, Vidhan Sabha or local self-government** **resigns** or **dies**, the seat becomes vacant and an election is held **for that vacant seat** only.",
      table: {
        columns: ["Type", "When it is held", "Covers"],
        rows: [
          { cells: ["General election", "After every five years", "The whole Lok Sabha"] },
          { cells: ["Midterm election", "Before the term ends, when the government loses majority and no alternative is possible", "The whole House"], pyqExampleId: "be514a2f-8560-4a10-b29b-19dd717bf7d1" },
          { cells: ["By-election", "When a seat falls vacant by resignation or death", "Only the vacant seat"] },
        ],
      },
      pyqExampleId: "be514a2f-8560-4a10-b29b-19dd717bf7d1",
      selfCheckExample: {
        prompt: "A member of the Vidhan Sabha resigns. Which type of election follows, and for how many seats?",
        steps: [
          "A seat that falls vacant by resignation or death is filled by a by-election.",
          "The by-election is held only for that vacant seat.",
        ],
        answer: "A by-election, held only for that one vacant seat.",
      },
      practiceSet: [
        { prompt: "What are Lok Sabha elections held after every five years called?", answer: "General elections" },
        { prompt: "Name two events that make a seat vacant and lead to a by-election.", answer: "Resignation or death of the elected representative" },
        { prompt: "If a coalition partner withdraws support but another government can be formed, is a midterm election needed?", answer: "No; a midterm election is held only if no alternative government is possible" },
      ],
      traps: [
        {
          title: "Midterm needs no alternative government",
          body: "Losing the majority is not enough. The book's condition is that **no alternative government is possible**. Leave this out and the definition is incomplete.",
        },
        {
          title: "Midterm is not a by-election",
          body: "A **midterm** election re-elects the **whole House** early; a **by-election** fills **one vacant seat**. Mixing them is a common slip in short answers.",
        },
      ],
    },
  ],
};
