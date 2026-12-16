import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SE_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Series",
  title: "Letter Series",
  oneLineDefinition:
    "In a letter series each letter, or each letter of a group, moves a fixed or growing number of places in the alphabet from one term to the next; turn the letters into their place numbers to see the jump.",
  whyItMatters:
    "Nine of the twenty-six questions, five EASY and four MODERATE. Three are single letters (jumps of 5, jumps of 2 backward, and small and capital letters taking turns) and six are groups of two to four letters, where each position in the group follows its own jump.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6sele-single",
      name: "Single letters with a jump",
      intuition:
        "Change each letter into its place in the alphabet (A = 1 to Z = 26) and the letter series becomes a number series. Find the jump between the numbers, carry it on, and change the answer back into a letter.",
      definition:
        "- Write each letter's **place number**: A = 1, B = 2, ..., Z = 26.\n" +
        "- Use the anchors **E = 5, J = 10, O = 15, T = 20, Y = 25**.\n" +
        "- Find the **jump**: it may be the same each time, go backward, or grow (+2, +3, +4).\n" +
        "- Look at the **case** too: small and capital letters may take turns.\n" +
        "- When two blanks are asked, give them **in order**.",
      formula: {
        label: "Next letter",
        latex: "\\text{next place} = \\text{last place} + \\text{jump}",
        symbols: [{ symbol: "jump", meaning: "the change in place number from one term to the next (minus if going back)" }],
      },
      authoredExample: {
        prompt: "C, F, I, L, ?",
        steps: [
          "Places: C = 3, F = 6, I = 9, L = 12.",
          "Each jump is +3, so the next place is 15.",
          "The 15th letter is O.",
        ],
        answer: "O",
      },
      selfCheckExample: {
        prompt: "B, D, F, H, ?",
        steps: ["Places 2, 4, 6, 8: a jump of 2. The 10th letter comes next."],
        answer: "J",
      },
      practiceSet: [
        { prompt: "A, E, I, M, ?", answer: "Q", method: "Places 1, 5, 9, 13: jump of 4, so 17." },
        { prompt: "Y, V, S, P, ?", answer: "M", method: "Jump of 3 backward: 25, 22, 19, 16, 13." },
        { prompt: "bb, DD, ff, HH, ?", answer: "jj", method: "Skip one letter each time; small and capital take turns." },
        { prompt: "A, C, F, J, ?", answer: "O", method: "Jumps +2, +3, +4, so +5: 10 + 5 = 15." },
      ],
      pyqExampleId: "f061b14a-1146-4f27-bad7-3dce996409b9",
      traps: [
        {
          title: "Ignoring capital and small letters",
          body: "In mm, OO, qq, SS the letters skip one each time and the case takes turns. The next is small: uu, not UU.",
        },
        {
          title: "Writing two answers in the wrong order",
          body: "Going back by 3 from S gives P first and then M. The pair is P, M, not M, P.",
        },
        {
          title: "Counting on fingers from A",
          body: "Counting from A every time is slow and easy to get wrong. Start from the nearest anchor: T is 20, so R is 18 and V is 22.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6sele-groups",
      name: "Groups of letters",
      intuition:
        "When each term is a group like PUE or ADDG, look in two directions. Down the series: the first letters make their own series, the second letters make another, and so on. Inside one group: the letters may be linked to each other, such as each one 3 after the last. Either view gives the next group.",
      definition:
        "- Make a **series of the first letters**, a series of the second letters, and so on.\n" +
        "- Each series has its own **jump**; one may go forward while another goes back.\n" +
        "- A jump can **grow**: +3, +4, +5, then +6.\n" +
        "- Inside a group, check the **link between letters** (for example +3, then −1). The next group keeps the same link.\n" +
        "- Going past Z, **start again at A**: Z is 26, so a place of 28 is B.",
      formula: {
        label: "Wrapping round",
        latex: "\\text{place past Z} = \\text{place} - 26",
        symbols: [{ symbol: "place", meaning: "the place number you get after adding the jump" }],
      },
      authoredExample: {
        prompt: "AZ, CX, EV, GT, ?",
        steps: [
          "First letters: A, C, E, G go forward by 2, so next is I.",
          "Second letters: Z, X, V, T go back by 2, so next is R.",
        ],
        answer: "IR",
      },
      selfCheckExample: {
        prompt: "KLM, NOP, QRS, ?",
        steps: ["Each letter moves 3 places forward from one group to the next."],
        answer: "TUV",
      },
      practiceSet: [
        { prompt: "BCD, FGH, JKL, ?", answer: "NOP", method: "Each letter moves 4 places forward." },
        { prompt: "ACB, DFE, GIH, ?", answer: "JLK", method: "Inside a group: +2, then −1. First letters A, D, G, J." },
        { prompt: "PQ, RT, TW, ?", answer: "VZ", method: "First letters +2 each time, second letters +3." },
        { prompt: "UV, WX, YZ, ?", answer: "AB", method: "Each letter moves 2 places forward; after Z comes A." },
      ],
      pyqExampleId: "828daf90-3abf-4e2d-b6e7-507ae9f3b84b",
      traps: [
        {
          title: "Looking in only one direction",
          body: "In ADC, EHG, ILK the first letters go A, E, I (+4), and inside each group the letters go +3 then −1. Both views are needed to build MPO.",
        },
        {
          title: "Stopping at Z",
          body: "If a jump runs past Z, carry on from A. W is 23, and 23 + 5 = 28 is two past Z, which is B.",
        },
        {
          title: "Using one jump for every position",
          body: "In HFD, NLJ, TRP every letter moves +6 down the series, but inside a group the letters go back by 2. Check each position before choosing.",
        },
      ],
    },
  ],
};
