import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_OR_RANKING_NOTE: SubtopicNote = {
  subtopicName: "Ranking and Order",
  title: "Ranking and Order",
  oneLineDefinition:
    "Positions from two ends and ordering people by age or price.",
  whyItMatters:
    "4 questions, 4 of them EASY. A small chain of signs is enough for most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitror-row",
      name: "Position from both ends",
      intuition:
        "A person counted from the left and from the right is counted twice in the two ranks, so remove one.",
      definition:
        "- **Both ranks of one person**: total \\(=\\) left rank \\(+\\) right rank \\(-1\\).\n" +
        "- **Rank from the other end**: total \\(-\\) rank \\(+1\\).\n" +
        "- **People on a side**: total \\(=\\) people on the left \\(+1+\\) people on the right.\n" +
        "- **Read the words**: \"6 to the right\" is a count of others, not a rank.",
      visualizationSlug: "ssc-rank-row",
      formula: {
        label: "Total in a row",
        latex: "T=L+R-1",
      },
      authoredExample: {
        prompt: "In a row of boys, Ravi is 12th from the left and 17th from the right. How many boys are there?",
        steps: [
          "\\(12+17-1\\).",
        ],
        answer: "\\(28\\)",
      },
      selfCheckExample: {
        prompt: "In a queue Sana has 14 people ahead of her and 23 behind her. How long is the queue?",
        steps: [
          "\\(14+1+23\\).",
        ],
        answer: "\\(38\\)",
      },
      practiceSet: [
        { prompt: "Total 40, rank 12 from top. From bottom?", answer: "\\(29\\)" },
        { prompt: "Rank 8th from left and 8th from right. Total?", answer: "\\(15\\)" },
        { prompt: "Total 25, 9 people to his left. His rank from the right?", answer: "\\(16\\)" },
        { prompt: "5 ahead, 7 behind: total?", answer: "\\(13\\)" },
      ],
      pyqExampleId: "d18a11bf-904c-4e90-b572-b365132fbbee",
      traps: [
        {
          title: "Off by one",
          body: "Total minus rank gives the people below, not the rank from below. Add one for the person.",
        },
        {
          title: "Mixing count and rank",
          body: "\"Six people on the right\" differs from \"6th from the right\". The rank includes the person.",
        },
        {
          title: "Adding twice",
          body: "Adding two ranks counts the person in both, so take one away.",
        },
        {
          title: "Wrong end used",
          body: "Note whether the given rank is from the left or right, top or bottom, before you subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitror-compare",
      name: "Ordering by comparisons",
      intuition:
        "Turn every sentence into a chain with a \\(>\\) sign, then join chains that share a name.",
      definition:
        "- **One sign only**: write the larger on the left every time.\n" +
        "- **Join chains**: \\(A>B\\) and \\(B>C\\) give \\(A>B>C\\).\n" +
        "- **Both sides**: a name with something above and below sits in the middle.\n" +
        "- **Unused clue**: a clue may only tell who is not the oldest or cheapest.",
      formula: {
        label: "Joining chains",
        latex: "A>B,\\ B>C\\Rightarrow A>B>C",
      },
      authoredExample: {
        prompt: "Kiran is taller than Leela, Leela is taller than Mohan, and Nita is shorter than Mohan. Who is the shortest?",
        steps: [
          "\\(K>L>M\\) and \\(M>N\\).",
        ],
        answer: "Nita",
      },
      selfCheckExample: {
        prompt: "A pen costs more than a ruler. A book costs more than the pen. An eraser costs less than the ruler. Which is second cheapest?",
        steps: [
          "Book \\(>\\) pen \\(>\\) ruler \\(>\\) eraser.",
        ],
        answer: "Ruler",
      },
      practiceSet: [
        { prompt: "\\(P>Q\\), \\(R>P\\). Order?", answer: "\\(R>P>Q\\)" },
        { prompt: "\\(A<B\\), \\(C<A\\). Smallest?", answer: "C" },
        { prompt: "Five in a chain: which is in the middle place?", answer: "the 3rd" },
        { prompt: "\\(X>Y>Z\\). Second largest?", answer: "Y" },
      ],
      pyqExampleId: "2fa015ba-93b2-4f21-acfa-28af217a05dd",
      traps: [
        {
          title: "Reversed sign",
          body: "\"Less costly than\" and \"younger than\" turn the sign round. Rewrite with the larger first.",
        },
        {
          title: "Reading the wrong end",
          body: "Check if the question asks for the costliest, the second costliest or the cheapest.",
        },
        {
          title: "Assuming an order",
          body: "Two people with no link between their chains cannot be compared. Look for another clue.",
        },
        {
          title: "Skipping a chain",
          body: "A clue about two names already placed still fixes their order. Use every sentence.",
        },
      ],
    },
  ],
};
