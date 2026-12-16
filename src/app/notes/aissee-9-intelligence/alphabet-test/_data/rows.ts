import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AL_ROWS_NOTE: SubtopicNote = {
  subtopicName: "Letter Rows and Positions",
  title: "Letter Rows and Positions",
  oneLineDefinition:
    "In a row of letters, a place counted from one end turns into a place from the other end by the same rule as a row of people, and a pattern such as N G K is counted by checking every middle letter's two neighbours.",
  whyItMatters:
    "Four of the twelve questions, two EASY and two MODERATE. One finds a letter after half a row is reversed, one compares the gap between two letters in a jumbled alphabet with their gap in the real alphabet, and two count how often a letter has given neighbours.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9alro-places",
      name: "Places in a row of letters",
      intuition:
        "Number the letters of the row from the left. A letter's place from the right is the total minus its place from the left, plus 1. If part of the row is written backwards first, rewrite that part, then count. And the number of letters between two letters is the difference of their places minus 1.",
      definition:
        "- **Place from the right = total − place from the left + 1.**\n" +
        "- **Letters between** two letters = difference of their places − 1 (in the row or in the alphabet).\n" +
        "- If a part of the row is **reversed** (the first half, the last five), rewrite the whole row first and then count.\n" +
        "- In the **alphabet**, use the place numbers A = 1 to Z = 26.",
      formula: {
        label: "Places in a row",
        latex: "R = N - L + 1, \\qquad \\text{letters between} = \\text{difference of places} - 1",
        symbols: [
          { symbol: "N", meaning: "how many letters are in the row" },
          { symbol: "L, R", meaning: "a letter's place from the left and from the right" },
        ],
      },
      authoredExample: {
        prompt: "In the row Q W E R T Y U I O P, the first five letters are written in reverse order. Which letter is then 7th from the right?",
        steps: [
          "The first five, Q W E R T, reversed are T R E W Q. The new row is T R E W Q Y U I O P.",
          "There are 10 letters, so 7th from the right is \\(10 - 7 + 1 = 4\\)th from the left.",
          "The 4th letter from the left is W.",
        ],
        answer: "W",
      },
      selfCheckExample: {
        prompt: "In the row B D F H J L N, which letter is 3rd from the right?",
        steps: ["Count from the right: N, L, J."],
        answer: "J",
      },
      practiceSet: [
        { prompt: "In the alphabet, how many letters are there between D and J?", answer: "5", method: "E, F, G, H, I; or 10 − 4 − 1." },
        { prompt: "In the row K M P R T, are there as many letters between M and R as there are between them in the alphabet?", answer: "No", method: "1 letter (P) in the row, 4 letters (N, O, P, Q) in the alphabet." },
        { prompt: "In the row A C E G I K M O, which letter is 5th from the right?", answer: "G", method: "8 − 5 + 1 = 4th from the left." },
        { prompt: "The word WINTER is written backwards. Which letter is then 2nd from the left?", answer: "E", method: "RETNIW." },
      ],
      pyqExampleId: "9a302131-014e-48fb-95e9-2004b0a068f5",
      traps: [
        {
          title: "Counting from the wrong end",
          body: "8th from the right in a row of 12 is the 5th from the left, not the 8th. Turn the place round with total − place + 1.",
        },
        {
          title: "Counting before reversing",
          body: "If part of the row is to be reversed, write the new row out in full first. Counting in the old row gives the wrong letter.",
        },
        {
          title: "Counting the end letters as between",
          body: "Between M and O there is one letter, N. The letters themselves are not counted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9alro-patterns",
      name: "Counting letter patterns",
      intuition:
        "Find every copy of the middle letter (the G in N G K). For each one, look at the letter just before and the letter just after. Tick it only if both match what the question asks. Go along the row slowly from left to right so you never skip one.",
      definition:
        "- Find every **middle letter** first and mark it.\n" +
        "- For each, check the letter **just before** and the letter **just after**.\n" +
        "- \"**Followed by** K\" means K comes just after; \"**preceded by** N\" means N comes just before.\n" +
        "- Read whether the **order** matters: \"N before and K after\" is one pattern; \"N and K on either side\" also allows K G N.",
      table: {
        columns: ["The question says", "It means"],
        rows: [
          { cells: ["G followed by K", "K is the next letter after G"] },
          { cells: ["G preceded by N", "N is the letter just before G"] },
          { cells: ["G preceded by N and followed by K", "the three letters read N G K"] },
          { cells: ["K and N on either side of G", "N G K or K G N"] },
        ],
        caption: "A letter at either end of the row has only one neighbour, so it cannot have letters on both sides.",
      },
      selfCheckExample: {
        prompt: "In the row A B C B A C B C, how many Bs have A just before them?",
        steps: ["The Bs sit in A B C, C B A and C B C. Only the first has A before it."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "In the row M N M O N M N O M, how many Ms are followed by N?", answer: "2", method: "The 1st and the 6th letters." },
        { prompt: "In the row X Y Z X Z Y X Y Z, how many times does X come just before Y?", answer: "2" },
        { prompt: "In the row 4 7 4 2 7 4 7 2 4, how many 7s have a 4 on both sides?", answer: "1", method: "Only the first 7, in 4 7 4." },
        { prompt: "In the row R S T S R T S R S, how many Ss have R just before them and T just after them?", answer: "1", method: "Only R S T at the start." },
      ],
      pyqExampleId: "0ac370aa-da9a-4eca-a0fd-9aec90e3a111",
      traps: [
        {
          title: "Counting a pattern in the wrong order",
          body: "If the question asks for N just before G and K just after, then K G N does not count. Read the order the question gives.",
        },
        {
          title: "Checking only one side",
          body: "A G followed by K still fails if the letter before it is not N. Check both neighbours of every G.",
        },
      ],
    },
  ],
};
