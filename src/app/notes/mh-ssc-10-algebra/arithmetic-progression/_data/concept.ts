import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_AP_CONCEPT_NOTE: SubtopicNote = {
  subtopicName: "Concept of Arithmetic Progression",
  title: "Sequences and Arithmetic Progressions",
  oneLineDefinition:
    "A sequence is a set of numbers written in a definite order; it is an arithmetic progression (A.P.) when every term is got by adding the same number, the common difference d, to the term before it.",
  whyItMatters:
    "14 questions, one of them from a board paper: in 2017 the board asked whether 3, 6, 12, 24 is an A.P. The rest come from the book's Practice Set 3.1 and solved examples: decide whether a sequence is an A.P., find its common difference, and write its next two terms.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaap-is-ap",
      name: "Is it an A.P.? The difference test",
      intuition:
        "Take each term away from the term after it. If every answer is the same number, the sequence is an A.P. If even one answer is different, it is not.",
      definition:
        "- A **sequence** is a set of numbers arranged in a definite order. Its terms are written \\(t_1, t_2, t_3, \\ldots, t_n, \\ldots\\)\n" +
        "- A sequence is an **arithmetic progression (A.P.)** when \\(t_{n+1} - t_n\\) is the same number every time. That number is the **common difference** \\(d\\).\n" +
        "- Find **at least three** differences: \\(t_2 - t_1\\), \\(t_3 - t_2\\) and \\(t_4 - t_3\\).\n" +
        "- Always take a term **minus the term before it** (later minus earlier).\n" +
        "- If each term is got by **multiplying** the term before it by a fixed number (such as \\(4, 16, 64, \\ldots\\)), the book calls it a **geometric progression**, not an A.P.",
      formula: {
        label: "Difference test",
        latex: "t_2 - t_1 = t_3 - t_2 = t_4 - t_3 = \\cdots = d",
      },
      authoredExample: {
        prompt: "Is \\(1, 4, 9, 16, \\ldots\\) an arithmetic progression?",
        steps: [
          "\\(t_2 - t_1 = 4 - 1 = 3\\)",
          "\\(t_3 - t_2 = 9 - 4 = 5\\)",
          "\\(t_4 - t_3 = 16 - 9 = 7\\)",
          "The differences \\(3, 5, 7\\) are not equal, so the difference is not constant.",
        ],
        answer: "No, \\(1, 4, 9, 16, \\ldots\\) is not an A.P.",
      },
      selfCheckExample: {
        prompt: "Is \\(-9, -5, -1, 3, \\ldots\\) an A.P.? If it is, find \\(d\\).",
        steps: [
          "\\(t_2 - t_1 = -5 - (-9) = 4\\)",
          "\\(t_3 - t_2 = -1 - (-5) = 4\\)",
          "\\(t_4 - t_3 = 3 - (-1) = 4\\)",
          "The difference is constant.",
        ],
        answer: "Yes, it is an A.P. with \\(d = 4\\)",
      },
      practiceSet: [
        { prompt: "Is \\(1, 3, 6, 10, \\ldots\\) an A.P.?", answer: "No: the differences are \\(2, 3, 4\\)" },
        { prompt: "Is \\(12, 9, 6, 3, \\ldots\\) an A.P.? If it is, find \\(d\\).", answer: "Yes, \\(d = -3\\)" },
        { prompt: "Is \\(2, 2, 3, 3, 4, 4, \\ldots\\) an A.P.?", answer: "No: the differences are \\(0, 1, 0, \\ldots\\)" },
        { prompt: "Is \\(0.5, 0.55, 0.6, 0.65, \\ldots\\) an A.P.? If it is, find \\(d\\).", answer: "Yes, \\(d = 0.05\\)" },
      ],
      pyqExampleId: "335d30a8-0121-4435-a9fa-e9b9b6868f40",
      traps: [
        {
          title: "Checking only one difference",
          body: "In \\(1, 1, 2, 2, 3, 3, \\ldots\\) (a solved example in the book) the first difference is 0 and the next is 1. Find at least three differences before you write that a sequence is an A.P.",
        },
        {
          title: "Subtracting the wrong way round",
          body: "For \\(-10, -6, -2, 2, \\ldots\\) the difference is \\(-6 - (-10) = 4\\), not \\(-4\\). Take the later term minus the earlier one. The board's 2024 MCQ and the Problem Set both offered \\(d = -4\\) as a wrong option.",
        },
        {
          title: "Calling a multiplying pattern an A.P.",
          body: "In \\(4, 16, 64, \\ldots\\) each term is 4 times the one before, so the differences grow. The book calls this a geometric progression; it is not an A.P.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-kinds-of-d",
      name: "Positive, negative and zero common difference",
      intuition:
        "The sign of d tells you which way the A.P. moves. The terms climb when d is positive, fall when d is negative, and stay the same when d is zero.",
      definition:
        "- The common difference \\(d\\) can be **positive, negative or zero**.\n" +
        "- \\(d > 0\\): the terms **increase**, as in \\(-7, -4, -1, 2, \\ldots\\) with \\(d = 3\\).\n" +
        "- \\(d < 0\\): the terms **decrease**, as in \\(100, 70, 40, 10, \\ldots\\) with \\(d = -30\\).\n" +
        "- \\(d = 0\\): every term is the **same**, as in \\(4, 4, 4, \\ldots\\); a constant sequence is still an A.P.\n" +
        "- \\(d\\) may be a fraction, a decimal or a surd such as \\(\\sqrt{2}\\). It only has to be the **same** every time.",
      formula: {
        label: "Common difference",
        latex: "d = t_{n+1} - t_n",
      },
      authoredExample: {
        prompt: "Find \\(d\\) for \\(4, 4 + \\sqrt{3}, 4 + 2\\sqrt{3}, 4 + 3\\sqrt{3}, \\ldots\\) and say whether the terms increase or decrease.",
        steps: [
          "\\(t_2 - t_1 = (4 + \\sqrt{3}) - 4 = \\sqrt{3}\\)",
          "\\(t_3 - t_2 = (4 + 2\\sqrt{3}) - (4 + \\sqrt{3}) = \\sqrt{3}\\)",
          "\\(t_4 - t_3 = (4 + 3\\sqrt{3}) - (4 + 2\\sqrt{3}) = \\sqrt{3}\\), so it is an A.P.",
          "\\(d = \\sqrt{3}\\) is positive.",
        ],
        answer: "\\(d = \\sqrt{3}\\); the terms increase",
      },
      selfCheckExample: {
        prompt: "Find \\(d\\) for \\(20, 14, 8, 2, \\ldots\\) and say whether the terms increase or decrease.",
        steps: [
          "\\(14 - 20 = -6\\), \\(8 - 14 = -6\\), \\(2 - 8 = -6\\)",
          "\\(d = -6\\) is negative.",
        ],
        answer: "\\(d = -6\\); the terms decrease",
      },
      practiceSet: [
        { prompt: "Find \\(d\\) for \\(\\dfrac{1}{3}, 1, \\dfrac{5}{3}, \\dfrac{7}{3}, \\ldots\\)", answer: "\\(d = \\dfrac{2}{3}\\)" },
        { prompt: "Find \\(d\\) for \\(-1.5, -3, -4.5, -6, \\ldots\\)", answer: "\\(d = -1.5\\)" },
        { prompt: "Find \\(d\\) for \\(2\\sqrt{7}, 3\\sqrt{7}, 4\\sqrt{7}, \\ldots\\)", answer: "\\(d = \\sqrt{7}\\)" },
      ],
      pyqExampleId: "887edb90-2253-416e-8a97-466845148819",
      traps: [
        {
          title: "Thinking a constant list is not an A.P.",
          body: "In \\(9, 9, 9, \\ldots\\) every difference is 0. Zero is still a constant difference, so the list is an A.P. with \\(d = 0\\).",
        },
        {
          title: "Dropping the minus sign",
          body: "For \\(0, -4, -8, \\ldots\\) the difference is \\(-4 - 0 = -4\\). Terms that fall have a negative \\(d\\); writing \\(d = 4\\) loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-next-terms",
      name: "Writing the next terms",
      intuition:
        "Once d is known the A.P. runs by itself: keep adding d to the last term you have.",
      definition:
        "- First check that the sequence is an A.P. (equal differences).\n" +
        "- Next term \\(=\\) last given term \\(+ d\\). The term after that adds \\(d\\) again.\n" +
        "- With a negative \\(d\\), adding \\(d\\) makes the term **smaller**: \\(-3 + (-5) = -8\\).\n" +
        "- If the differences are not equal, write that the sequence is not an A.P. Next terms made up by an A.P. rule earn nothing.",
      formula: {
        label: "Next term",
        latex: "t_{n+1} = t_n + d",
      },
      authoredExample: {
        prompt: "Write the next three terms of the A.P. \\(100, 70, 40, 10, \\ldots\\)",
        steps: [
          "\\(d = 70 - 100 = -30\\) (and \\(40 - 70 = -30\\), \\(10 - 40 = -30\\)).",
          "\\(t_5 = 10 + (-30) = -20\\)",
          "\\(t_6 = -20 + (-30) = -50\\)",
          "\\(t_7 = -50 + (-30) = -80\\)",
        ],
        answer: "\\(-20, -50, -80\\)",
      },
      selfCheckExample: {
        prompt: "Fill the boxes so that \\(8, \\square, 20, \\square\\) is an A.P.",
        steps: [
          "From 8 to 20 there are two steps of \\(d\\): \\(2d = 20 - 8 = 12\\), so \\(d = 6\\).",
          "The missing terms are \\(8 + 6 = 14\\) and \\(20 + 6 = 26\\).",
        ],
        answer: "\\(8, 14, 20, 26\\)",
      },
      practiceSet: [
        { prompt: "In an A.P., \\(t_4 = 13\\) and \\(d = 5\\). Write \\(t_5\\) and \\(t_6\\).", answer: "18 and 23" },
        { prompt: "Fill the box so that \\(3.5, \\square, 6.5\\) is an A.P.", answer: "5 (here \\(d = 1.5\\))" },
        { prompt: "In an A.P., \\(t_6 = -2\\) and \\(d = -3\\). Write \\(t_7\\) and \\(t_8\\).", answer: "\\(-5\\) and \\(-8\\)" },
      ],
      pyqExampleId: "f40122b8-658f-4b2d-a590-8028b6d45c69",
      traps: [
        {
          title: "Adding a negative d the wrong way",
          body: "In \\(7, 3, -1, \\ldots\\) the common difference is \\(-4\\), so the next term is \\(-1 + (-4) = -5\\), not 3.",
        },
        {
          title: "Next terms for a sequence that is not an A.P.",
          body: "If the differences are not equal, stop and write that the sequence is not an A.P., as the book does for \\(1, 1, 2, 2, 3, 3, \\ldots\\)",
        },
      ],
    },
  ],
};
