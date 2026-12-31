import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_AN_ODD_ONE_NOTE: SubtopicNote = {
  subtopicName: "Odd One Out",
  title: "Odd One Out",
  oneLineDefinition:
    "Finding the one item that does not share the common property.",
  whyItMatters:
    "4 questions, 4 of them EASY. Find what three share; do not start with what makes one look unusual.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitran-odd-words",
      name: "Odd word",
      intuition:
        "Think of a property that three items have and the fourth lacks. If all four share a class, look one level deeper.",
      definition:
        "- **Kind**: fruit, vegetable, animal, place.\n" +
        "- **Ability**: can or cannot fly, swim or climb.\n" +
        "- **Feature**: all may be Union Territories while only some have an assembly.\n" +
        "- **Botany**: a potato is a stem tuber, not a fruit.",
      table: {
        columns: ["Group","Members","Common point"],
        rows: [
          { cells: ["Union Territories with assemblies","Delhi, Puducherry, Jammu and Kashmir","elected assembly"] },
          { cells: ["Gas giants","Jupiter, Saturn","mostly hydrogen and helium"] },
          { cells: ["Fruits","apple, mango, banana","grow from a flower and hold seeds"] },
          { cells: ["Stem tubers","potato, yam","stored food in an underground stem"] },
        ],
      },
      selfCheckExample: {
        prompt: "Odd one out: Mars, Venus, Moon, Jupiter.",
        steps: [
          "Three are planets.",
          "The Moon goes round a planet.",
        ],
        answer: "Moon",
      },
      practiceSet: [
        { prompt: "Odd: rose, lily, carrot, tulip.", answer: "carrot" },
        { prompt: "Odd: whale, shark, dolphin, bat.", answer: "shark (not a mammal)" },
        { prompt: "Odd: iron, copper, sulphur, zinc.", answer: "sulphur (non metal)" },
        { prompt: "Odd: square, circle, cube, triangle.", answer: "cube (solid)" },
      ],
      pyqExampleId: "3c9996fa-59a8-4988-ab1c-c5cc03971a47",
      traps: [
        {
          title: "Same broad class",
          body: "When all four are of one broad class, the question turns on a finer point, such as having an assembly or being able to fly.",
        },
        {
          title: "A vegetable among fruits",
          body: "Food words can mislead: judge by what part of the plant it is, not by how it is eaten.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitran-odd-letters",
      name: "Odd letter cluster",
      intuition:
        "Turn letters into position numbers and write the gaps. Three clusters share the same gaps.",
      definition:
        "- **Positions**: A is 1, M is 13, Z is 26.\n" +
        "- **Gaps**: subtract neighbouring positions, keeping the sign.\n" +
        "- **All three gaps**: compare the first, second and third steps.\n" +
        "- **Backward steps**: a minus gap means the alphabet goes back.",
      formula: {
        label: "Gap between letters",
        latex: "\\text{gap}=\\text{position of next}-\\text{position of previous}",
      },
      authoredExample: {
        prompt: "Odd one out: KLNQ, DEGJ, RSUX, MNPR.",
        steps: [
          "The first three have gaps \\(+1,+2,+3\\).",
          "MNPR has \\(+1,+2,+2\\).",
        ],
        answer: "MNPR",
      },
      selfCheckExample: {
        prompt: "Odd one out: FDHI, TRVW, LJNO, QPTU.",
        steps: [
          "FDHI: \\(-2,+4,+1\\).",
          "TRVW and LJNO are the same.",
          "QPTU: \\(-1,+4,+1\\).",
        ],
        answer: "QPTU",
      },
      practiceSet: [
        { prompt: "Position of K?", answer: "\\(11\\)" },
        { prompt: "Gap from D to B?", answer: "\\(-2\\)" },
        { prompt: "Gap from C to H?", answer: "\\(+5\\)" },
        { prompt: "Gaps in ACE?", answer: "\\(+2,+2\\)" },
      ],
      pyqExampleId: "6ad1ea73-2005-44f1-8bb5-bd20b46869f5",
      traps: [
        {
          title: "Only the first gap",
          body: "Two clusters can start the same way and differ later. Write all the gaps.",
        },
        {
          title: "Losing the sign",
          body: "A step back and a step forward of the same size are different. Keep the minus sign.",
        },
      ],
    },
  ],
};
