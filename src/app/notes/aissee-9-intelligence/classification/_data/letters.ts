import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CL_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Odd Letters, Words and Figures",
  title: "Odd Letters, Words and Figures",
  oneLineDefinition:
    "Three letter groups, words or figures follow one rule (equal steps through the alphabet, opposite letters, members of one group, the same placing of parts) and the fourth breaks it.",
  whyItMatters:
    "Seven of the eleven questions, four EASY, two MODERATE and one HARD. Four are letter groups (letters in a row, steps back of 2 or 3, pairs of opposite letters), two are words (the name of the group hidden among its members, the one that is not a body of water), and one is a figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9clle-letters",
      name: "Odd letter group",
      intuition:
        "Turn each letter into its place number (A = 1 to Z = 26) and write the gaps inside each group. Three groups will have the same gaps, or the same kind of pairs, and the fourth will not. Opposite letters are a favourite: their places always add to 27.",
      definition:
        "- Write the **place numbers** and the **gaps** inside each group (BCD is +1, +1; WUS is −2, −2).\n" +
        "- **Opposite letters** add to 27: A and Z, B and Y, D and W, H and S, M and N.\n" +
        "- Check **every** gap in a group: one wrong gap is enough to make it the odd one.\n" +
        "- Remember **E = 5, J = 10, O = 15, T = 20, Y = 25** to find places fast.",
      formula: {
        label: "Opposite letters",
        latex: "\\text{place of a letter} + \\text{place of its opposite} = 27",
      },
      authoredExample: {
        prompt: "Find the odd one out: BDF, HJL, MOQ, RTW",
        steps: [
          "BDF: 2, 4, 6 (+2, +2). HJL: 8, 10, 12 (+2, +2). MOQ: 13, 15, 17 (+2, +2).",
          "RTW: 18, 20, 23 (+2, +3), so it breaks the pattern.",
        ],
        answer: "RTW",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: AZ, BY, CX, DV",
        steps: ["A + Z, B + Y and C + X all make 27. D (4) + V (22) = 26."],
        answer: "DV",
      },
      practiceSet: [
        { prompt: "Find the odd one out: CEG, JLN, PRT, UWX", answer: "UWX", method: "The others step +2, +2; UWX steps +2, +1." },
        { prompt: "Find the odd one out: ZXV, TRP, MKI, HFC", answer: "HFC", method: "The others step back 2, 2; HFC steps back 2, 3." },
        { prompt: "Find the odd one out: EV, GT, KP, MO", answer: "MO", method: "M (13) + O (15) = 28; the other pairs make 27." },
        { prompt: "Find the odd one out: ABC, LMN, PQR, TUW", answer: "TUW", method: "TUW skips V." },
      ],
      pyqExampleId: "85a8b194-a86a-492e-9ce7-10fc87c4e0a1",
      traps: [
        {
          title: "Checking only the first gap",
          body: "ROM starts with a step back of 3, like the others, but its second step is 2. Check every gap.",
        },
        {
          title: "Using 26 for opposite letters",
          body: "Opposite letters add to 27, not 26: A (1) and Z (26), M (13) and N (14).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9clle-words",
      name: "Odd word and odd figure",
      intuition:
        "For words, find the group that three of them belong to, then see why the fourth does not. Often the odd word is the name of the whole group itself. For figures, look at how many parts there are and where the marks sit; a figure that is only turned round is not different.",
      definition:
        "- Name the **group**: three words are members of it.\n" +
        "- The **name of the group** itself (Furniture among Chair, Table, Bed) is a common odd one.\n" +
        "- For **figures**, count the parts and see where each dot, line or shape sits. Ignore a **turn** of the whole figure.",
      table: {
        columns: ["Group", "Members", "An odd one"],
        rows: [
          { cells: ["Furniture", "Chair, Table, Bed", "the word Furniture itself"] },
          { cells: ["Planets", "Mars, Venus, Jupiter", "Moon (it goes round the Earth)"] },
          { cells: ["String instruments", "Guitar, Sitar, Violin", "Flute (it is blown)"] },
          { cells: ["Fruits", "Mango, Apple, Banana", "Carrot (a vegetable)"] },
          { cells: ["Stationery", "Pen, Sharpener, Scale", "the word Stationery itself"] },
        ],
        caption: "If one word names the group the others belong to, it is the odd one out.",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: Guitar, Sitar, Violin, Flute",
        steps: ["Guitar, sitar and violin have strings; a flute is blown."],
        answer: "Flute",
      },
      practiceSet: [
        { prompt: "Find the odd one out: Mars, Venus, Moon, Jupiter", answer: "Moon", method: "The others are planets." },
        { prompt: "Find the odd one out: Furniture, Chair, Table, Bed", answer: "Furniture", method: "It names the group." },
        { prompt: "Find the odd one out: Mango, Apple, Carrot, Banana", answer: "Carrot", method: "The others are fruits." },
        { prompt: "Three boxes are each split into two parts with one dot in each part. A fourth box has both dots in the same part. Which box is the odd one?", answer: "The fourth box" },
      ],
      pyqExampleId: "4269542b-930a-46f3-a006-a449eb68a33b",
      traps: [
        {
          title: "Missing the group name",
          body: "In Pen, Sharpener, Scale, Stationery, all four are connected, but Stationery names the group and the other three are its members.",
        },
        {
          title: "Taking a turned figure as different",
          body: "A box turned on its side with one dot in each part follows the same rule as the upright boxes. Look at how the parts and dots are placed, not which way the box faces.",
        },
      ],
    },
  ],
};
