import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_OD_ASSESS_NOTE: SubtopicNote = {
  subtopicName: "How Do We Assess Democracy's Outcomes",
  title: "How Do We Assess Democracy's Outcomes",
  oneLineDefinition:
    "Democracy is judged better than monarchy, dictatorship or military rule because it promotes equality, dignity, better decisions, peaceful handling of conflict and room to correct mistakes.",
  whyItMatters:
    "2 questions, both one-mark parts. The 2024 MCQ asked which form of government is better than democracy (none of them), and the 2025 paper asked for one reason why democracy is considered the best.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxod-five-reasons",
      name: "Five reasons democracy is a better form of government",
      intuition:
        "Before judging any school, you list what a good school should do. The book does the same for democracy: it lists five things we expect from it, then checks how far democracies deliver.",
      definition:
        "- Compared with dictatorship or any other alternative, the book says democracy is better because it:\n" +
        "- **promotes equality** among citizens;\n" +
        "- **enhances the dignity** of the individual;\n" +
        "- **improves the quality of decision making**;\n" +
        "- **provides a method to resolve conflicts**; and\n" +
        "- **allows room to correct mistakes**.\n" +
        "- Most people support democracy over rule by a monarch, the military or religious leaders, yet many are not satisfied with democracy in practice: good in principle, not so good in practice.\n" +
        "- Democracy is **just a form of government**. It only creates conditions for achieving goals; the citizens have to use those conditions.",
      authoredExample: {
        prompt: "Your friend says, \"Democracy makes mistakes, so it is no better than a dictatorship.\" Answer him with two reasons from the book.",
        steps: [
          "Reason 1: democracy allows room to correct mistakes. A wrong decision can be debated and changed, and rulers who err can be voted out.",
          "Reason 2: democracy enhances the dignity of the individual and promotes equality among citizens, which a dictatorship does not.",
        ],
        answer: "Democracy lets mistakes be corrected, and it promotes equality and the dignity of the individual",
      },
      selfCheckExample: {
        prompt: "Why does the book call democracy \"just a form of government\"?",
        steps: [
          "Democracy cannot by itself solve every social and economic problem.",
          "It only creates conditions; citizens must use them to reach their goals.",
        ],
        answer: "Because it only creates the conditions for achieving goals, and citizens must make use of them",
      },
      practiceSet: [
        { prompt: "Name any two expectations the book lists from democracy.", answer: "Any two: promotes equality, enhances dignity, improves decision making, resolves conflicts, allows mistakes to be corrected" },
        { prompt: "Write True or False: most people are fully satisfied with democracy in practice.", answer: "False. They support it in principle but many are not satisfied with its practice" },
        { prompt: "About how many countries today claim and practise some kind of democratic politics?", answer: "Over a hundred" },
      ],
      pyqExampleId: "77ab1673-459e-4e0c-8a73-1b16007c27be",
      traps: [
        {
          title: "Saying democracy solves every problem",
          body: "The book warns against this. Democracy only creates conditions; it is not a cure for all social and economic problems.",
        },
        {
          title: "A reason with no content",
          body: "\"Democracy is good\" is not a reason. Name one of the book's points, such as the right to choose rulers or room to correct mistakes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxod-alternatives",
      name: "Democracy and its alternatives",
      intuition:
        "Every other system on the list keeps power with a few: a king, a general or a single ruler. Only democracy gives every citizen a say in who rules.",
      definition:
        "- The alternatives the book compares democracy with are **dictatorship**, rule by a **monarch**, and rule by the **military** or **religious leaders**.\n" +
        "- Non-democratic rulers can decide quickly, because they do not bother about debate or public opinion.\n" +
        "- Yet none of them gives citizens the right to **choose and control their rulers**, so the book holds democracy to be better than all of them.",
      table: {
        columns: ["Form of government", "Who holds power", "Can citizens remove the rulers?"],
        rows: [
          { cells: ["Monarchy", "A king or queen, usually by birth", "No"] },
          { cells: ["Dictatorship", "One ruler who is not elected", "No"] },
          { cells: ["Military rule", "The army's commanders", "No"] },
          {
            cells: ["Democracy", "Representatives the people elect", "Yes, at the next election"],
            noteAmber: "Board 2024 asked which of monarchy, dictatorship and military rule is better than democracy. None of these.",
            pyqExampleId: "bb7a0288-57f0-43cf-ac50-1cc9524ebe19",
          },
        ],
        caption: "Speed of decision is the one point where non-democratic rulers seem ahead, and the book explains why that is not worth the cost.",
      },
      selfCheckExample: {
        prompt: "Why can a dictator take decisions faster than a democratic government?",
        steps: [
          "A dictator does not need debate in an assembly.",
          "He does not have to worry about majorities or public opinion.",
        ],
        answer: "He need not hold debates or worry about majorities and public opinion",
      },
      practiceSet: [
        { prompt: "Name two non-democratic alternatives to democracy.", answer: "Any two of monarchy, dictatorship, military rule, rule by religious leaders" },
        { prompt: "What right do citizens have in a democracy that they lack under a monarchy?", answer: "The right to choose and control their rulers" },
      ],
      pyqExampleId: "bb7a0288-57f0-43cf-ac50-1cc9524ebe19",
      traps: [
        {
          title: "Picking a quick decision maker as better",
          body: "Quick decisions are not better decisions. A decision taken after following procedures is more acceptable to the people, so the book still ranks democracy above every alternative.",
        },
        {
          title: "Missing the \"none of these\" option",
          body: "When the options list only non-democratic systems, none of them is better than democracy. Read to the last option before you answer.",
        },
      ],
    },
  ],
};
