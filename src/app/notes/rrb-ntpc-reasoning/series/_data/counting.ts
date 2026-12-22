import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSE_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting in Letter, Number and Symbol Series",
  title: "Counting in Letter, Number and Symbol Series",
  oneLineDefinition:
    "Count the terms of one kind whose left and right neighbours are the kinds the question names, testing every candidate on both sides.",
  whyItMatters:
    "Thirty-four questions. In 16 the term and its two neighbours are three named kinds, in 15 the term shares its kind with one neighbour (another letter, another symbol), and in three the neighbour is an odd or an even number. Nine are MODERATE, and nearly every wrong answer comes from checking one side only.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrseco-three",
      name: "The term and both its neighbours",
      intuition:
        "Read the question as a pattern of three. For symbols preceded by a letter and followed by a number, the pattern is letter, symbol, number. Then scan the row for that pattern.",
      definition:
        "- Write the pattern first, left to right: what comes before, the term, what comes after.\n" +
        "- Stop only at terms of the asked kind (the middle of the pattern) and test both neighbours.\n" +
        "- The first term of the row has nothing before it and the last has nothing after it, so neither can count.\n" +
        "- The options are close (one, two, three), so tick each hit as you find it instead of keeping the count in your head.",
      authoredExample: {
        prompt:
          "In the row P 4 # K & 6 Z % 9 T @ 2, how many symbols are immediately preceded by a letter and immediately followed by a number?",
        steps: [
          "The pattern is letter, symbol, number.",
          "# has 4 before it: no. & sits in K & 6: yes. % sits in Z % 9: yes. @ sits in T @ 2: yes.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt:
          "In the row 5 R 7 = B 3 E % 8 D 1, how many letters are immediately preceded by a number and immediately followed by a number?",
        steps: [
          "The pattern is number, letter, number.",
          "R sits in 5 R 7: yes. B has = before it: no. E has % after it: no. D sits in 8 D 1: yes.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "In the row A 1 @ B 2 # 3 C, how many numbers are immediately preceded by a letter and immediately followed by a symbol?", answer: "2 (A 1 @ and B 2 #)" },
        { prompt: "In the row & M 6 + 4 N = 8, how many symbols are immediately preceded by a number and immediately followed by a number?", answer: "1 (6 + 4)" },
        { prompt: "A row begins with a symbol. Can that first symbol be counted as one preceded by a letter?", answer: "No: nothing comes before the first term." },
      ],
      pyqExampleId: "3d524070-d4a8-4a38-bef6-dbe909f0d8c0",
      traps: [
        {
          title: "Checking one side only",
          body:
            "A symbol with a letter before it still fails if a symbol or a letter comes after it when the question asks for a number. Test both neighbours every time.",
        },
        {
          title: "Counting a term at the end of the row",
          body:
            "The last term has no right neighbour, so it can never be followed by anything. Leave it out even when its left neighbour fits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrseco-same",
      name: "When the term and a neighbour are the same kind",
      intuition:
        "Preceded by another symbol means two symbols side by side. The pattern now has a repeat, such as symbol, symbol, number, and only the second member of the pair can count.",
      definition:
        "- Write the pattern with its repeat: symbols preceded by another symbol and followed by a number is symbol, symbol, number. The counted term is the middle one.\n" +
        "- In a run of three symbols followed by a number, only the last symbol of the run has a number after it.\n" +
        "- When a question mark is printed inside the row, it is one of the symbols, not a gap to fill.",
      authoredExample: {
        prompt:
          "In the row 3 @ # 5 & = % 8 + 6, how many symbols are immediately preceded by another symbol and immediately followed by a number?",
        steps: [
          "The pattern is symbol, symbol, number.",
          "@ has 3 before it: no. # sits in @ # 5: yes. & has 5 before it: no. = has % after it: no. % sits in = % 8: yes. + has 8 before it: no.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt:
          "In the row K L # M N P 4 Q R &, how many letters are immediately preceded by another letter and immediately followed by a symbol?",
        steps: [
          "The pattern is letter, letter, symbol.",
          "L sits in K L #: yes. R sits in Q R &: yes. M, N, P and Q each fail on one side, and K has nothing before it.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "In the row 2 3 % 7 7 # 1 4, how many numbers are immediately preceded by another number and immediately followed by a symbol?", answer: "2 (2 3 % and 7 7 #)" },
        { prompt: "In the row @ % % 9 E, how many symbols are immediately preceded by another symbol and immediately followed by a number?", answer: "1 (the second %)" },
      ],
      pyqExampleId: "51b31a8f-43f8-4060-8460-d2e73e965d79",
      traps: [
        {
          title: "Counting both members of a pair",
          body:
            "In @ # 5 only # has a symbol before it. The @ is only its neighbour, and it is followed by a symbol, not a number.",
        },
        {
          title: "Taking a question mark in the row as a blank",
          body:
            "A ? printed inside the row is a symbol like @ or #. Skipping it changes the neighbours of the terms around it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrseco-oddeven",
      name: "Odd and even neighbours, and the word not",
      intuition:
        "Some questions narrow a neighbour to an odd or an even number, or turn one side round with but not. A not side passes for anything except the named kind, a letter and a symbol included.",
      definition:
        "- Odd digits are 1, 3, 5, 7, 9. Even digits are 0, 2, 4, 6, 8.\n" +
        "- Preceded by an odd number but not followed by an even number: the left side must be an odd digit; the right side may be an odd digit, a letter or a symbol, anything but an even digit.\n" +
        "- Test the strict side first: it throws out most candidates at once.",
      authoredExample: {
        prompt:
          "In the row 3 & 8 % 2 = 7 + 5 # A, how many symbols are immediately preceded by an odd number but not immediately followed by an even number?",
        steps: [
          "Symbols after an odd digit: & (after 3), + (after 7) and # (after 5). % and = follow even digits.",
          "& is followed by 8, an even digit: out. + is followed by 5 and # by A: both stay.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt:
          "In the row 6 @ 4 + 9 = 2 & B, how many symbols are immediately preceded by an even number and immediately followed by an even number?",
        steps: ["@ sits in 6 @ 4: yes.", "+ is followed by 9, = follows 9, and & is followed by B: none of them counts."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Is the digit 0 odd or even?", answer: "Even" },
        { prompt: "In the row 1 # 4 % C 7 @ 9, how many symbols are immediately preceded by an odd number but not immediately followed by an even number?", answer: "1 (7 @ 9)" },
      ],
      pyqExampleId: "be0401a5-5adb-4eff-b11d-3be8f4af863b",
      traps: [
        {
          title: "Asking for a number on the not side",
          body:
            "Not followed by an even number is met by a letter or a symbol as well as by an odd digit. Requiring an odd digit after the term undercounts.",
        },
      ],
    },
  ],
};
