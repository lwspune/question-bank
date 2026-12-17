import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_CONSTITUENCY_NOTE: SubtopicNote = {
  subtopicName: "Restructuring of the Constituency",
  title: "Restructuring of the Constituency: The Delimitation Commission",
  oneLineDefinition:
    "Each Lok Sabha member represents one constituency, and constituencies are created and restructured by the Delimitation Commission, which works free of pressure.",
  whyItMatters:
    "Two questions, both from the textbook exercise: who creates constituencies, and explain the concept of reorganising the constituencies. Learn the Lok Sabha figure and the name of the body that draws constituencies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-delimitation",
      name: "Delimitation of constituencies",
      intuition:
        "Before anyone can vote, the country has to be divided into areas, one member for each. Whoever draws those lines could favour one party, so the job goes to a body that does not bend to pressure.",
      definition:
        "**Restructuring of the constituency:**\n" +
        "- The total number of members in the **Lok Sabha is 543**.\n" +
        "- **Every member represents one constituency**, so there are **543 Lok Sabha constituencies**.\n" +
        "- **Creating constituencies** is the responsibility of the **Delimitation Commission**.\n" +
        "- The Delimitation Commission **does not succumb to any pressure** while restructuring the constituencies.\n\n" +
        "Some constituencies are kept **reserved for Scheduled Castes and Scheduled Tribes**. The book also asks you to think about the idea of **'one vote one value'**: every vote should count equally.\n\n" +
        "Establishing the constituencies is the **first step** in the process of elections.",
      table: {
        columns: ["Point", "Fact from the book"],
        rows: [
          { cells: ["Members of the Lok Sabha", "543, one for each constituency"] },
          { cells: ["Body that creates constituencies", "The Delimitation Commission"] },
          { cells: ["How it works", "Does not succumb to any pressure"] },
          { cells: ["Reserved constituencies", "Some for Scheduled Castes and Scheduled Tribes"] },
          { cells: ["Place in the process of elections", "The first step"], pyqExampleId: "e236a662-3db1-460e-b8e8-5c6e522cfbbe" },
        ],
      },
      pyqExampleId: "6ff9d559-e04d-47fc-a68b-1f0075ab9a88",
      selfCheckExample: {
        prompt: "How many Lok Sabha constituencies are there, and how does the book work this out?",
        steps: [
          "The Lok Sabha has 543 members.",
          "Every member represents one constituency.",
        ],
        answer: "543 constituencies, one for each of the 543 members.",
      },
      practiceSet: [
        { prompt: "Which step comes first in the process of elections?", answer: "Establishment of constituencies" },
        { prompt: "For which groups are some constituencies reserved?", answer: "Scheduled Castes and Scheduled Tribes" },
        { prompt: "What quality of the Delimitation Commission does the book stress?", answer: "It does not succumb to any pressure while restructuring constituencies" },
      ],
      traps: [
        {
          title: "Delimitation, not selection or timetable",
          body: "Constituencies are created by the **Delimitation** Commission. Deciding the timetable is a different function of the Election Commission, and no selection committee draws constituencies.",
        },
      ],
    },
  ],
};
